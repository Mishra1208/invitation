import { useRef } from 'react'
import { gsap, useGSAP, calm, smooth } from '../lib/gsap'
import { useBox } from '../lib/hooks'
import { functions } from '../config'
import { dateText, mapLink, timeText } from '../lib/event'
import { scallop } from '../lib/geometry'
import { Halo, Mandap } from '../art/Mandap'
import { Seated } from '../art/Standing'
import { Garland, Strand } from '../art/Flora'

const Gate = ({ flip }) => (
  <svg viewBox="0 0 400 900" preserveAspectRatio="none" className={`h-full w-full ${flip ? '-scale-x-100' : ''}`} aria-hidden="true">
    <rect width="400" height="900" fill="#7a3f1c" /><rect width="16" height="900" fill="#4a2213" /><rect x="378" width="22" height="900" fill="#5c2c11" />
    {[0, 1, 2].map((r) => <g key={r} transform={`translate(0 ${r * 290 + 24})`}>
      <rect x="44" y="0" width="306" height="262" rx="8" fill="#4a2213" /><rect x="56" y="12" width="282" height="238" rx="6" fill="#8f4f28" /><rect x="72" y="28" width="250" height="206" rx="4" fill="#7a3f1c" />
      <path d={scallop(76, 14)} transform="translate(197 131)" fill="#e0a93c" /><path d={scallop(62, 12)} transform="translate(197 131)" fill="#9c0f2b" /><path d={scallop(38, 10)} transform="translate(197 131)" fill="#e0a93c" /><path d={scallop(18, 8)} transform="translate(197 131)" fill="#7a3f1c" />
      {[[72, 28], [322, 28], [72, 234], [322, 234]].map(([x, y]) => <circle key={x + y * 9} cx={x} cy={y} r="9" fill="#e0a93c" />)}
    </g>)}
    <circle cx="366" cy="470" r="26" fill="none" stroke="#f2c65a" strokeWidth="8" /><circle cx="366" cy="444" r="9" fill="#f2c65a" />
  </svg>
)

export default function Wedding() {
  const root = useRef(null), stage = useRef(null)
  const { w, h } = useBox(stage)
  const e = functions.wedding
  useGSAP(() => {
    if (calm) { gsap.set('.gate', { display: 'none' }); return }
    if (!h) return
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: smooth } })
      .to('.gate-l', { rotateY: -100, duration: 0.5, ease: 'power1.inOut' }, 0.04)
      .to('.gate-r', { rotateY: 100, duration: 0.5, ease: 'power1.inOut' }, 0.04)
      .to('.gate', { autoAlpha: 0, duration: 0.06 }, 0.5)
      .fromTo('.inner', { scale: 0.86 }, { scale: 1, duration: 0.56, ease: 'power1.out' }, 0.04)
      .fromTo('.halo', { rotate: -70, scale: 0.6 }, { rotate: 0, scale: 1, duration: 0.8, ease: 'power1.out' }, 0.04)
      .from('.hangs', { y: -h * 0.1, opacity: 0, duration: 0.3, ease: 'power2.out' }, 0.26)
      .from('.w-up', { opacity: 0, y: 30, stagger: 0.06, duration: 0.12 }, 0.46)
      .to('.gate-top', { yPercent: -110, duration: 0.2 }, 0.42)
      .to({}, { duration: 0.2 })
  }, { scope: root, dependencies: [w, h], revertOnUpdate: true })

  return (
    <section ref={root} id="wedding" className="relative motion-safe:h-[260svh]">
      <div ref={stage} className="relative h-svh overflow-hidden bg-[#8c0c2a] text-malai motion-safe:sticky motion-safe:top-0">
        <div className="inner absolute inset-0 origin-bottom will-change-transform">
          <div className="wall absolute inset-0" />
          <Halo className="halo absolute top-[72%] left-1/2 size-[min(128vw,108svh)] -translate-1/2 opacity-[.16] will-change-transform" />
          <Mandap w={w} h={h} />
          <div className="absolute inset-x-[13%] top-[31%] text-center md:inset-x-[22%] md:top-[30%] [@media(max-height:480px)]:top-[30%]!">
            <p className="w-up hindi [@media(max-height:480px)]:hidden font-display text-[clamp(22px,3.6svh,38px)] text-haldi" lang="hi">॥ {e.hindi} ॥</p>
            <h2 className="w-up font-script text-[clamp(50px,min(16vw,10svh),104px)]">{e.name}</h2>
            <p className="w-up mt-1 text-[clamp(19px,2.8svh,26px)] font-semibold">{dateText(e)}{e.start && `, ${timeText(e)}`}</p>
            <p className="w-up text-[clamp(17px,2.4svh,22px)]">{e.venue}</p>
            {mapLink(e) && <a className="w-up inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href={mapLink(e)} target="_blank" rel="noreferrer">Directions</a>}
          </div>
          <Seated className="couple absolute bottom-[7.5%] left-1/2 w-[min(90vw,54svh)] -translate-x-1/2 [@media(max-height:480px)]:w-[46svh]" />
        </div>
        <div className="gate absolute inset-0" style={{ perspective: 1800 }} aria-hidden="true">
          <div className="gate-l absolute inset-y-0 left-0 w-1/2 origin-left"><Gate /></div>
          <div className="gate-r absolute inset-y-0 right-0 w-1/2 origin-right"><Gate flip /></div>
        </div>
        <svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMin slice" className="gate-top absolute inset-x-0 top-0 h-[44svh] w-full motion-reduce:hidden" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <Garland key={i} from={[i * 400, -8]} to={[i * 400 + 400, -8]} sag={120} s={38} leaves />)}
          {[0, 1, 2, 3, 4].map((i) => <Strand key={i} x={i * 400} y={-8} len={290} s={36} delay={i} />)}
        </svg>
      </div>
    </section>
  )
}
