import { useEffect, useRef, useState } from 'react'
import { confetti } from '../fx'
import { puff } from '../sound'

const NUM_CANDLES = 7

export default function Cake({ active, onNext }) {
  const [out, setOut] = useState(() => Array(NUM_CANDLES).fill(false))
  const timer = useRef(null)
  const finished = useRef(false)
  const candlesRef = useRef(null)
  const lit = out.filter((o) => !o).length

  const extinguish = (i) =>
    setOut((prev) => {
      if (prev[i]) return prev
      const next = [...prev]
      next[i] = true
      return next
    })

  const blowStep = () =>
    setOut((prev) => {
      const burning = prev.map((o, i) => (o ? -1 : i)).filter((i) => i >= 0)
      if (!burning.length) return prev
      const next = [...prev]
      next[burning[Math.floor(Math.random() * burning.length)]] = true
      return next
    })

  const stopBlow = () => {
    clearInterval(timer.current)
    timer.current = null
  }

  const startBlow = (e) => {
    e.preventDefault()
    if (timer.current || lit === 0) return
    blowStep()
    timer.current = setInterval(blowStep, 380)
  }

  useEffect(() => {
    addEventListener('pointerup', stopBlow)
    addEventListener('pointercancel', stopBlow)
    return () => {
      removeEventListener('pointerup', stopBlow)
      removeEventListener('pointercancel', stopBlow)
      stopBlow()
    }
  }, [])

  useEffect(() => {
    if (lit < NUM_CANDLES) puff()
  }, [lit])

  useEffect(() => {
    if (lit === 0 && !finished.current) {
      finished.current = true
      stopBlow()
      const r = candlesRef.current.getBoundingClientRect()
      confetti(r.left + r.width / 2, r.top, 140)
      const t = setTimeout(onNext, 1900)
      return () => clearTimeout(t)
    }
  }, [lit, onNext])

  const hint =
    lit === NUM_CANDLES
      ? ' '
      : lit > 0
        ? `${lit} candle${lit === 1 ? '' : 's'} still burning…`
        : 'Wish locked in. 🤞'

  return (
    <section className={`scene${active ? ' active' : ''}`}>
      <h2>First things first, the cake.</h2>
      <p className="sub">
        Take a deep breath and hold the button to blow out the candles. Don't
        forget to make a wish.
      </p>
      <div className="cake-wrap">
        <div className="candles" ref={candlesRef}>
          {out.map((isOut, i) => (
            <div
              key={i}
              className={`candle${isOut ? ' out' : ''}`}
              onClick={() => extinguish(i)}
            >
              <div className="flame" />
              <div className="smoke" />
            </div>
          ))}
        </div>
        <div className="cake">
          <div className="plate" />
          <div className="tier b"><div className="drip" /></div>
          <div className="tier t"><div className="drip" /></div>
        </div>
      </div>
      <div className="blow-hint">{hint}</div>
      <button onPointerDown={startBlow} disabled={lit === 0}>
        Hold to blow 🌬️
      </button>
    </section>
  )
}
