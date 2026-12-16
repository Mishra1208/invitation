import { useRef } from 'react'
import { gsap, useGSAP, calm } from '../lib/gsap'
import { functions } from '../config'
import { dateText, mapEmbed, mapLink, place, timeText } from '../lib/event'
import { scallop } from '../lib/geometry'
import { Curtain } from '../art/Curtain'
import { Flower } from '../art/Flora'

const LOOK = {
  wedding: { ink: '#9c0f2b', kind: 'rose' },
  reception: { ink: '#0c6a70', kind: 'orange' },
  haldi: { ink: '#a8480a', kind: 'orange' },
  mehndi: { ink: '#0f4a30', kind: 'yellow' },
  engagement: { ink: '#a50f4c', kind: 'rose' },
}

// Painted map, shown until the address is filled in and while Google Maps loads.
const PaintedMap = ({ ink, kind }) => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
    <rect width="400" height="300" fill="#fbe6bd" />
    <path d="M-10 226C60 196 90 262 168 244C250 224 262 286 410 252V310H-10Z" fill="#7dbab0" /><path d="M-10 240C60 212 90 276 168 258C250 238 262 298 410 266" stroke="#a9d6cd" strokeWidth="4" fill="none" />
    <path d="M22 22H112V88H22Z" fill="#a9c686" /><path d="M292 148H384V212H292Z" fill="#a9c686" />
    {[[42, 44], [72, 66], [94, 40], [312, 172], [344, 190], [366, 166]].map(([x, y]) => <g key={x}><path d={scallop(12, 8)} transform={`translate(${x} ${y})`} fill="#3f6b3c" /><path d={scallop(7, 6)} transform={`translate(${x - 2} ${y - 2})`} fill="#7fa863" /></g>)}
    <g fill="none" strokeLinecap="round">
      {[['#e2b36a', 24], ['#fffaf0', 17]].map(([c, w]) => <path key={c} d="M-10 122C90 112 130 140 200 136S330 116 410 124M140 -10C132 60 150 120 142 190S120 260 128 310M270 -10C282 50 262 90 274 134S280 240 262 310" stroke={c} strokeWidth={w} />)}
      <path d="M200 136C200 100 212 60 204 -10M-10 180C40 176 90 184 142 182" stroke="#fffaf0" strokeWidth="8" />
      <path d="M-10 122C90 112 130 140 200 136" stroke={ink} strokeWidth="4" strokeDasharray="2 12" />
    </g>
    {[[300, 34, '#f0a9a0'], [344, 60, '#d9a0b8'], [34, 148, '#eec27e'], [84, 150, '#d9a0b8'], [170, 164, '#eec27e'], [218, 172, '#f0a9a0']].map(([x, y, c]) => <path key={x} d={`M${x} ${y + 30}V${y + 10}L${x + 13} ${y}L${x + 26} ${y + 10}V${y + 30}Z`} fill={c} />)}
    <ellipse cx="200" cy="139" rx="17" ry="5" fill="#45091f" opacity=".3" />
    <g className="pin"><path d="M200 138C186 106 162 94 162 64C162 42 179 26 200 26S238 42 238 64C238 94 214 106 200 138Z" fill={ink} stroke="#fff4dc" strokeWidth="3" /><circle cx="200" cy="64" r="26" fill="#fff4dc" /><Flower x={200} y={64} s={46} kind={kind} /></g>
  </svg>
)

// Functions at the same place share one card.
function cards() {
  const out = []
  for (const id of ['wedding', 'reception', 'haldi', 'mehndi', 'engagement']) {
    const e = functions[id], at = place(e)
    if (id === 'engagement' && !at) continue
    const twin = at && out.find((c) => c.at === at)
    twin ? twin.ids.push(id) : out.push({ at, ids: [id] })
  }
  return out
}

function Card({ ids }) {
  const first = functions[ids[0]], { ink, kind } = LOOK[ids[0]]
  const names = ids.map((id) => functions[id].name).join(' & ')
  const link = mapLink(first), embed = mapEmbed(first)
  return (
    <article className="hang mx-auto flex w-full max-w-[440px] flex-col text-center" style={{ color: ink }}>
      <svg viewBox="0 0 320 50" className="w-full" aria-hidden="true"><path d="M60 50L160 10L260 50" stroke="#b87a12" strokeWidth="3" fill="none" /><Flower x={160} y={16} s={30} kind={kind} /></svg>
      <div className="flex grow flex-col rounded-[10px] bg-gold p-[7px] shadow-[0_14px_30px_rgb(109_17_64/.24)]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-[5px]">
          <PaintedMap ink={ink} kind={kind} />
          {/* The map is a picture of the place: a tap opens the real Google Maps, and scrolling never gets stuck on it. */}
          {embed && <iframe src={embed} title={`Map of ${first.venue}`} loading="lazy" tabIndex={-1} referrerPolicy="no-referrer-when-downgrade" className="pointer-events-none absolute inset-0 h-full w-full border-0" />}
          {link && <a href={link} target="_blank" rel="noreferrer" className="absolute inset-0" aria-label={`Open ${first.venue} in Google Maps`} />}
          <Curtain />
        </div>
        <div className="flex grow flex-col items-center bg-[#fffaf0] px-5 pt-4 pb-6">
          <p className="hindi font-display text-[21px]" lang="hi">{ids.map((id) => functions[id].hindi).join(' · ')}</p>
          <h3 className={`font-script ${ids.length > 1 ? 'text-[42px]' : 'text-[54px]'}`}>{names}</h3>
          <p className="mt-2 text-[20px] leading-snug font-semibold text-ink">{first.venue}</p>
          {first.address && <p className="mt-1 text-[17px] leading-snug text-ink">{first.address}</p>}
          {ids.map((id) => <p key={id} className="mt-1 text-[17px] text-ink">{ids.length > 1 && `${functions[id].name}: `}{dateText(functions[id])}{functions[id].start && `, ${timeText(functions[id])}`}</p>)}
          {link && <div className="mt-auto pt-4"><a href={link} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[18px] font-semibold text-malai" style={{ background: ink }}>
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true"><path d="M12 22C9 15 5 13 5 8.500A7 7 0 0 1 19 8.500C19 13 15 15 12 22Z" fill="#ffc21f" /><circle cx="12" cy="8.500" r="2.800" fill={ink} /></svg>
            Open in Google Maps
          </a></div>}
        </div>
      </div>
    </article>
  )
}

export default function Venue() {
  const root = useRef(null), list = cards()
  useGSAP(() => {
    if (calm) { gsap.set('.curtain', { display: 'none' }); return }
    gsap.utils.toArray('.hang').forEach((f, i) => {
      const q = gsap.utils.selector(f), late = window.innerWidth >= 900 ? i * 0.2 : 0
      gsap.timeline({ delay: late, scrollTrigger: { trigger: f, start: 'top 72%' } })
        .from(f, { rotate: i % 2 ? 5 : -5, transformOrigin: '50% 0%', duration: 2.4, ease: 'elastic.out(1.1,.32)' }, 0)
        .to(q('.curtain'), { yPercent: -101, duration: 1.2, ease: 'power2.inOut' }, 0.35)
        .from(q('.pin'), { y: -150, duration: 0.9, ease: 'bounce.out' }, 0.9)
    })
  }, { scope: root })
  const cols = { 1: '', 2: 'min-[900px]:grid-cols-2 min-[900px]:max-w-4xl', 3: 'min-[900px]:grid-cols-3', 4: 'min-[900px]:grid-cols-2 min-[900px]:max-w-4xl', 5: 'min-[900px]:grid-cols-3' }[list.length]
  return (
    <section ref={root} id="venue" className="silk relative overflow-hidden px-5 py-[10svh] text-plum">
      <h2 className="font-script text-center text-[clamp(54px,9vw,96px)]">Venue</h2>
      <div className={`mx-auto mt-5 grid max-w-6xl gap-x-7 gap-y-10 ${cols}`}>
        {list.map((c) => <Card key={c.ids[0]} ids={c.ids} />)}
      </div>
    </section>
  )
}
