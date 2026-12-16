import { memo } from 'react'
import { dome, mehrab, scallop } from '../lib/geometry'
import { Banana, Pillar } from './Arch'
import { Diya, Flower, Garland, Strand } from './Flora'

const GOLD = { a: '#f2b63c', b: '#c8861a', c: '#f7c95f', d: '#a86a12', e: '#e9a92e', f: '#ffe3a1', g: '#9a5c0c' }

// Golden wheel that turns slowly behind the couple.
export const Halo = (p) => (
  <svg viewBox="-500 -500 1000 1000" aria-hidden="true" {...p}>
    {Array.from({ length: 36 }, (_, i) => <path key={i} transform={`rotate(${i * 10})`} d={i % 2 ? 'M-9 -330L0 -480L9 -330Z' : 'M0 -330C22 -366 18 -410 0 -440C-18 -410 -22 -366 0 -330Z'} fill="#f2b63c" />)}
    <g fill="none" stroke="#f2b63c"><circle r="318" strokeWidth="5" /><circle r="300" strokeWidth="12" strokeDasharray="0.1 23.560" strokeLinecap="round" /><path d={scallop(282, 30)} strokeWidth="4" /><circle r="212" strokeWidth="3" /></g>
    {Array.from({ length: 18 }, (_, i) => <path key={i} transform={`rotate(${i * 20})`} d="M0 -216C20 -232 20 -254 0 -274C-20 -254 -20 -232 0 -216Z" fill="none" stroke="#f2b63c" strokeWidth="4" />)}
  </svg>
)

const Lantern = ({ x, y, len, s, c, delay }) => (
  <g transform={`translate(${x} ${y})`}><g className="sway" style={{ animationDelay: `${-delay}s`, animationDuration: '6s' }}>
    <path d={`M0 0V${len}`} stroke="#f2c65a" strokeWidth="2" />
    <g transform={`translate(0 ${len}) scale(${s})`}>
      <circle cy="44" r="92" fill="url(#lamp)" />
      <circle cy="2" r="6" fill="none" stroke="#f2c65a" strokeWidth="3" /><path d="M-18 22C-16 10 16 10 18 22L26 30H-26Z" fill="#f2b63c" />
      <path d="M-26 30H26L34 50L20 78H-20L-34 50Z" fill={c} /><path d="M-9 30H9L12 50L7 78H-7L-12 50Z" fill="#ffe9ae" /><path d="M9 30H26L34 50L20 78H7L12 50Z" fill="#45091f" opacity=".16" />
      <path d="M-26 30H26L34 50L20 78H-20L-34 50ZM-34 50H34M-9 30L-12 50L-7 78M9 30L12 50L7 78" fill="none" stroke="#f2c65a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-22 78H22L14 88H-14Z" fill="#c8861a" /><path d="M0 88V100" stroke="#f2c65a" strokeWidth="3" /><path d="M-6 100H6L9 124H-9Z" fill="#d3145a" />
    </g>
  </g></g>
)

// Three painted pots, biggest at the bottom, with a coconut on top.
const Pots = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[0, 46, '#c3142f', '#f2b63c'], [-72, 37, '#f58a1f', '#fff4dc'], [-130, 28, '#0c6a70', '#ffd43b']].map(([b, r, c, d]) => <g key={b} transform={`translate(0 ${b})`}>
      <path d={`M${-r * 0.45} ${-r * 1.62}H${r * 0.45}L${r * 0.4} ${-r * 1.4}C${r * 1.25} ${-r * 1.2} ${r * 1.2} 0 ${r * 0.5} 0H${-r * 0.5}C${-r * 1.2} 0 ${-r * 1.25} ${-r * 1.2} ${-r * 0.4} ${-r * 1.4}Z`} fill={c} /><path d={`M${r * 0.4} ${-r * 1.4}C${r * 1.25} ${-r * 1.2} ${r * 1.2} 0 ${r * 0.5} 0H${r * 0.1}C${r * 0.8} ${-r * 0.3} ${r * 0.7} ${-r * 1.2} ${r * 0.1} ${-r * 1.4}Z`} fill="#45091f" opacity=".2" />
      <path d={`M${-r * 0.92} ${-r * 0.9}Q0 ${-r * 0.62} ${r * 0.92} ${-r * 0.9}M${-r * 0.86} ${-r * 0.42}Q0 ${-r * 0.14} ${r * 0.86} ${-r * 0.42}`} stroke={d} strokeWidth="3" fill="none" /><path d={`M${-r * 0.86} ${-r * 0.64}Q0 ${-r * 0.36} ${r * 0.86} ${-r * 0.64}`} stroke={d} strokeWidth="6" strokeDasharray="0.1 11" strokeLinecap="round" fill="none" />
      <rect x={-r * 0.56} y={-r * 1.72} width={r * 1.12} height={r * 0.2} rx="3" fill={d} />
    </g>)}
    {[-58, -30, 30, 58].map((a) => <path key={a} transform={`translate(0 -176) rotate(${a})`} d="M0 0C11 -14 10 -34 0 -46C-10 -34 -11 -14 0 0Z" fill="#1c7a45" />)}<path d="M-16 -180C-18 -204 -6 -214 0 -222C6 -214 18 -204 16 -180Z" fill="#8a5427" /><path d="M0 -222C6 -214 18 -204 16 -180H4C8 -196 6 -210 0 -222Z" fill="#6b3d18" />
  </g>
)

const Dome = ({ x, y, r, c, d }) => (
  <g>
    <rect x={x - r * 0.95} y={y - r * 0.16} width={r * 1.9} height={r * 0.3} rx="3" fill="#f2b63c" />
    <path d={dome(x, y - r * 0.12, r)} fill={c} /><path d={`M${x} ${y - r * 1.87}C${x + r * 0.5} ${y - r * 1.32} ${x + r * 1.25} ${y - r * 0.87} ${x + r * 0.82} ${y - r * 0.12}H${x + r * 0.34}C${x + r * 0.7} ${y - r * 0.9} ${x + r * 0.28} ${y - r * 1.36} ${x} ${y - r * 1.87}Z`} fill={d} />
    <path d={`M${x - r * 0.3} ${y - r * 0.12}C${x - r * 0.56} ${y - r * 0.86} ${x - r * 0.2} ${y - r * 1.4} ${x} ${y - r * 1.87}C${x + r * 0.2} ${y - r * 1.4} ${x + r * 0.56} ${y - r * 0.86} ${x + r * 0.3} ${y - r * 0.12}`} fill="none" stroke="#ffe3a1" strokeWidth="2" opacity=".8" />
    <path d={`M${x} ${y - r * 1.8}V${y - r * 2.45}`} stroke="#f2c65a" strokeWidth={r * 0.09} strokeLinecap="round" /><circle cx={x} cy={y - r * 1.98} r={r * 0.13} fill="#f2c65a" /><circle cx={x} cy={y - r * 2.22} r={r * 0.08} fill="#f2c65a" />
  </g>
)

// Wedding canopy sized to its stage in px.
export const Mandap = memo(function Mandap({ w, h }) {
  if (!w) return null
  const small = w < 700 || h > w * 1.1, mw = Math.min(w * (small ? 1 : 0.92), h * 1.75), x0 = (w - mw) / 2, x1 = w - x0, cx = w / 2
  const u = Math.min(h / 810, w / (small ? 420 : 1100)), pw = (small ? 40 : 78) * u
  const eave = h * (small ? 0.2 : 0.235), base = h * 0.9, spring = eave + h * (small ? 0.13 : 0.2)
  const i0 = x0 + pw * 0.86, i1 = x1 - pw * 0.86
  const arch = mehrab({ x0: i0, x1: i1, top: eave + 24 * u, spring, bottom: base, lobes: small ? 4 : 6 })
  const roof = h * (small ? 0.05 : 0.088), petals = Math.round(mw / (30 * u))
  const steps = [[0, 0.028, '#a50f2c'], [0.028, 0.034, '#8c0c25'], [0.062, 0.06, '#6d081c']]

  const drape = (s) => {
    const a = s > 0 ? i0 - 4 : i1 + 4, m = (v) => a + s * v, d = mw * (small ? 0.17 : 0.235), y = h * (small ? 0.4 : 0.57), top = eave + 10
    const silk = (k, t) => `M${a} ${top}H${m(d * k)}C${m(d * 0.72 * k)} ${top + (y - top) * 0.55} ${m(d * 0.34 * k)} ${y - t} ${m(pw * 0.5)} ${y}H${a}Z`
    return (
      <g className={s > 0 ? 'drape-l' : 'drape-r'}>
        <path d={`M${a} ${y - 6}H${m(pw * 0.5)}C${m(pw * 1.25)} ${y + h * 0.1} ${m(pw * 0.9)} ${y + h * 0.2} ${m(pw * 1.3)} ${base - 4}H${a}Z`} fill="#d3145a" /><path d={`M${a} ${y}H${m(pw * 0.2)}C${m(pw * 0.6)} ${y + h * 0.1} ${m(pw * 0.4)} ${y + h * 0.2} ${m(pw * 0.6)} ${base - 4}H${a}Z`} fill="#a50f4c" /><path d={`M${m(pw * 0.5)} ${y}C${m(pw * 1.25)} ${y + h * 0.1} ${m(pw * 0.9)} ${y + h * 0.2} ${m(pw * 1.3)} ${base - 4}`} stroke="#f2b63c" strokeWidth={5 * u} fill="none" />
        <path d={silk(1.28, 14)} fill="#f58a1f" /><path d={silk(1.12, 18)} fill="#d96a0b" /><path d={silk(1, 24)} fill="#e0266c" /><path d={silk(0.78, 30)} fill="#c3115a" /><path d={silk(0.56, 34)} fill="#a50f4c" /><path d={silk(0.3, 38)} fill="#850b3d" />
        {[[1.28, 14], [1, 24]].map(([k, t]) => <path key={k} d={silk(k, t).split('H' + a)[0].replace(/^M[^C]+/, `M${m(d * k)} ${top}`)} fill="none" stroke="#f2c65a" strokeWidth={(k > 1 ? 4 : 5) * u} />)}
        <g transform={`translate(${m(pw * 0.36)} ${y})`}><path d={`M${-8 * u} 0L${-12 * u} ${62 * u}H${12 * u}L${8 * u} 0Z`} fill="#f2b63c" /><path d={`M0 0L${4 * u} ${62 * u}H${12 * u}L${8 * u} 0Z`} fill="#c8861a" /><Flower s={pw * 0.95} kind="yellow" /><Flower s={pw * 0.5} kind="rose" /></g>
      </g>
    )
  }
  return (
    <svg width={w} height={h} className="absolute inset-0" aria-hidden="true">
      <defs>
        <radialGradient id="lamp"><stop offset="0" stopColor="#ffd98a" stopOpacity=".6" /><stop offset="1" stopColor="#ffb84d" stopOpacity="0" /></radialGradient>
        <pattern id="carve" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#e07a12" /><path d="M22 3C28 13 31 16 41 22C31 28 28 31 22 41C16 31 13 28 3 22C13 16 16 13 22 3Z" fill="#f2982c" stroke="#ffc65c" strokeWidth="1.600" /><circle cx="22" cy="22" r="4.500" fill="#b30d3a" /><path d={scallop(5, 6)} fill="#ffc65c" /><path d={scallop(5, 6)} transform="translate(44 44)" fill="#ffc65c" /><path d={scallop(5, 6)} transform="translate(44 0)" fill="#ffc65c" /><path d={scallop(5, 6)} transform="translate(0 44)" fill="#ffc65c" /></pattern>
      </defs>

      {/* banana plants tied outside the pillars */}
      {!small && [1, -1].map((s) => <g key={s} transform={s < 0 ? `translate(${w} 0) scale(-1 1)` : undefined}><Banana x={x0 + pw * 0.5} y={base} r={-26} s={1.02 * u} /><Banana x={x0 + pw * 0.4} y={base} r={-4} s={1.24 * u} /><Banana x={x0 + pw * 0.5} y={base} r={-52} s={0.8 * u} /></g>)}

      <g className="hangs">
        {(small ? [[0.35, 0.05, 13], [0.65, 0.05, 13]] : [[0.335, 0.13, 22], [0.385, 0.09, 20], [0.615, 0.09, 20], [0.665, 0.13, 22]]).map(([k, l, s], i) => <Strand key={k} x={x0 + mw * k} y={eave + 8} len={h * l} s={s * (small ? 1 : u)} kinds={i % 2 ? ['yellow', 'rose', 'white'] : ['orange', 'yellow', 'rose']} delay={i} />)}
        {!small && [[0.28, 0.2, '#f06595'], [0.72, 0.2, '#f06595'], [0.232, 0.31, '#ff922b'], [0.768, 0.31, '#ff922b']].map(([k, l, c], i) => <Lantern key={k} x={x0 + mw * k} y={eave} len={h * l} s={(i > 1 ? 0.66 : 0.82) * u} c={c} delay={i * 1.3} />)}
      </g>
      {drape(1)}{drape(-1)}

      {/* carved arch between the pillars */}
      <path fillRule="evenodd" d={`M${x0} ${eave}H${x1}V${spring + 30 * u}H${i1}V${base}H${i0}V${spring + 30 * u}H${x0}Z${arch}Z`} fill="url(#carve)" />
      <path d={arch} fill="none" stroke="#a86a12" strokeWidth={11 * u} /><path d={arch} fill="none" stroke="#ffd97a" strokeWidth={5 * u} />
      {[1, -1].map((s) => <g key={s} transform={s < 0 ? `translate(${w} 0) scale(-1 1)` : undefined}>
        <Pillar x={x0 + (small ? -4 : 0)} y={spring} w={pw} h={base - spring} t={GOLD} />
        {Array.from({ length: Math.floor((base - spring - 250 * (pw / 100)) / (13 * u)) }, (_, i) => <Flower key={i} x={x0 + (small ? -4 : 0) + pw * (0.5 + 0.4 * Math.sin(i * 0.52))} y={spring + pw * 1.35 + i * 13 * u} s={(small ? 15 : 22) * u} kind={i % 3 === 2 ? 'rose' : i % 3 ? 'yellow' : 'orange'} />)}
      </g>)}

      {/* roof, domes and cornice */}
      <Dome x={x0 + mw * 0.2} y={eave - roof * 0.62} r={h * (small ? 0.026 : 0.042)} c="#d3145a" d="#a50f4c" /><Dome x={x1 - mw * 0.2} y={eave - roof * 0.62} r={h * (small ? 0.026 : 0.042)} c="#d3145a" d="#a50f4c" />
      <Dome x={cx} y={eave - roof * 1.04} r={h * (small ? 0.036 : 0.05)} c="#f58a1f" d="#d96a0b" />
      <path d={`M${x0 - 12 * u} ${eave}C${x0 + mw * 0.1} ${eave - roof * 0.5} ${cx - mw * 0.22} ${eave - roof * 1.1} ${cx} ${eave - roof * 1.1}S${x1 - mw * 0.1} ${eave - roof * 0.5} ${x1 + 12 * u} ${eave}Z`} fill="url(#carve)" stroke="#ffd97a" strokeWidth={4 * u} />
      <rect x={x0 - 16 * u} y={eave - 8 * u} width={mw + 32 * u} height={22 * u} rx="4" fill="#f2b63c" /><rect x={x0 - 16 * u} y={eave + 8 * u} width={mw + 32 * u} height={6 * u} rx="3" fill="#a86a12" />
      {Array.from({ length: petals }, (_, i) => <path key={i} transform={`translate(${x0 + (i + 0.5) * (mw / petals)} ${eave + 14 * u}) scale(${u})`} d="M-13 0H13C13 12 6 18 0 24C-6 18 -13 12 -13 0Z" fill={i % 2 ? '#0c6a70' : '#d3145a'} stroke="#ffd97a" strokeWidth="1.800" />)}
      {Array.from({ length: small ? 2 : 4 }, (_, i) => { const n = small ? 2 : 4, s = mw / n; return <Garland key={i} from={[x0 + i * s, eave - 2]} to={[x0 + (i + 1) * s, eave - 2]} sag={(small ? 26 : 40) * u} s={(small ? 17 : 25) * u} /> })}
      {(small ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1]).map((k) => <Flower key={k} x={x0 + mw * k} y={eave} s={(small ? 34 : 50) * u} kind="rose" />)}

      {/* steps with lamps */}
      {steps.map(([a, t, c], i) => <g key={i}><rect x="0" y={base + h * a} width={w} height={h * t + 2} fill={c} /><rect x="0" y={base + h * a} width={w} height={4 * u} fill="#f2b63c" /></g>)}
      {Array.from({ length: Math.ceil(w / (46 * u)) }, (_, i) => <path key={i} transform={`translate(${(i + 0.5) * 46 * u} ${base + h * 0.047}) scale(${u})`} d={scallop(7, 6)} fill={i % 2 ? '#f58a1f' : '#f2b63c'} />)}
      {!small && <><Pots x={i0 + 62 * u} y={base + 6} s={0.86 * u} /><Pots x={i1 - 62 * u} y={base + 6} s={0.86 * u} /></>}
      {[1, -1].map((s) => <g key={s} transform={s < 0 ? `translate(${w} 0) scale(-1 1)` : undefined}>{[[-0.5, 54, 'orange'], [0.15, 62, 'yellow'], [0.8, 54, 'rose'], [1.3, 40, 'orange'], [0.45, 44, 'white']].map(([k, z, kind], i) => <Flower key={i} x={x0 + pw * k} y={base + (i === 4 ? -24 : 0) * u} s={z * u * (small ? 0.7 : 1)} kind={kind} />)}</g>)}
      <g className="lamps">{Array.from({ length: small ? 6 : 12 }, (_, i) => { const n = small ? 6 : 12; return <g key={i}><circle cx={((i + 0.5) * w) / n} cy={h * 0.958} r={34 * u} fill="url(#lamp)" /><Diya x={((i + 0.5) * w) / n} y={h * 0.972} s={(small ? 34 : 42) * u} /></g> })}</g>
    </svg>
  )
})
