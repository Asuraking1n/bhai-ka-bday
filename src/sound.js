// Tiny synthesized sound effects via WebAudio, no audio files needed.
// Everything is triggered from user gestures, so autoplay policies are happy.

let ctx = null

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freqFrom, freqTo, dur, type = 'triangle', vol = 0.12, when = 0) {
  const c = ac()
  if (!c) return
  const t = c.currentTime + when
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freqFrom, t)
  o.frequency.exponentialRampToValueAtTime(Math.max(freqTo, 1), t + dur)
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  o.connect(g)
  g.connect(c.destination)
  o.start(t)
  o.stop(t + dur + 0.02)
}

// Balloon pop / piñata whack
export function pop() {
  tone(700 + Math.random() * 300, 160, 0.13, 'triangle', 0.14)
}

// Candle going out, soft, low puff
export function puff() {
  tone(280, 90, 0.18, 'sine', 0.08)
}

// Pleasant confirm, quiz picks, card matches
export function chime() {
  tone(660, 660, 0.12, 'sine', 0.09)
  tone(990, 990, 0.16, 'sine', 0.07, 0.09)
}

// Little fanfare, wins, finale
export function tada() {
  tone(523, 523, 0.14, 'triangle', 0.1)
  tone(659, 659, 0.14, 'triangle', 0.1, 0.12)
  tone(784, 784, 0.3, 'triangle', 0.12, 0.24)
  tone(1047, 1047, 0.4, 'sine', 0.08, 0.38)
}
