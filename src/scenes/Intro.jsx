import { useMemo } from 'react'
import { confetti } from '../fx'
import { chime } from '../sound'

function countdownText() {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  let bday = new Date(now.getFullYear(), 6, 27)
  if (bday < today) bday = new Date(now.getFullYear() + 1, 6, 27)
  const days = Math.round((bday - today) / 864e5)
  if (days === 0) return <>🎉 <b>IT'S TODAY!</b> Happy birthday!</>
  if (days === 1) return <>🎈 Only <b>1</b> more sleep to go</>
  return <>🎈 <b>{days}</b> days until the big day</>
}

export default function Intro({ active, onNext }) {
  const countdown = useMemo(countdownText, [])
  return (
    <section className={`scene${active ? ' active' : ''}`}>
      <div className="eyebrow">a little surprise, made just for</div>
      <h1 className="name">Dibba</h1>
      <div className="countdown">{countdown}</div>
      <p className="sub">
        Someone thinks you're pretty great and went to the trouble of building
        you an entire website. Ready?
      </p>
      <button
        onClick={() => {
          chime()
          confetti(innerWidth / 2, innerHeight / 3, 90)
          onNext()
        }}
      >
        Let's celebrate ✨
      </button>
    </section>
  )
}
