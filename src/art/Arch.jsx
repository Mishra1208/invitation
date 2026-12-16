import { memo } from 'react'
import { mehrab, scallop } from '../lib/geometry'
import { Garland, Strand } from './Flora'

// Soft pink daisy with layered petals.
const ring = (n, r, w, c, o = 0) => Array.from({ length: n }, (_, i) => <path key={c + i} transform={`rotate(${(360 / n) * i + o})`} d={`M0 0C${-w} ${-r * 0.4} ${-w} ${-r * 0.86} ${-w * 0.2} ${-r}Q0 ${-r * 0.92} ${w * 0.2} ${-r}C${w} ${-r * 0.86} ${w} ${-r * 0.4} 0 0Z`} fill={c} />)
export const Daisy = ({ x = 0, y = 0, s = 100, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s / 100})`}>
    {ring(13, 50, 12, '#c9608c')}{ring(13, 46, 10, '#e391b3', 7)}{ring(10, 33, 9, '#f3bad0', 12)}{ring(8, 21, 6, '#fbdbe6')}
    <path d={scallop(9.500, 9)} fill="#c4780f" /><path d={scallop(6, 7)} fill="#f2b63c" />
  </g>
)
// Eucalyptus sprig with little buds.
export const Sprig = ({ x = 0, y = 0, r = 0, s = 1, bud }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0C5 -40 -4 -80 4 -128" stroke="#55785f" strokeWidth="3.500" fill="none" strokeLinecap="round" />
    {[[-24, 1], [-46, -1], [-68, 1], [-90, -1], [-108, 1]].map(([b, d], i) => <path key={b} transform={`translate(1 ${b}) rotate(${d * 58})`} d="M0 0C11 -10 11 -28 0 -38C-11 -28 -11 -10 0 0Z" fill={i % 2 ? '#8fb3a0' : '#6d9680'} />)}
    {bud ? <g transform="translate(4 -130)"><path d="M0 6C-13 -2 -12 -18 -8 -24L0 -16L8 -24C12 -18 13 -2 0 6Z" fill="#f08fb4" /><path d="M0 6C13 -2 12 -18 8 -24L0 -16Z" fill="#d96a96" /></g> : <path transform="translate(4 -124)" d="M0 0C10 -10 10 -26 0 -34C-10 -26 -10 -10 0 0Z" fill="#8fb3a0" />}
  </g>
)

export const Banana = ({ x, y, r, s }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0C-70 -70 -84 -220 -14 -330C70 -250 78 -90 0 0Z" fill="#3f8f3a" /><path d="M0 0C-12 -120 -18 -230 -14 -330C70 -250 78 -90 0 0Z" fill="#2c6f31" />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-4 - i * 1.6} ${-50 - i * 44}Q${-34} ${-80 - i * 42} ${-52 + i * 4} ${-104 - i * 34}M${-4 - i * 1.6} ${-50 - i * 44}Q${26} ${-76 - i * 42} ${48 - i * 5} ${-92 - i * 36}`} stroke="#8fc763" strokeWidth="2.500" fill="none" opacity=".7" />)}
    <path d="M0 24C-4 -100 -16 -220 -14 -326" stroke="#c9e08a" strokeWidth="5" fill="none" strokeLinecap="round" />
  </g>
)

// Parasol with tassels, standing in the garden.
const Parasol = ({ x, y, s, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -190V230" stroke="#8f5a0c" strokeWidth="6" /><path d="M0 -206V-190" stroke="#e9b13a" strokeWidth="8" strokeLinecap="round" />
    {[-104, -70, -36, 0, 36, 70, 104].map((a, i) => <g key={a}><path d={`M${a} -88V-66`} stroke="#c4780f" strokeWidth="2" /><path d={`M${a - 5} -66H${a + 5}L${a + 7} -46H${a - 7}Z`} fill={['#0c6a70', '#d3145a', '#f58a1f'][i % 3]} /></g>)}
    {['#d3145a', '#f5a21f', '#d3145a', '#f5a21f', '#d3145a'].map((c, i) => { const a = -110 + i * 44, b = a + 44; return <path key={i} d={`M0 -192C${a * 0.6} -186 ${a} -140 ${a} -86Q${a + 22} -100 ${b} -86C${b} -140 ${b * 0.6} -186 0 -192Z`} fill={c} /> })}
    <path d="M0 -192C66 -186 110 -140 110 -86Q88 -100 66 -86C66 -140 40 -186 0 -192Z" fill="#6d0a34" opacity=".22" />
    <path d="M-110 -86Q-88 -100 -66 -86Q-44 -100 -22 -86Q0 -100 22 -86Q44 -100 66 -86Q88 -100 110 -86" stroke="#ffd43b" strokeWidth="8" strokeDasharray="0.1 9" strokeLinecap="round" fill="none" />
  </g>
)

const PEACH = { a: '#f7c3ad', b: '#eba78f', c: '#f9d2c0', d: '#d98570', e: '#f3b29c', f: '#fbe0d3', g: '#c9705f' }
export const Pillar = ({ x, y, w, h, t = PEACH }) => {
  const k = w / 100, H = h / k
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x="14" y="60" width="72" height={H} fill={t.a} /><rect x="62" y="60" width="24" height={H} fill={t.b} />
      {[27, 40, 53, 66].map((a) => <path key={a} d={`M${a} 150V${H - 130}`} stroke={t.d} strokeWidth="2.500" strokeLinecap="round" />)}
      <path d="M2 18H98L86 92C70 122 30 122 14 92Z" fill={t.c} /><path d="M66 18H98L86 92C80 104 72 111 62 114C72 86 72 50 66 18Z" fill={t.b} />
      {[14, 32, 50, 68, 86].map((a, i) => <path key={a} d={`M${a} 112C${a - 13} 84 ${a - 10} 48 ${a} 30C${a + 10} 48 ${a + 13} 84 ${a} 112Z`} fill={i % 2 ? t.e : t.f} stroke={t.g} strokeWidth="1.800" />)}
      <rect x="-6" y="0" width="112" height="14" rx="4" fill={t.f} /><rect x="-2" y="14" width="104" height="10" rx="4" fill={t.d} /><rect x="10" y="112" width="80" height="12" rx="6" fill={t.d} />
      <g transform={`translate(0 ${H - 130})`}><rect x="10" y="0" width="80" height="12" rx="6" fill={t.d} /><path d="M18 12H82C104 44 104 76 90 100H10C-4 76 -4 44 18 12Z" fill={t.c} /><path d="M58 12H82C104 44 104 76 90 100H64C78 68 76 38 58 12Z" fill={t.b} />{[20, 40, 60, 80].map((a) => <path key={a} d={`M${a} 98C${a - 12} 76 ${a - 8} 48 ${a} 34C${a + 8} 48 ${a + 12} 76 ${a} 98Z`} fill={t.f} stroke={t.g} strokeWidth="1.800" />)}<rect x="-4" y="100" width="108" height="40" fill={t.e} /><rect x="-4" y="100" width="108" height="7" fill={t.d} /></g>
    </g>
  )
}

// Peach arch, pillars, toran and flowers, sized to the section it sits in.
export const DateFrame = memo(function DateFrame({ w, h }) {
  if (!w) return null
  const wide = w >= 1240, u = wide ? Math.min(w / 1440, 1.25) : 0.62
  const pw = wide ? 104 * u : 0, x0 = wide ? pw * 0.8 : 9, cap = wide ? h * 0.42 : 330
  const arch = mehrab({ x0, x1: w - x0, top: wide ? 74 * u : 44, spring: cap, bottom: h + 10, lobes: wide ? 7 : 6 })
  const n = wide ? 6 : 3, step = w / n
  return (
    <svg width={w} height={h} className="absolute inset-0" aria-hidden="true">
      <defs>
        <pattern id="peach" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="46" height="46" fill="#fbcdb4" /><path d="M23 4C29 13 33 17 42 23C33 29 29 33 23 42C17 33 13 29 4 23C13 17 17 13 23 4Z" fill="none" stroke="#fde3d4" strokeWidth="2.500" /><circle cx="23" cy="23" r="4" fill="#fde3d4" /><path d="M0 -6C4 -2 4 2 0 6M46 40C42 44 42 48 46 52" fill="none" stroke="#fde3d4" strokeWidth="2" /></pattern>
        <radialGradient id="ivory" cx=".5" cy=".4" r=".8"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#fdeee4" /></radialGradient>
      </defs>
      <rect width={w} height={h} fill="url(#ivory)" />
      <g className="strands">{(wide ? [[0.135, 0.3, 24], [0.17, 0.2, 20], [0.83, 0.2, 20], [0.865, 0.3, 24]] : [[0.11, 0, 15], [0.89, 0, 15]]).map(([x, l, s], i) => <Strand key={x} x={w * x} y={20} len={l ? h * l + 60 * u : 250} s={s * (wide ? u : 1)} kinds={i % 2 ? ['yellow', 'rose', 'white'] : ['orange', 'yellow', 'rose']} delay={i * 1.1} />)}</g>
      <path fillRule="evenodd" d={`M0 0H${w}V${h}H0Z${arch}Z`} fill="url(#peach)" />
      <path d={arch} fill="none" stroke="#f3a58c" strokeWidth={wide ? 20 * u : 9} /><path d={arch} fill="none" stroke="#b5483c" strokeWidth={wide ? 3 : 2} />
      {wide && [0, 1].map((i) => <g key={i} transform={i ? `translate(${w} 0) scale(-1 1)` : undefined}><Pillar x={0} y={cap} w={pw} h={h - cap} /></g>)}

      {Array.from({ length: n }, (_, i) => <Garland key={i} from={[i * step, -6]} to={[(i + 1) * step, -6]} sag={wide ? 46 * u : 24} s={wide ? 28 * u : 19} leaves />)}

      {/* garden at the foot */}
      {[0, 1].map((i) => (
        <g key={i} transform={i ? `translate(${w} 0) scale(-1 1)` : undefined}><g className="bed">
          <Banana x={wide ? 84 * u : 10} y={h + 14} r={wide ? 34 : 26} s={wide ? 0.92 * u : 0.5} /><Banana x={wide ? 26 * u : -14} y={h + 10} r={wide ? 8 : 0} s={wide ? 1.1 * u : 0.62} />
          {wide && i === 1 && <><Parasol x={212 * u} y={h - 30 * u} s={0.8 * u} r={-9} /><Parasol x={120 * u} y={h + 46 * u} s={0.74 * u} r={6} /></>}
          <g transform={`translate(0 ${h}) scale(${wide ? u : 0.62})`}>
            <Sprig x={150} y={0} r={26} s={1.1} bud /><Sprig x={96} y={-30} r={-6} s={1.15} /><Sprig x={210} y={6} r={48} s={1} /><Sprig x={40} y={-60} r={-4} s={1.1} bud />
            <Daisy x={28} y={-96} s={96} r={12} /><Daisy x={104} y={-46} s={128} /><Daisy x={24} y={-18} s={140} r={20} /><Daisy x={190} y={-16} s={98} r={8} /><Daisy x={252} y={2} s={66} />
          </g>
        </g></g>
      ))}
    </svg>
  )
})
