import { useState } from 'react'
import { burst, confetti } from '../fx'
import { pop, tada } from '../sound'
import { useTilt } from '../useTilt'

const HITS_NEEDED = 14

export default function Pinata({ active, onNext }) {
  const [hits, setHits] = useState(0)
  const tilt = useTilt()
  const broken = hits >= HITS_NEEDED

  const whack = (e) => {
    if (broken) return
    const r = e.currentTarget.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top + r.height / 2)
    pop()
    const h = hits + 1
    setHits(h)
    if (h >= HITS_NEEDED) {
      tada()
      confetti(innerWidth / 2, innerHeight / 3, 200)
      setTimeout(() => confetti(innerWidth / 2, innerHeight / 4, 120), 400)
    }
  }

  const hint = broken
    ? null
    : hits === 0
      ? 'Give it a good whack! (Tap it. A lot.)'
      : hits < 5
        ? "That's it, keep going!"
        : hits < 10
          ? "It's cracking!! Don't stop!"
          : 'ALMOST! A few more!'

  return (
    <section className={`scene${active ? ' active' : ''}`}>
      <h2>Break the piñata.</h2>
      <p className="sub">
        Every birthday needs one. It's tougher than it looks.
      </p>
      <div className="pinata-zone">
        {!broken ? (
          <div>
            <div className="pinata-string" />
            <button
              key={hits}
              className={`pinata${hits > 0 ? ' hit' : ''}`}
              onClick={whack}
              aria-label="Whack the piñata"
            >
              🪅
            </button>
          </div>
        ) : (
          <div className="reveal-card tilt" {...tilt}>
            <div className="big">🍬🎊🍭</div>
            <strong>It burst!</strong>
            <p className="sub" style={{ margin: '0.6rem auto 0' }}>
              And out came the official certificate: Dibba is hereby guaranteed
              the sweetest year on record.
            </p>
          </div>
        )}
      </div>
      <div className="pinata-hint">
        {broken ? ' ' : (
          <>
            {hint} <b>{hits}</b>/{HITS_NEEDED}
          </>
        )}
      </div>
      {broken && <button onClick={onNext}>One last thing… 🎁</button>}
    </section>
  )
}
