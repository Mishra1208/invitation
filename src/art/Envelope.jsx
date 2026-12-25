import { scallop } from '../lib/geometry'
import { Flower, Leaf } from './Flora'
import { Ganesh } from './Garden'

// The wedding card: four lace-edged flaps, gold foil, embossed flowers, wax seal.
// Every flap is drawn in the card's own px (w × h) and turned into a picture.

export const PAD = 26
const f = (n) => Math.round(n * 10) / 10

// Lace edge from a to b, bowed a little, with bumps on the outside.
const lace = (a, b, n, bow) => {
  const mx = (a[0] + b[0]) / 2 + bow[0], my = (a[1] + b[1]) / 2 + bow[1]
  const at = (t) => [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * mx + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * my + t * t * b[1]]
  let d = '', p = at(0)
  for (let i = 1; i <= n; i++) {
    const q = at(i / n), r = Math.hypot(q[0] - p[0], q[1] - p[1]) * 0.56
    d += `A${f(r)} ${f(r)} 0 0 1 ${f(q[0])} ${f(q[1])}`; p = q
  }
  return d
}

// Shape and box of each flap. Tips overlap under the seal.
export function flaps(w, h) {
  const m = Math.min(w, h), step = m * (w < h ? 0.088 : 0.062)
  const side = (dir) => {
    const x = (v) => (dir > 0 ? v : w - v), tip = [x(w * 0.545), h / 2], bow = m * 0.035
    const n = Math.round(Math.hypot(tip[0] - x(0), h / 2) / step)
    const top = [x(0), -2], bot = [x(0), h + 2]
    return dir > 0
      ? `M${top}${lace(top, tip, n, [bow, -bow])}${lace(tip, bot, n, [bow, bow])}Z`
      : `M${bot}${lace(bot, tip, n, [-bow, bow])}${lace(tip, top, n, [-bow, -bow])}Z`
  }
  const lid = (dir) => {
    const y = (v) => (dir > 0 ? v : h - v), tip = [w / 2, y(h * 0.6)], n = Math.round(Math.hypot(w / 2, h * 0.6) / step)
    return dir > 0
      ? `M${w + 2} 0${lace([w + 2, 0], tip, n, [0, 0])}${lace(tip, [-2, 0], n, [0, 0])}Z`
      : `M-2 ${h}${lace([-2, h], tip, n, [0, 0])}${lace(tip, [w + 2, h], n, [0, 0])}Z`
  }
  const sw = w * 0.545 + PAD * 1.6, lh = h * 0.6 + PAD * 1.6
  return {
    top: { d: lid(1), box: [0, 0, w, lh], origin: '50% 0%', axis: 'X', sign: 1 },
    bottom: { d: lid(-1), box: [0, h - lh, w, lh], origin: '50% 100%', axis: 'X', sign: -1 },
    right: { d: side(-1), box: [w - sw, 0, sw, h], origin: '100% 50%', axis: 'Y', sign: 1 },
    left: { d: side(1), box: [0, 0, sw, h], origin: '0% 50%', axis: 'Y', sign: -1 },
  }
}

const Defs = () => (
  <defs>
    <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b57a1c" /><stop offset=".22" stopColor="#f2c65a" /><stop offset=".4" stopColor="#fff0bd" /><stop offset=".56" stopColor="#dda032" /><stop offset=".78" stopColor="#f9dc8c" /><stop offset="1" stopColor="#a86a12" /></linearGradient>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
  </defs>
)

// Damask motif, about 80 wide and 96 tall, one colour.
const HALF = 'M3 -6C14 -12 22 -24 18 -37C31 -27 31 -8 16 0C10 3 5 0 3 -6ZM4 3C18 5 32 -2 36 -15C43 2 31 18 15 16C8 15 4 10 4 3ZM3 19C12 21 22 19 27 11C29 25 16 33 4 29ZM21 -41a3 3 0 1 0 .1 0ZM39 -21a2.500 2.500 0 1 0 .1 0Z'
const Buti = ({ x, y, s = 1, fill, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={fill}>
    <path d="M0 -46C10 -33 12 -19 0 -7C-12 -19 -10 -33 0 -46ZM0 -56a3 3 0 1 0 .1 0ZM0 21C6 31 4 39 0 46C-4 39 -6 31 0 21Z" />
    <path d={HALF} /><path d={HALF} transform="scale(-1 1)" />
  </g>
)

// Paisley for the gold bands.
const Kairi = ({ x, y, s, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="none" stroke="url(#foil)" strokeLinecap="round">
    <path d="M0 14C-15 12 -14 -8 -2 -15C4 -19 12 -21 15 -29C22 -13 17 13 0 14Z" strokeWidth="3" /><path d="M0 6C-7 4 -5 -6 2 -9" strokeWidth="2.200" /><circle cx="4" cy="-1" r="1.800" fill="#f2c65a" stroke="none" />
  </g>
)

// Raised paper flower: shadow, body, lit edges.
const petal = 'M0 -9C15 -14 27 -26 22 -41C16 -50 7 -45 0 -50C-7 -45 -16 -50 -22 -41C-27 -26 -15 -14 0 -9Z'
const Bloom = ({ x, y, r, turn = 0, tone }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${r / 50})`}>
    <g transform={`rotate(${-turn}) translate(4 5) rotate(${turn})`} fill={tone.dark} opacity=".75">{Array.from({ length: 6 }, (_, i) => <path key={i} d={petal} transform={`rotate(${i * 60})`} />)}</g>
    {[[0, 1, tone.mid], [30, 0.72, tone.up], [0, 0.46, tone.mid]].map(([a, k, c]) => Array.from({ length: 6 }, (_, i) => (
      <g key={a + '' + k + i} transform={`rotate(${i * 60 + a}) scale(${k})`}><path d={petal} fill={c} stroke={tone.lit} strokeWidth={1.7 / k} /><path d="M0 -16V-36M-6 -17L-11 -34M6 -17L11 -34" stroke={tone.dark} strokeWidth={1.3 / k} opacity=".6" /></g>
    )))}
    {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d="M0 -4V-13" stroke="url(#foil)" strokeWidth="1.500" /><circle cy="-14.500" r="1.900" fill="#f2c65a" /></g>)}
    <circle r="5" fill="url(#foil)" />
  </g>
)

const Sprig = ({ x, y, s, r, tone }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[['#', 3, 4, tone.dark, 'none'], ['b', 0, 0, tone.mid, tone.lit]].map(([k, dx, dy, fill, line]) => (
      <g key={k} transform={`translate(${dx} ${dy})`} fill={fill} stroke={line} strokeWidth="1.500" strokeLinejoin="round">
        <path d="M0 0C4 -26 -4 -52 2 -84" fill="none" stroke={k === '#' ? tone.dark : tone.lit} strokeWidth="2.600" strokeLinecap="round" />
        {[[-10, 1], [-28, -1], [-46, 1], [-62, -1]].map(([b, d]) => <path key={b} transform={`translate(0 ${b}) scale(${d} 1)`} d="M0 0C4 -14 16 -22 30 -20C28 -8 16 2 0 0Z" />)}
        <path d="M2 -82C-10 -88 -12 -102 -4 -112C-2 -106 0 -106 2 -114C4 -106 6 -106 9 -112C16 -102 14 -88 2 -82Z" />
      </g>
    ))}
  </g>
)

const RED = { a: '#c41a35', b: '#a50f2c', dark: '#6f0820', mid: '#a9122f', up: '#b81a38', lit: '#d94a5d', buti: '#8e0c27' }
const DEEP = { a: '#9d0f2b', b: '#7d0a22', dark: '#4c0415', mid: '#8a0c26', up: '#99142e', lit: '#bd3a4c', buti: '#6b081d' }

const field = (w, h, k, fill) => {
  const out = [], gx = 92 * k, gy = 108 * k
  for (let j = -1; j * gy < h + gy; j++) for (let i = -1; i * gx < w + gx; i++) out.push(<Buti key={i + '_' + j} x={(i + (j % 2 ? 0.5 : 0)) * gx} y={j * gy} s={k * 0.92} fill={fill} />)
  return out
}

// Outside of one flap.
export function FlapFront({ name, w, h }) {
  const { d } = flaps(w, h)[name], u = Math.min(w, h) / (w < h ? 390 : 620), side = name === 'left' || name === 'right', flip = name === 'right'
  const T = side ? RED : DEEP, id = `c-${name}`, k = u * 0.72
  const into = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }[name], slope = side ? Math.hypot(h / 2, w * 0.545) / (h / 2) : Math.hypot(w / 2, h * 0.6) / (w / 2)
  const inset = (px) => `translate(${into[0] * px * slope * u} ${into[1] * px * slope * u})`
  // points along the upper lace edge, for the gold band
  const reach = w * 0.545, len = Math.hypot(reach, h / 2), deg = (Math.atan2(h / 2, reach) * 180) / Math.PI
  const n = Math.round(len / (31 * u))
  const band = side ? [0, 1].flatMap((low) => Array.from({ length: n - 2 }, (_, i) => {
    const t = (i + 2.2) / (n + 0.6), x = reach * t - 41 * slope * u, y = (h / 2) * t
    return { x: flip ? w - x : x, y: low ? h - y : y, r: (low ? 180 - deg : deg) * (flip ? -1 : 1) + (flip ? 180 : 0), on: x > 0 }
  })) : []
  const X = (v) => (flip ? w - v : v)
  return (
    <g>
      <Defs />
      <linearGradient id="face" x1="0" y1="0" x2={side ? 1 : 0} y2={side ? 0.35 : 1}><stop offset="0" stopColor={flip ? T.b : T.a} /><stop offset="1" stopColor={flip ? T.a : T.b} /></linearGradient>
      <clipPath id={id}><path d={d} /></clipPath>
      {side && <path d={d} fill="#2b0310" opacity=".6" filter="url(#soft)" transform={`translate(${flip ? -4 : 5} 6)`} />}
      <path d={d} fill="url(#face)" />
      <g clipPath={`url(#${id})`}>
        {field(w, h, k, T.buti)}
        {side && <>
          {/* flowers raised from the paper, climbing along the fold */}
          {[[0.3, 0.3, 13, 0], [0.33, 0.7, -13, 20]].map(([x, y, a, t]) => <g key={y}>
            <Sprig x={X(reach * y * 0.18)} y={h * (y < 0.5 ? y - 0.05 : y + 0.05)} s={u * 0.86} r={y < 0.5 ? (flip ? 8 : -8) : flip ? 172 : 188} tone={T} />
            <Bloom x={X(reach * 0.23)} y={h * y} r={Math.min(reach * 0.2, 50 * u)} turn={t + a} tone={T} />
          </g>)}
          <Sprig x={X(reach * 0.36)} y={h * 0.45} s={u * 0.72} r={flip ? -40 : 40} tone={T} /><Sprig x={X(reach * 0.36)} y={h * 0.55} s={u * 0.72} r={flip ? -140 : 140} tone={T} />
          <Bloom x={X(reach * 0.33)} y={h * 0.5} r={Math.min(reach * 0.29, 74 * u)} turn={8} tone={T} />
        </>}
        {/* gold: hem, pin holes, inner line */}
        <path d={d} fill="none" stroke={T.dark} strokeWidth={25 * u} opacity=".28" />
        <path d={d} fill="none" stroke="url(#foil)" strokeWidth={5 * u} />
        <path d={d} transform={inset(10)} fill="none" stroke="#f7d98a" strokeWidth={3.4 * u} strokeDasharray={`0.1 ${8.5 * u}`} strokeLinecap="round" />
        {side && <>
          <path d={d} transform={inset(20)} fill="none" stroke="url(#foil)" strokeWidth={1.8 * u} />
          {band.filter((b) => b.on).map((b, i) => <Kairi key={i} x={b.x} y={b.y} s={u * 0.5} r={b.r + (i % 2 ? 0 : 180)} />)}
          <path d={d} transform={inset(56)} fill="none" stroke="url(#foil)" strokeWidth={1.8 * u} />
        </>}
        {!side && Array.from({ length: Math.ceil(w / (52 * u)) + 1 }, (_, i) => <Buti key={i} x={w / 2 + (i - Math.ceil(w / (52 * u)) / 2) * 52 * u} y={name === 'top' ? 26 * u : h - 26 * u} r={name === 'top' ? 180 : 0} s={u * 0.46} fill="url(#foil)" />)}
      </g>
    </g>
  )
}

// Lining, seen once a flap is folded back.
export function FlapBack({ name, w, h }) {
  const { d } = flaps(w, h)[name], u = Math.min(w, h) / (w < h ? 390 : 620), id = `b-${name}`
  return (
    <g>
      <Defs />
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill="#f4c768" />
      <g clipPath={`url(#${id})`}>{field(w, h, u * 0.72, '#e6ae45')}<path d={d} fill="none" stroke="url(#foil)" strokeWidth={9 * u} /></g>
    </g>
  )
}

// Gold wax seal with Lord Ganesha pressed into it.
export const Seal = (p) => (
  <svg viewBox="-80 -80 160 160" role="img" aria-label="Lord Ganesha" {...p}>
    <defs>
      <radialGradient id="wax" cx=".36" cy=".28" r=".85"><stop offset="0" stopColor="#fff0bd" /><stop offset=".3" stopColor="#f2c65a" /><stop offset=".72" stopColor="#cf9128" /><stop offset="1" stopColor="#94590c" /></radialGradient>
      <linearGradient id="dip" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a56a13" /><stop offset=".45" stopColor="#dca638" /><stop offset="1" stopColor="#f9dc8c" /></linearGradient>
    </defs>
    <path d="M3 -72C22 -75 34 -62 48 -54C64 -46 74 -34 70 -16C67 -3 76 8 70 24C64 42 50 46 42 58C32 73 14 68 0 72C-16 76 -32 72 -42 60C-52 48 -66 46 -71 28C-76 12 -66 2 -69 -14C-73 -34 -60 -46 -46 -54C-32 -62 -16 -70 3 -72Z" fill="url(#wax)" />
    <path d="M-60 -26C-54 -44 -36 -56 -14 -62" stroke="#fffbe6" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".8" /><path d="M62 24C56 42 40 56 18 62" stroke="#7a4708" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".35" />
    <circle r="54" fill="url(#dip)" /><circle r="49.500" fill="#dba63a" /><circle r="45.500" fill="none" stroke="#a86a12" strokeWidth="2.400" strokeDasharray="0.1 5.720" strokeLinecap="round" />
    <g transform="translate(1.300 3.500) scale(1.04)"><Ganesh c="#fff0bd" tilak="#fff0bd" /></g><g transform="translate(0 2) scale(1.04)"><Ganesh c="#83490a" tilak="#83490a" /></g>
  </svg>
)

// Cream cloth and flowers the card is lying on.
export function Bed({ w, h, card }) {
  const small = w < h, u = Math.min(h / 810, w / (small ? 400 : 1100)), [x0, y0, cw, ch] = card
  const set = [[0, 0, 96, 'orange'], [82, -8, 70, 'rose'], [6, 84, 74, 'yellow'], [66, 58, 56, 'white'], [142, 8, 52, 'yellow'], [10, 152, 54, 'rose'], [118, 54, 36, 'orange'], [52, 118, 36, 'yellow'], [192, 4, 36, 'white'], [8, 204, 38, 'orange']]
  return (
    <g>
      <defs>
        <radialGradient id="cloth" cx=".5" cy=".45" r=".8"><stop offset="0" stopColor="#fff6e4" /><stop offset=".6" stopColor="#fbe3bd" /><stop offset="1" stopColor="#efc488" /></radialGradient>
        <filter id="drop" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={18 * u} /></filter>
      </defs>
      <rect width={w} height={h} fill="url(#cloth)" />
      {field(w, h, u * (small ? 0.8 : 1.05), '#f3d09a').map((b) => <g key={b.key} opacity=".55">{b}</g>)}
      {[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => (
        <g key={a + '' + b} transform={`translate(${a > 0 ? 0 : w} ${b > 0 ? 0 : h}) scale(${a * u * (small ? 0.72 : 1.05)} ${b * u * (small ? 0.72 : 1.05)})`}>
          {[[120, 20, -72], [190, 6, -84], [70, 90, -42], [20, 170, -12], [6, 210, 4], [130, 50, -58]].map(([x, y, r], i) => <Leaf key={i} x={x} y={y} l={92} r={r} />)}
          {set.map(([x, y, s, k], i) => <Flower key={i} x={x} y={y} s={s} kind={k} />)}
        </g>
      ))}
      <rect x={x0 + 4 * u} y={y0 + 14 * u} width={cw - 8 * u} height={ch} fill="#5a1a10" opacity=".55" filter="url(#drop)" />
      {/* loose petals */}
      {[[0.5, 0.045, 20], [0.3, 0.03, 80], [0.72, 0.05, -30], [0.62, 0.955, 60], [0.34, 0.96, 10]].map(([x, y, r], i) => <path key={i} d={scallop(7 * u, 5)} transform={`translate(${x * w} ${y * h}) rotate(${r}) scale(1.500 .8)`} fill={['#f76707', '#d6246a', '#fab005'][i % 3]} />)}
    </g>
  )
}
