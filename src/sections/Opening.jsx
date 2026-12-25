import { useRef, useState } from 'react'
import { gsap, useGSAP, calm, smooth } from '../lib/gsap'
import { useBox } from '../lib/hooks'
import { couple, coupleHindi, functions } from '../config'
import { dateText, weddingDateHindi } from '../lib/event'
import { Garden, GaneshSeal } from '../art/Garden'
import { Bed, FlapBack, FlapFront, flaps, Seal } from '../art/Envelope'
import { toCanvas } from '../art/paint'

const PAGES = {
  hi: { ...coupleHindi, and: 'एवं', invite: ['अपनी सुपुत्री के शुभ विवाह में', 'आपको सादर आमंत्रित करते हैं'], weds: 'संग', homeLabel: 'निवास', date: weddingDateHindi(functions.wedding) },
  en: { ...couple, and: '&', invite: ['invite you to the wedding', 'of their daughter'], weds: 'weds', homeLabel: 'Residence', date: dateText(functions.wedding) },
}

// One language of the invitation.
function Page({ lang, wide, tight, size, next, className = '' }) {
  const p = PAGES[lang], hindi = lang === 'hi'
  const line = `n-fade ${hindi ? 'hindi' : 'leading-snug'} text-ink ${tight ? 'text-[13px]' : wide ? 'text-[clamp(15px,2.4svh,23px)]' : 'text-[clamp(14.5px,2.15svh,24px)]'}`
  return (
    <div lang={lang} className={`page-${lang} ${className}`}>
      <p className={`${line} font-semibold`}>{p.brideParents.map((n, i) => <span key={n} className="block">{i > 0 && `${p.and} `}{n}</span>)}</p>
      <p className={`${line} mt-[.5svh]`}>{p.invite.map((t) => <span key={t} className="block">{t} </span>)}</p>
      <div role="heading" aria-level={hindi ? 2 : 1} className={`${hindi ? 'font-display leading-[1.25]' : 'font-script leading-[1.12]'} my-[.5svh] ${wide ? 'flex items-baseline justify-center gap-[.26em]' : ''}`} style={{ fontSize: `calc(${size} * ${hindi ? 0.8 : 1})` }}>
        <span className={`n-write ${wide ? '' : 'block'}`}>{p.bride}</span>
        <span className={`n-fade text-[0.42em] leading-none ${wide ? '' : 'block'}`}>{p.weds}</span>
        <span className={`n-write ${wide ? '' : 'block'}`}>{p.groom}</span>
      </div>
      {p.groomParents && <p className={line}>{p.groomParents}</p>}
      <p className={`${line} font-semibold`}>{p.date}</p>
      {p.home && <p className={`${line} mx-auto ${wide ? '' : 'max-w-[62%]'}`}><span className="text-[.9em]">{`${p.homeLabel}: ${p.home}`.split(/(?<=,) /).map((t) => <span key={t}><span className="whitespace-nowrap">{t}</span> </span>)}</span></p>}
      {next && <button lang="en" onClick={next} className="n-fade min-h-11 cursor-pointer px-4 text-[15px] font-semibold text-rani underline underline-offset-4">English ↓</button>}
    </div>
  )
}

const ORDER = ['bottom', 'top', 'right', 'left']

// A closed wedding card. The seal comes off, four flaps fold back,
// and we move into the invitation inside.
export default function Opening() {
  const root = useRef(null), stage = useRef(null), stopAt = useRef(1)
  const { w, h } = useBox(stage)
  const [second, setSecond] = useState(false) // reduced motion only: which page is up
  const wide = w > h, k0 = wide ? 0.8 : 0.83, lift = wide ? -h * 0.018 : -h * 0.022

  useGSAP(() => {
    if (!h || calm) return
    const q = gsap.utils.selector(root), dpr = Math.min(window.devicePixelRatio || 1, 2)
    const F = flaps(w, h), a = { left: 0, right: 0, top: 0, bottom: 0 }
    const sharp = (area, max) => Math.min(dpr, Math.sqrt(max / area))
    let gone = false
    const lay = (el, c) => { c.className = 'absolute inset-0 h-full w-full'; el.append(c); return c }

    const parts = ORDER.map((name) => ({ name, el: q(`.flap-${name}`)[0], ...F[name] }))
    // pose of every flap: which face is up, and how the light falls on it
    const pose = () => {
      for (const p of parts) {
        const t = a[p.name], up = t < 90, side = Math.sin((t * Math.PI) / 180)
        p.el.style.transform = t ? `rotate${p.axis}(${p.sign * t}deg)` : 'none'
        if (p.front) { p.front.style.visibility = up ? 'visible' : 'hidden'; p.back.style.visibility = up ? 'hidden' : 'visible' }
        p.el.style.filter = t && t < 176 ? `brightness(${(1 - side * (up ? 0.38 : 0.16)).toFixed(3)})` : 'none'
      }
    }
    pose()

    const intro = gsap.timeline({ paused: true })
      .from('.deal', { y: h * 0.12, rotate: -2.5, duration: 1.1, ease: 'power3.out' })
      .from('.stamp', { scale: 1.7, autoAlpha: 0, duration: 0.55, ease: 'power3.in' }, 0.55)
      .fromTo('.write', { clipPath: 'inset(-20% 100% -30% -5%)' }, { clipPath: 'inset(-20% -5% -30% -5%)', duration: 1.3, ease: 'power1.inOut' }, 0.7)
      .from('.t-up', { autoAlpha: 0, duration: 0.7 }, 0.9)
    const cards = parts.flatMap((p) => [toCanvas(<FlapFront name={p.name} w={w} h={h} />, p.box, sharp(p.box[2] * p.box[3], 3e6)), toCanvas(<FlapBack name={p.name} w={w} h={h} />, p.box, 1)])
    const bed = toCanvas(<Bed w={w} h={h} card={[(w * (1 - k0)) / 2, (h * (1 - k0)) / 2 + lift, w * k0, h * k0]} />, [0, 0, w, h], sharp(w * h, 4e6))
    Promise.all([bed, ...cards]).then(([b, ...c]) => {
      if (gone) return
      lay(q('.bed-art')[0], b)
      parts.forEach((p, i) => { p.front = lay(p.el, c[i * 2]); p.back = lay(p.el, c[i * 2 + 1]) })
      pose()
      gsap.to('.desk', { autoAlpha: 1, duration: 0.4 })
      if (window.scrollY < 10) intro.play()
      else intro.progress(1)
    })

    const nudge = gsap.fromTo('.stamp svg', { scale: 1 }, { scale: 1.05, duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    gsap.set('.feather', { rotation: (_, el) => el.dataset.a * 0.06, svgOrigin: '0 0' })
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: smooth, onUpdate: (t) => nudge.paused(t.progress > 0.2) } })
      .to('.cue', { autoAlpha: 0, duration: 0.03 }, 0)
      // the seal lifts, then drops away
      .to('.drop', { scale: 1.16, rotate: -12, duration: 0.06, ease: 'power2.out' }, 0.02)
      .to('.drop', { y: h * 0.95, rotate: 70, duration: 0.13, ease: 'power2.in' }, 0.08)
      .set('.inside', { visibility: 'visible' }, 0.08)
      // sides, then lid, then base
      .to(a, { left: 178, duration: 0.2, ease: 'power1.inOut', onUpdate: pose }, 0.13)
      .to(a, { right: 178, duration: 0.2, ease: 'power1.inOut', onUpdate: pose }, 0.17)
      .to('.cover', { autoAlpha: 0, duration: 0.04 }, 0.33)
      .to(a, { top: 178, duration: 0.17, ease: 'power1.inOut', onUpdate: pose }, 0.35)
      .to(a, { bottom: 178, duration: 0.17, ease: 'power1.inOut', onUpdate: pose }, 0.4)
      // into the card
      .fromTo('.card', { scale: k0, y: lift }, { scale: 1, y: 0, duration: 0.2, ease: 'power1.inOut' }, 0.5)
      .to('.bed-art', { scale: 1.25, duration: 0.2, ease: 'power1.inOut' }, 0.5)
      .set('.flap', { display: 'none' }, 0.71)
      // bells ring, elephants arrive, the peacock opens its feathers
      .from('.ele-l', { x: -w * 0.5, duration: 0.16, ease: 'power2.out' }, 0.56)
      .from('.ele-r', { x: -w * 0.5, duration: 0.16, ease: 'power2.out' }, 0.56)
      .to('.feather', { rotation: (_, el) => +el.dataset.a, duration: 0.15, ease: 'power1.out' }, 0.7)
      .from('.top-line', { opacity: 0, y: 14, stagger: 0.02, duration: 0.05 }, 0.68)
    if (q('.bell').length) tl.fromTo('.bell', { rotate: (i) => (i % 2 ? 16 : -16) }, { rotate: 0, duration: 0.3, ease: 'elastic.out(1.4, .22)' }, 0.5)
    const write = (sel, at) => tl
      .from(`${sel} .n-fade`, { opacity: 0, y: 14, stagger: 0.018, duration: 0.05 }, at)
      .from(`${sel} .n-write`, { clipPath: 'inset(-25% 100% -35% -10%)', stagger: 0.04, duration: 0.09 }, at + 0.03)
    if (wide) { write('.page-hi', 0.71); write('.page-en', 0.76); tl.addLabel('read') }
    else {
      write('.page-hi', 0.71)
      tl.addLabel('read').to({}, { duration: 0.1 }).to('.page-hi', { autoAlpha: 0, y: -24, duration: 0.05 }, '>')
      write('.page-en', tl.duration())
    }
    tl.to({}, { duration: 0.09 })
    stopAt.current = tl.labels.read / tl.duration()
    return () => { gone = true; q('.desk canvas').forEach((c) => c.remove()) }
  }, { scope: root, dependencies: [w, h], revertOnUpdate: true })

  const open = (e) => {
    e.preventDefault()
    // stops on the first page, so there is time to read it
    const end = (root.current.offsetHeight - window.innerHeight) * Math.min(1, stopAt.current + 0.03)
    window.lenis?.scrollTo(end, { duration: 8, easing: (t) => t, force: true })
  }
  const toEnglish = () => window.lenis?.scrollTo(root.current.offsetHeight - window.innerHeight, { duration: 2.5, force: true })
  const longest = Math.max(couple.bride.length, couple.groom.length, 5)
  const size = wide ? `min(${(58 / (couple.bride.length + couple.groom.length + 3)).toFixed(1)}vw, 10.5svh, 96px)` : `min(${(150 / longest).toFixed(1)}vw, 7.3svh, 92px)`
  const F = w ? flaps(w, h) : null, tight = h > 0 && h < 480
  const seal = Math.min(w, h) * (wide ? 0.27 : 0.34)

  return (
    <section ref={root} id="top" className="relative motion-safe:h-[480svh] motion-safe:portrait:h-[600svh]">
      <div ref={stage} className="h-svh overflow-hidden bg-[#fbe3bd] motion-safe:sticky motion-safe:top-0">
        <div className="desk absolute inset-0 motion-safe:invisible motion-safe:opacity-0">
          <div className="bed-art absolute inset-0" aria-hidden="true" />
          <div className="card absolute inset-0 motion-safe:scale-[.8]" style={{ perspective: Math.max(w, h) * 1.9 }}>
            <div className="deal absolute inset-0">
              <div className="inside absolute inset-0 overflow-hidden motion-safe:invisible">
                <Garden w={w} h={h} />
                <div className={`absolute inset-x-0 px-4 text-center text-sindoor ${wide ? 'top-[12svh]' : 'top-[13.5svh]'}`} style={tight ? { top: '9svh' } : undefined}>
                  {!tight && <GaneshSeal className="top-line mx-auto size-[clamp(52px,10svh,110px)]" />}
                  <p className="top-line hindi font-display text-[clamp(14px,2.3svh,22px)]" lang="sa">॥ श्री गणेशाय नमः ॥</p>
                  {wide ? (
                    <div className="mx-auto mt-[1svh] flex w-fit items-stretch justify-center" style={{ gap: Math.min(w * 0.028, 44) }}>
                      <Page lang="hi" {...{ wide, tight, size }} className="w-[clamp(205px,25vw,420px)]" />
                      <span className="top-line w-px bg-[#c99a3c]" aria-hidden="true" />
                      <Page lang="en" {...{ wide, tight, size }} className="w-[clamp(205px,25vw,420px)]" />
                    </div>
                  ) : (
                    <div className="mt-[1svh] grid *:col-start-1 *:row-start-1">
                      <Page lang="hi" {...{ wide, tight, size }} next={calm ? null : toEnglish} className={calm && second ? 'hidden' : ''} />
                      <Page lang="en" {...{ wide, tight, size }} className={calm && !second ? 'hidden' : ''} />
                    </div>
                  )}
                </div>
              </div>

              {F && <div className="motion-reduce:hidden">
                {ORDER.slice(0, 2).map((n) => <Flap key={n} name={n} f={F[n]} />)}
                <div className="cover absolute inset-x-0 top-0 text-center" style={{ paddingTop: tight ? '13%' : wide ? '9svh' : '8.6svh', ...(tight && { paddingTop: '14svh' }) }}>
                  <p className="write font-script text-[#fbdc92]" style={{ fontSize: wide ? 'min(6.8vw, 13svh)' : 'min(12.6vw, 8svh)', textShadow: '0 2px 1px rgb(60 0 16 / .6)' }}>You<span className="-mr-[0.12em]">’</span>re invited</p>
                  <p className="write font-display hindi text-[#fbdc92]" lang="hi" style={{ fontSize: wide ? 'min(2.5vw, 4.4svh)' : 'min(5.6vw, 3.4svh)', textShadow: '0 2px 1px rgb(60 0 16 / .6)' }}>सादर आमंत्रण</p>
                </div>
                {ORDER.slice(2).map((n) => <Flap key={n} name={n} f={F[n]} />)}
                <div className="drop absolute" style={{ width: seal, height: seal, left: (w - seal) / 2, top: (h - seal) / 2 }}>
                  <button onClick={open} aria-label="Open the card" className="stamp size-full cursor-pointer rounded-full drop-shadow-[0_6px_7px_rgb(43_3_16/.55)]"><Seal className="size-full" /></button>
                </div>
              </div>}
            </div>
          </div>
        </div>
        <button onClick={open} className="cue t-up absolute bottom-[max(14px,2.6svh)] left-1/2 h-13 -translate-x-1/2 cursor-pointer rounded-full bg-rani px-8 text-lg font-semibold whitespace-nowrap text-malai shadow-[0_6px_20px_rgb(69_9_31/.35)] motion-reduce:hidden"><span lang="hi">खोलें</span> · Tap to open</button>
        {calm && !wide && <button onClick={() => setSecond(!second)} className="absolute bottom-[max(14px,2.6svh)] left-1/2 h-13 -translate-x-1/2 cursor-pointer rounded-full bg-rani px-8 text-lg font-semibold whitespace-nowrap text-malai">{second ? 'हिंदी में पढ़ें' : 'Read in English'}</button>}
      </div>
    </section>
  )
}

const Flap = ({ name, f }) => (
  <div className={`flap flap-${name} absolute`} aria-hidden="true" style={{ left: f.box[0], top: f.box[1], width: f.box[2], height: f.box[3], transformOrigin: f.origin }} />
)
