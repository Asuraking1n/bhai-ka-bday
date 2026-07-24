import { useState } from 'react'
import { burst } from '../fx'
import { pop as popSound } from '../sound'

const WISHES = [
  ['😂', 'A year with more laughter than your cheeks can handle.'],
  ['🌍', 'Adventures that turn into your best stories.'],
  ['💛', 'People around you who love you loudly.'],
  ['✨', 'Every quiet wish of yours, coming true one by one.'],
  ['🍰', 'Cake for breakfast. At least once. No judgement.'],
  ['📖', 'Your best chapter yet, and it starts today.'],
]
const COLORS = ['#FF6FA5', '#FFB454', '#4FD8C4', '#B18CFF', '#FF8A67', '#7FC8FF']

export default function Balloons({ active, onNext }) {
  const [popped, setPopped] = useState(() => Array(WISHES.length).fill(false))
  const allPopped = popped.every(Boolean)

  const pop = (i, e) => {
    const r = e.currentTarget.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top + r.height / 2)
    popSound()
    setPopped((prev) => {
      const next = [...prev]
      next[i] = true
      return next
    })
  }

  return (
    <section className={`scene${active ? ' active' : ''}`}>
      <h2>Six balloons, six wishes.</h2>
      <p className="sub">
        Pop every balloon. Each one is hiding a birthday wish for your new
        year.
      </p>
      <div className="balloon-grid">
        {WISHES.map(([emoji, text], i) =>
          popped[i] ? (
            <div className="bslot" key={i}>
              <div className="wish show">
                <span className="w-emoji">{emoji}</span>
                {text}
              </div>
            </div>
          ) : (
            <div className="bslot" key={i}>
              <button
                className="balloon"
                aria-label={`Pop balloon ${i + 1}`}
                style={{
                  background: `radial-gradient(circle at 32% 28%, #ffffffaa 0 6%, ${COLORS[i]} 34%)`,
                  animationDelay: `${i * 0.37}s`,
                }}
                onClick={(e) => pop(i, e)}
              >
                <span className="string" />
              </button>
            </div>
          )
        )}
      </div>
      {allPopped && <button onClick={onNext}>One more game… 🃏</button>}
    </section>
  )
}
