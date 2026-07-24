import { useRef } from 'react'

const reduced =
  typeof matchMedia !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches

// 3D tilt-toward-cursor for cards. Spread the returned props onto an element
// that also has the `tilt` class: <div className="quiz-card tilt" {...tilt} />
export function useTilt(max = 8) {
  const ref = useRef(null)
  if (reduced) return {}
  return {
    ref,
    onPointerMove: (e) => {
      const el = ref.current
      if (!el || e.pointerType === 'touch') return
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      el.style.transform =
        `perspective(700px) rotateY(${(px * max).toFixed(2)}deg)` +
        ` rotateX(${(-py * max).toFixed(2)}deg) translateY(-2px)`
    },
    onPointerLeave: () => {
      if (ref.current) ref.current.style.transform = ''
    },
  }
}
