// Shared canvas effects: starfield background + particle overlay
// (confetti, pop bursts, fireworks). Coordinates are CSS pixels.

const reduced = typeof matchMedia !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches

const COLORS = ['#FFB454', '#FF6FA5', '#4FD8C4', '#FFF4E2', '#B18CFF']

let dpr = 1
let sky = null, sctx = null
let fx = null, fctx = null
let stars = []
let parts = []
let fireworksOn = false
let fwTimer = 0
let raf = 0
let last = 0
// pointer parallax + shooting stars
let offX = 0, offY = 0, targX = 0, targY = 0
let shoots = []
let shootTimer = 3500

function buildStars() {
  sky.width = innerWidth * dpr
  sky.height = innerHeight * dpr
  stars = []
  const n = Math.floor((innerWidth * innerHeight) / 4500)
  for (let i = 0; i < n; i++) {
    stars.push({
      x: Math.random() * sky.width,
      y: Math.random() * sky.height,
      r: (Math.random() * 1.3 + 0.4) * dpr,
      p: Math.random() * Math.PI * 2,
      s: 0.5 + Math.random() * 1.5,
    })
  }
}

function drawStars(t, dt) {
  sctx.clearRect(0, 0, sky.width, sky.height)
  // ease the parallax offset toward the pointer
  offX += (targX - offX) * 0.04
  offY += (targY - offY) * 0.04
  const g = sctx.createRadialGradient(
    sky.width / 2, sky.height * 1.15, 0,
    sky.width / 2, sky.height * 1.15, sky.height * 1.1
  )
  g.addColorStop(0, '#1d2a40')
  g.addColorStop(1, 'rgba(14,20,32,0)')
  sctx.fillStyle = g
  sctx.fillRect(0, 0, sky.width, sky.height)
  for (const st of stars) {
    const a = reduced ? 0.7 : 0.35 + 0.45 * Math.abs(Math.sin((t / 900) * st.s + st.p))
    sctx.globalAlpha = a
    sctx.fillStyle = '#FFF4E2'
    sctx.beginPath()
    // st.s doubles as a depth factor: brighter/faster stars parallax more
    sctx.arc(st.x - offX * st.s * 28 * dpr, st.y - offY * st.s * 18 * dpr, st.r, 0, 7)
    sctx.fill()
  }
  sctx.globalAlpha = 1

  // shooting stars
  if (!reduced) {
    shootTimer -= dt
    if (shootTimer <= 0) {
      shootTimer = 4000 + Math.random() * 6000
      shoots.push({
        x: Math.random() * sky.width * 0.8,
        y: Math.random() * sky.height * 0.35,
        vx: (6 + Math.random() * 4) * dpr,
        vy: (2 + Math.random() * 2) * dpr,
        life: 1,
      })
    }
  }
  for (let i = shoots.length - 1; i >= 0; i--) {
    const s = shoots[i]
    s.x += s.vx
    s.y += s.vy
    s.life -= 0.018
    if (s.life <= 0 || s.x > sky.width + 100) {
      shoots.splice(i, 1)
      continue
    }
    const tail = 9
    const g = sctx.createLinearGradient(s.x, s.y, s.x - s.vx * tail, s.y - s.vy * tail)
    g.addColorStop(0, `rgba(255,244,226,${0.9 * s.life})`)
    g.addColorStop(1, 'rgba(255,244,226,0)')
    sctx.strokeStyle = g
    sctx.lineWidth = 1.6 * dpr
    sctx.beginPath()
    sctx.moveTo(s.x, s.y)
    sctx.lineTo(s.x - s.vx * tail, s.y - s.vy * tail)
    sctx.stroke()
  }
}

export function confetti(x, y, n) {
  if (!fx) return
  if (reduced) n = Math.floor(n / 3)
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2
    const sp = (2 + Math.random() * 7) * dpr
    parts.push({
      kind: 'c', x: x * dpr, y: y * dpr,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 4 * dpr,
      w: (4 + Math.random() * 5) * dpr, h: (7 + Math.random() * 6) * dpr,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      col: COLORS[i % COLORS.length],
      life: 1, decay: 0.006 + Math.random() * 0.008,
    })
  }
}

export function burst(x, y) {
  if (!fx) return
  const col = COLORS[Math.floor(Math.random() * COLORS.length)]
  const n = reduced ? 22 : 64
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const sp = (1.5 + Math.random() * 4.5) * dpr
    parts.push({
      kind: 's', x: x * dpr, y: y * dpr,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      r: (1.4 + Math.random() * 1.8) * dpr,
      col: Math.random() < 0.25 ? '#FFF4E2' : col,
      life: 1, decay: 0.008 + Math.random() * 0.01,
    })
  }
}

export function setFireworks(on) {
  fireworksOn = on && !reduced
}

function tickFx(dt) {
  if (fireworksOn) {
    fwTimer -= dt
    if (fwTimer <= 0) {
      fwTimer = 500 + Math.random() * 700
      burst(
        innerWidth * (0.15 + Math.random() * 0.7),
        innerHeight * (0.12 + Math.random() * 0.45)
      )
    }
  }
  fctx.clearRect(0, 0, fx.width, fx.height)
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]
    p.x += p.vx
    p.y += p.vy
    p.vy += (p.kind === 'c' ? 0.16 : 0.05) * dpr
    p.vx *= 0.985
    p.vy *= 0.985
    p.life -= p.decay
    if (p.life <= 0 || p.y > fx.height + 40) {
      parts.splice(i, 1)
      continue
    }
    fctx.globalAlpha = Math.max(p.life, 0)
    fctx.fillStyle = p.col
    if (p.kind === 'c') {
      p.rot += p.vr
      fctx.save()
      fctx.translate(p.x, p.y)
      fctx.rotate(p.rot)
      fctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * (0.4 + 0.6 * Math.abs(Math.sin(p.rot * 2))))
      fctx.restore()
    } else {
      fctx.beginPath()
      fctx.arc(p.x, p.y, p.r, 0, 7)
      fctx.fill()
    }
  }
  fctx.globalAlpha = 1
}

export function initFx(skyCanvas, fxCanvas) {
  sky = skyCanvas
  fx = fxCanvas
  sctx = sky.getContext('2d')
  fctx = fx.getContext('2d')
  dpr = Math.min(window.devicePixelRatio || 1, 2)

  const onResize = () => {
    buildStars()
    fx.width = innerWidth * dpr
    fx.height = innerHeight * dpr
  }
  onResize()
  addEventListener('resize', onResize)

  // pointer: drive parallax + leave a sparkle trail
  const onPointer = (e) => {
    targX = e.clientX / innerWidth - 0.5
    targY = e.clientY / innerHeight - 0.5
    if (reduced || e.pointerType === 'touch' || Math.random() < 0.45) return
    parts.push({
      kind: 's',
      x: e.clientX * dpr,
      y: e.clientY * dpr,
      vx: (Math.random() - 0.5) * 1.4 * dpr,
      vy: (Math.random() - 0.5) * 1.4 * dpr - 0.4 * dpr,
      r: (0.7 + Math.random() * 1.3) * dpr,
      col: Math.random() < 0.5 ? '#FFF4E2' : '#FFB454',
      life: 0.75,
      decay: 0.028,
    })
  }
  addEventListener('pointermove', onPointer)

  const loop = (t) => {
    const dt = t - last
    drawStars(t, dt)
    tickFx(dt)
    last = t
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)

  return () => {
    cancelAnimationFrame(raf)
    removeEventListener('resize', onResize)
    removeEventListener('pointermove', onPointer)
    parts = []
    shoots = []
    sky = fx = sctx = fctx = null
  }
}
