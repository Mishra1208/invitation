import { useRef } from 'react'
import { gsap, useGSAP, calm, smooth } from '../lib/gsap'
import { useBox } from '../lib/hooks'
import { couple, functions } from '../config'
import { dateText } from '../lib/event'
import { DOOR } from '../art/Street'
import { drawStreet, paintStreet, startState } from '../art/streetPainter'
import { Garden, GaneshSeal } from '../art/Garden'

// One camera move: street → ribbon → doors → the palace garden with their names.
export default function Walk() {
  const root = useRef(null), stage = useRef(null), canvas = useRef(null)
  const { w, h } = useBox(stage)

  // where the painted door lands on this screen
  const s = Math.max(w / 1600, h / 1100)
  const dy = h - (1100 - DOOR.cy) * s

  useGSAP(() => {
    if (!h) return
    const near = Math.min((w * 0.72) / (DOOR.w * s), (h * 0.7) / (DOOR.h * s))
    const inside = Math.max(w / (DOOR.w * s), h / (DOOR.h * s)) * 1.25
    const centre = h * 0.52 - dy
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const view = { w, h, s, dy, dpr }
    const v = startState()
    const cv = canvas.current, g = cv.getContext('2d')
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)

    let pics = null, gone = false, last = ''
    const paint = () => {
      if (!pics || v.k > inside * 0.995) return
      const key = Object.values(v).join()
      if (key !== last) { last = key; drawStreet(g, pics, v, view) }
    }
    if (calm) v.hathi = 0
    else v.hathi = -620
    const intro = gsap.timeline({ paused: true })
    paintStreet({ ...view, near: Math.max(near * 1.12, 1) }).then((p) => {
      if (gone) return
      pics = p; paint()
      gsap.to(cv, { opacity: 1, duration: 0.35 })
      intro.play()
    })
    gsap.ticker.add(paint)
    const stop = () => { gone = true; gsap.ticker.remove(paint) }
    if (calm) return stop

    intro.from(v, { auto: -1050, duration: 2.6, ease: 'power1.out' }, 0)
      .to(v, { hathi: 0, duration: 4.5, ease: 'power1.out' }, 1.2)
      .to(v, { step: Math.PI * 8, duration: 4.5, ease: 'power1.out' }, 1.2)
      .from('.t-up', { y: 24, opacity: 0, stagger: 0.18, duration: 0.9, ease: 'power3.out' }, 0)
      .from('.write', { clipPath: 'inset(-20% 100% -30% -5%)', duration: 1.6, ease: 'power1.inOut' }, 0.2)
    gsap.set('.feather', { rotation: (_, el) => el.dataset.a * 0.06, svgOrigin: '0 0' })
    const outside = gsap.timeline()
    outside.fromTo(v, { sway: -2.5 }, { sway: 2.5, duration: 1.3, yoyo: true, repeat: -1, ease: 'sine.inOut' }, 0)
      .to(v, { fly: 120, duration: 16, yoyo: true, repeat: -1, ease: 'sine.inOut' }, 0)

    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: smooth, onUpdate: (t) => outside.paused(t.progress > 0.4) } })
      .to('.title', { autoAlpha: 0, y: -50, duration: 0.1 }, 0.02)
      .to('.cue', { autoAlpha: 0, duration: 0.05 }, 0)
      .to(v, { k: near, y: centre * 0.85, duration: 0.28, ease: 'sine.out' }, 0)
      .to(v, { k: near * 1.12, y: centre * 0.9, duration: 0.2 }, 0.28)
      // the ribbon comes undone
      .to(v, { loop: 0.1, duration: 0.07 }, 0.27)
      .to(v, { knotY: 150, knotA: 0, duration: 0.08, ease: 'power2.in' }, 0.32)
      .to(v, { band: 84, duration: 0.09, ease: 'power2.in' }, 0.33)
      .to(v, { bandA: 0, duration: 0.03 }, 0.4)
      // the garden only exists once the doors start to move
      .set('.room', { visibility: 'visible' }, 0.3)
      .to(v, { leaf: 0.1, skew: 7, duration: 0.17, ease: 'power1.inOut' }, 0.4)
      // and we walk through
      .fromTo('.room', { scale: 0.82, y: h * 0.04 }, { scale: 1, y: 0, duration: 0.36, ease: 'power1.inOut' }, 0.4)
      .to(v, { k: inside, y: centre, duration: 0.27, ease: 'power2.in' }, 0.48)
      .to('.world', { autoAlpha: 0, duration: 0.05 }, 0.7)
      // bells ring, elephants arrive, the peacock opens its feathers
      .fromTo('.bell', { rotate: (i) => (i % 2 ? 16 : -16) }, { rotate: 0, duration: 0.3, ease: 'elastic.out(1.4, .22)' }, 0.56)
      .from('.ele-l', { x: -w * 0.5, duration: 0.18, ease: 'power2.out' }, 0.62)
      .from('.ele-r', { x: -w * 0.5, duration: 0.18, ease: 'power2.out' }, 0.62)
      .to('.feather', { rotation: (_, el) => +el.dataset.a, duration: 0.15, ease: 'power1.out' }, 0.74)
      .from('.n-fade', { opacity: 0, y: 16, stagger: 0.04, duration: 0.07 }, 0.74)
      .from('.n-write', { clipPath: 'inset(-25% 100% -35% -10%)', stagger: 0.07, duration: 0.1 }, 0.76)
      .to({}, { duration: 0.07 })
    return stop
  }, { scope: root, dependencies: [w, h], revertOnUpdate: true })

  const open = (e) => {
    e.preventDefault()
    const end = root.current.offsetHeight - window.innerHeight
    window.lenis?.scrollTo(end, { duration: 8, easing: (t) => t, force: true })
  }
  const longest = Math.max(couple.bride.length, couple.groom.length, 6)
  const size = `min(${(160 / longest).toFixed(1)}vw, 11.5svh, 130px)`

  return (
    <section ref={root} id="top" className="relative motion-safe:h-[460svh]">
      <div ref={stage} className="h-svh overflow-hidden bg-[#fdebd0] motion-safe:sticky motion-safe:top-0">
        <div className="room invisible absolute inset-0 motion-reduce:hidden"><Garden w={w} h={h} /></div>
        <div className="absolute inset-x-0 top-[17svh] px-5 text-center text-sindoor motion-reduce:hidden landscape:top-[14svh] [@media(max-height:480px)]:top-[9svh]!">
          <GaneshSeal className="n-fade mx-auto size-[clamp(76px,13svh,130px)] [@media(max-height:480px)]:size-12" />
          <h1 className="font-script mt-[1svh]" style={{ fontSize: size }}>
            <span className="n-write block">{couple.bride}</span>
            <span className="n-fade block text-[0.4em] leading-none">weds</span>
            <span className="n-write block">{couple.groom}</span>
          </h1>
          {[couple.brideParents, couple.groomParents].filter(Boolean).map((p) => <p key={p} className="n-fade text-[16px] leading-snug text-ink">{p}</p>)}
          <p className="n-fade mt-[1svh] text-[clamp(17px,2.3svh,22px)] font-semibold text-ink">{[dateText(functions.wedding), couple.city].filter(Boolean).join(', ')}</p>
        </div>

        <div className="world absolute inset-0"><canvas ref={canvas} className="h-full w-full opacity-0" aria-hidden="true" /></div>

        <div className="title [@media(max-height:480px)]:mx-auto [@media(max-height:480px)]:w-fit [@media(max-height:480px)]:rounded-3xl [@media(max-height:480px)]:bg-malai/90 [@media(max-height:480px)]:top-2! [@media(max-height:480px)]:pb-3 absolute inset-x-0 top-[5svh] text-center text-sindoor">
          <p className="t-up hindi font-display text-[clamp(17px,2.4svh,24px)]" lang="sa">॥ श्री गणेशाय नमः ॥</p>
          <p className="write font-script px-4 text-[clamp(46px,min(15vw,10svh),104px)]">You<span className="-mr-[0.12em]">’</span>re invited</p>
        </div>
        <button onClick={open} className="cue absolute bottom-6 left-1/2 h-13 -translate-x-1/2 cursor-pointer rounded-full bg-rani px-8 text-lg font-semibold whitespace-nowrap text-malai shadow-[0_6px_20px_rgb(69_9_31/.35)] motion-reduce:hidden">Tap to open</button>
      </div>
    </section>
  )
}
