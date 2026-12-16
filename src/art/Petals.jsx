import { useEffect, useRef } from 'react'
import { calm } from '../lib/gsap'

// Loose marigold and rose petals. They gust with the speed of the scroll.
const COLORS = ['#f76707', '#fab005', '#ff922b', '#d6246a', '#ffd43b']

export function Petals() {
  const ref = useRef(null)
  useEffect(() => {
    if (calm) return
    const cv = ref.current, g = cv.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w, h, raf, last = performance.now(), lastY = window.scrollY, gust = 0
    const size = () => { w = window.innerWidth; h = window.innerHeight; cv.width = w * dpr; cv.height = h * dpr }
    size()
    const P = Array.from({ length: w < 700 ? 11 : 20 }, (_, i) => ({
      x: Math.random() * w, y: Math.random() * h, r: 5 + Math.random() * 6, c: COLORS[i % COLORS.length],
      v: 22 + Math.random() * 34, a: Math.random() * 6, s: 0.6 + Math.random() * 1.6, p: Math.random() * 6,
    }))
    const tick = (t) => {
      const dt = Math.min((t - last) / 1000, 0.05); last = t
      const y = window.scrollY
      gust += ((y - lastY) * 5 - gust) * 0.06; lastY = y
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h)
      for (const q of P) {
        q.y += (q.v - gust * 0.35 * (q.r / 10)) * dt
        q.x += Math.sin(t / 1000 * q.s + q.p) * 18 * dt
        q.a += (q.s + Math.abs(gust) * 0.004) * dt
        if (q.y > h + 15) { q.y = -15; q.x = Math.random() * w } else if (q.y < -15) q.y = h + 14
        g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(q.a * 1.7)))
        g.fillStyle = q.c; g.beginPath(); g.moveTo(0, -q.r)
        g.bezierCurveTo(q.r, -q.r * 0.8, q.r, q.r * 0.6, 0, q.r); g.bezierCurveTo(-q.r, q.r * 0.6, -q.r, -q.r * 0.8, 0, -q.r)
        g.fill(); g.restore()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', size)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-30 h-full w-full" aria-hidden="true" />
}

// Fireworks that only run while their section is on screen.
export function Fireworks({ className }) {
  const ref = useRef(null)
  useEffect(() => {
    if (calm) return
    const cv = ref.current, g = cv.getContext('2d')
    let raf = 0, sparks = [], next = 0, last = 0, w, h
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr }
    size()
    const burst = () => {
      const x = w * (0.12 + Math.random() * 0.76), y = h * (0.08 + Math.random() * 0.4), n = 46
      const c = ['#ffc21f', '#ff5c8a', '#ff922b', '#fff4dc', '#4fd1b8'][(Math.random() * 5) | 0], sp = 70 + Math.random() * 90
      for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, k = sp * (i % 2 ? 1 : 0.6); sparks.push({ x, y, vx: Math.cos(a) * k, vy: Math.sin(a) * k, l: 1, c }) }
    }
    const tick = (t) => {
      const dt = Math.min((t - last) / 1000, 0.05); last = t
      if (t > next) { burst(); next = t + 700 + Math.random() * 900 }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h)
      sparks = sparks.filter((s) => s.l > 0)
      for (const s of sparks) {
        s.vx *= 1 - 1.1 * dt; s.vy = s.vy * (1 - 1.1 * dt) + 42 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.l -= dt * 0.6
        g.globalAlpha = Math.max(0, s.l); g.strokeStyle = s.c; g.lineWidth = 2.4; g.lineCap = 'round'
        g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x - s.vx * 0.07, s.y - s.vy * 0.07); g.stroke()
      }
      g.globalAlpha = 1
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf); raf = 0
      if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(tick) }
    })
    io.observe(cv); window.addEventListener('resize', size)
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} className={className} aria-hidden="true" />
}
