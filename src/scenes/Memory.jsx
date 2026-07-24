import { useEffect, useRef, useState } from 'react'
import { confetti } from '../fx'
import { chime, tada } from '../sound'

const EMOJIS = ['🎂', '🎈', '🎁', '✨', '🌸', '🍩']

function shuffledDeck() {
  const deck = [...EMOJIS, ...EMOJIS]
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

export default function Memory({ active, onNext }) {
  const [deck] = useState(shuffledDeck)
  const [open, setOpen] = useState([]) // indices currently face-up, unmatched
  const [matched, setMatched] = useState(() => new Set())
  const [moves, setMoves] = useState(0)
  const lock = useRef(false)
  const won = matched.size === deck.length

  const flip = (i) => {
    if (lock.current || open.includes(i) || matched.has(i) || won) return
    if (open.length === 0) {
      setOpen([i])
      return
    }
    const first = open[0]
    setOpen([first, i])
    setMoves((m) => m + 1)
    if (deck[first] === deck[i]) {
      chime()
      setMatched((prev) => new Set(prev).add(first).add(i))
      setOpen([])
    } else {
      lock.current = true
      setTimeout(() => {
        setOpen([])
        lock.current = false
      }, 750)
    }
  }

  useEffect(() => {
    if (won) {
      tada()
      confetti(innerWidth / 2, innerHeight / 3, 120)
    }
  }, [won])

  return (
    <section className={`scene${active ? ' active' : ''}`}>
      <h2>Match the party.</h2>
      <p className="sub">
        Six pairs are hiding under these cards. Find them all. No pressure,
        but your score is being lovingly judged.
      </p>
      <div className="memory-grid">
        {deck.map((emoji, i) => {
          const isUp = open.includes(i) || matched.has(i)
          return (
            <button
              key={i}
              className={`mcard${open.includes(i) ? ' open' : ''}${matched.has(i) ? ' matched' : ''}`}
              onClick={() => flip(i)}
              aria-label={isUp ? emoji : `Card ${i + 1}, face down`}
            >
              <span className="minner">
                <span className="mface front">?</span>
                <span className="mface back">{emoji}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="memory-stats">
        {won ? (
          <>Done in <b>{moves}</b> moves. Sharp as ever. 🧠</>
        ) : (
          <>Moves: <b>{moves}</b></>
        )}
      </div>
      {won && <button onClick={onNext}>On to the grand finale… 🪅</button>}
    </section>
  )
}
