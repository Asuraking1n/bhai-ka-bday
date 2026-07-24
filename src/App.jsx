import { useEffect, useRef, useState } from 'react'
import { initFx } from './fx'
import Intro from './scenes/Intro.jsx'
import Cake from './scenes/Cake.jsx'
import Quiz from './scenes/Quiz.jsx'
import Balloons from './scenes/Balloons.jsx'
import Memory from './scenes/Memory.jsx'
import Pinata from './scenes/Pinata.jsx'
import Finale from './scenes/Finale.jsx'

const ORDER = ['intro', 'cake', 'quiz', 'balloons', 'memory', 'pinata', 'finale']

export default function App() {
  const [scene, setScene] = useState('intro')
  const skyRef = useRef(null)
  const fxRef = useRef(null)

  useEffect(() => initFx(skyRef.current, fxRef.current), [])

  const next = (target) => setScene(target)
  const step = ORDER.indexOf(scene)

  return (
    <>
      <canvas id="sky" className="layer" ref={skyRef} />
      <Intro active={scene === 'intro'} onNext={() => next('cake')} />
      <Cake active={scene === 'cake'} onNext={() => next('quiz')} />
      <Quiz active={scene === 'quiz'} onNext={() => next('balloons')} />
      <Balloons active={scene === 'balloons'} onNext={() => next('memory')} />
      <Memory active={scene === 'memory'} onNext={() => next('pinata')} />
      <Pinata active={scene === 'pinata'} onNext={() => next('finale')} />
      <Finale active={scene === 'finale'} />
      <div className="progress" aria-hidden="true">
        {ORDER.map((s, i) => (
          <span key={s} className={i < step ? 'done' : i === step ? 'now' : ''} />
        ))}
      </div>
      <canvas id="fx" className="layer" ref={fxRef} />
    </>
  )
}
