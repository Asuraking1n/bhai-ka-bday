import { useEffect } from 'react'
import { confetti, setFireworks } from '../fx'
import { tada } from '../sound'
import { useTilt } from '../useTilt'

export default function Finale({ active }) {
  const tilt = useTilt(6)
  useEffect(() => {
    setFireworks(active)
    if (active) {
      tada()
      confetti(innerWidth / 2, innerHeight / 4, 120)
    }
    return () => setFireworks(false)
  }, [active])

  return (
    <section className={`scene${active ? ' active' : ''}`}>
      <div className="finale-card tilt" {...tilt}>
        <div className="eyebrow">july 27</div>
        <h2 style={{ marginTop: '.5rem' }}>Happy Birthday, Dibba! 🎂</h2>
        <p>
          You made it through the cake, the quiz, the balloons, the cards and
          one very stubborn piñata. Fitting, because you've never backed down
          from anything.
        </p>
        <p>
          Here's to a year of <strong>good news, great food, and even better
          company</strong>. The world is genuinely better with you in it.
          Never forget that.
        </p>
        <p>With love, from your friend. 💛</p>
      </div>
      <button className="ghost" onClick={() => location.reload()}>
        Watch it all again ↺
      </button>
    </section>
  )
}
