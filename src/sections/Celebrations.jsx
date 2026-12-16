import { useRef } from 'react'
import { gsap, useGSAP, calm } from '../lib/gsap'
import { functions } from '../config'
import { dateText, mapLink, timeText } from '../lib/event'
import { scallop } from '../lib/geometry'
import { Fan } from '../art/Fan'
import { Flower, Garland, Strand } from '../art/Flora'

const icons = {
  engagement: <g fill="none" strokeWidth="3"><circle cx="-5" cy="3" r="8" /><circle cx="6" cy="3" r="8" /><path d="M3 -8L6 -12L9 -8L6 -5Z" fill="#ffe9ae" strokeWidth="1" /></g>,
  haldi: <g strokeWidth="0"><path d="M-13 1H13C12 11 6 14 0 14C-6 14 -12 11 -13 1Z" /><path d="M-9 -1C-6 -10 6 -10 9 -1Z" /></g>,
  mehndi: <g strokeWidth="0"><path d="M0 -14C10 -8 12 6 0 14C-12 6 -10 -8 0 -14Z" /><path d="M0 -9V10" stroke="#0f4a30" strokeWidth="2" /></g>,
}
const LOOK = {
  engagement: { tones: ['#a50f4c', '#d6246a', '#ffc2d8'], ink: '#a50f4c', kind: 'rose' },
  haldi: { tones: ['#d97706', '#f0a30a', '#fff0b8'], ink: '#a8480a', kind: 'orange' },
  mehndi: { tones: ['#0f4a30', '#1f7a4c', '#bfe3b4'], ink: '#0f4a30', kind: 'yellow' },
}

// A printed cloth that unrolls below the fan.
const Hem = ({ c, kind }) => (
  <svg viewBox="0 0 340 62" className="mt-5 w-full" aria-hidden="true">
    <rect width="340" height="5" fill={c} /><path d="M0 12H340" stroke={c} strokeWidth="2" strokeDasharray="7 6" />
    {[28, 85, 142, 198, 255, 312].map((x) => <g key={x}><path d="M0 4C9 10 9 20 0 26C-9 20 -9 10 0 4Z" transform={`translate(${x + 28} 18)`} fill={c} opacity={x > 300 ? 0 : 0.75} /><Flower x={x} y={35} s={32} kind={kind} /></g>)}
    <rect y="57" width="340" height="5" fill={c} />
  </svg>
)

function Event({ id }) {
  const e = functions[id], { tones, ink, kind } = LOOK[id]
  return (
    <article className="ev relative mx-auto w-full max-w-[350px] text-center" style={{ color: ink }}>
      <div className="fan relative z-10 px-1"><Fan tones={tones} icon={icons[id]} /></div>
      <div className="cloth -mt-9 bg-[#fff7e6] pt-12 shadow-[0_14px_30px_rgb(90_40_10/.22)]">
        <p className="ln hindi font-display text-[22px]" lang="hi">{e.hindi}</p>
        <h3 className="ln font-script text-[60px]">{e.name}</h3>
        <p className="ln mt-2 text-[19px] font-semibold text-ink">{dateText(e)}{e.start && `, ${timeText(e)}`}</p>
        <p className="ln text-[17px] text-ink">{e.venue}</p>
        {mapLink(e) && <a className="ln inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href={mapLink(e)} target="_blank" rel="noreferrer">Directions</a>}
        <Hem c={ink} kind={kind} />
      </div>
      <div className="roller h-3.5 rounded-full" style={{ background: `linear-gradient(#f2c65a,#a86a12)` }} />
    </article>
  )
}

export default function Celebrations() {
  const root = useRef(null)
  useGSAP(() => {
    if (calm) return
    gsap.utils.toArray('.ev').forEach((ev, i) => {
      const q = gsap.utils.selector(ev)
      const cloth = q('.cloth')[0]
      const side = window.innerWidth >= 900 ? i * 0.25 : 0
      gsap.timeline({ delay: side, scrollTrigger: { trigger: ev, start: 'top 72%', toggleActions: 'play none none none' } })
        .from(q('.fan'), { y: -60, opacity: 0, duration: 0.5, ease: 'power2.out' })
        .from(q('.blade'), { rotation: (n, el) => -el.dataset.a + 8, svgOrigin: '0 0', duration: 1.1, ease: 'back.out(1.5)', stagger: 0.012 }, 0.25)
        .from(cloth, { clipPath: 'inset(0% -10% 100% -10%)', duration: 1.1, ease: 'power2.inOut' }, 0.8)
        .from(q('.roller'), { y: () => -cloth.offsetHeight + 30, duration: 1.1, ease: 'power2.inOut' }, 0.8)
        .from(q('.ln'), { opacity: 0, y: 14, stagger: 0.1, duration: 0.5 }, 1.2)
    })
  }, { scope: root })

  return (
    <section ref={root} id="functions" className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_20%,#ffe9c2,#f3bd78)] px-5 pt-[9svh] pb-[19svh] text-sindoor">
      <svg viewBox="0 0 1600 260" preserveAspectRatio="xMidYMin slice" className="absolute inset-x-0 top-0 h-[200px] w-full" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 400} 0H${i * 400 + 400}Q${i * 400 + 340} 62 ${i * 400 + 200} 66Q${i * 400 + 60} 62 ${i * 400} 0Z`} fill={i % 2 ? '#ffc21f' : '#f58a1f'} />)}
        {[0, 1, 2, 3, 4].map((i) => <Strand key={i} x={i * 400} y={-6} len={170} s={28} kinds={['white', 'white', 'rose']} delay={i} />)}
      </svg>
      <svg viewBox="0 0 1600 130" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[13svh] w-full" aria-hidden="true">
        <rect width="1600" height="130" fill="#0c6a70" /><rect width="1600" height="9" fill="#f2b63c" />
        {Array.from({ length: 13 }, (_, i) => <g key={i} transform={`translate(${62 + i * 123} 74)`}><path d={scallop(40, 10)} fill="#128089" /><path d={scallop(25, 8)} fill="#f58a1f" /><path d={scallop(12, 6)} fill="#fff4dc" /></g>)}
      </svg>
      <h2 className="font-script relative mt-14 text-center text-[clamp(54px,9vw,96px)]">The celebrations</h2>
      <div className="relative mx-auto mt-10 grid max-w-6xl gap-16 min-[900px]:grid-cols-3 min-[900px]:gap-8">
        {['engagement', 'haldi', 'mehndi'].map((id) => <Event key={id} id={id} />)}
      </div>
    </section>
  )
}
