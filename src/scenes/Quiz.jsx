import { useState } from 'react'
import { confetti } from '../fx'
import { chime } from '../sound'
import { useTilt } from '../useTilt'

const QUESTIONS = [
  {
    q: 'First, a warm-up. Whose special day is July 27?',
    opts: [
      ['Mine. Obviously. 😌', 'Correct. The only acceptable answer.'],
      ["Dibba's, some absolute legend", 'And that legend is YOU. Well done.'],
      ['Wait, is something happening on July 27?', "Nice try. You've known for weeks. 🎉"],
    ],
  },
  {
    q: 'The scientifically correct birthday breakfast is…',
    opts: [
      ['Cake 🍰', 'The judges accept this answer.'],
      ['More cake 🍰🍰', 'A scholar AND a visionary.'],
      ["Whatever I want, it's my birthday", 'Legally binding. No one can stop you.'],
    ],
  },
  {
    q: 'Pick one birthday superpower for the year ahead:',
    opts: [
      ['Pause time whenever I want ⏸️', 'Granted. Use it on the good moments.'],
      ['Teleport anywhere, anytime 🌍', 'Granted. Send postcards anyway.'],
      ['Unlimited dessert, zero consequences 🍩', 'Granted. Honestly the best pick.'],
      ['Read minds 🔮', "Granted. Everyone's thinking you're great, btw."],
    ],
  },
  {
    q: 'Final question. How loved are you, roughly?',
    opts: [
      ['A lot', 'Under-counting, but okay.'],
      ['A LOT a lot', 'Warmer…'],
      ['Beyond measurement 💛', 'Trick question. This was always the answer.'],
    ],
  },
]

export default function Quiz({ active, onNext }) {
  const [qi, setQi] = useState(0)
  const [picked, setPicked] = useState(null)
  const tilt = useTilt()
  const cur = QUESTIONS[qi]
  const isLast = qi === QUESTIONS.length - 1

  const choose = (i) => {
    if (picked !== null) return
    setPicked(i)
    chime()
    confetti(innerWidth / 2, innerHeight / 2.5, 30)
  }

  const advance = () => {
    if (isLast) {
      onNext()
    } else {
      setQi(qi + 1)
      setPicked(null)
    }
  }

  return (
    <section className={`scene${active ? ' active' : ''}`}>
      <h2>The Dibba Quiz.</h2>
      <p className="sub">
        Four questions. All answers are correct, but some are more correct
        than others.
      </p>
      <div className="quiz-card tilt" {...tilt}>
        <div className="eyebrow">
          question {qi + 1} of {QUESTIONS.length}
        </div>
        <div className="quiz-q">{cur.q}</div>
        <div className="quiz-opts">
          {cur.opts.map(([label], i) => (
            <button
              key={i}
              className={
                picked === null ? '' : picked === i ? 'picked' : 'dim'
              }
              onClick={() => choose(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="quiz-response">
          {picked !== null ? cur.opts[picked][1] : ' '}
        </div>
        {picked !== null && (
          <button onClick={advance}>
            {isLast ? 'Nailed it, keep going 🎈' : 'Next question →'}
          </button>
        )}
      </div>
    </section>
  )
}
