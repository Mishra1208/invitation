import { memo } from 'react'
import { dome, mehrab, scallop } from '../lib/geometry'
import { Flower, Leaf, Lotus } from './Flora'
import { Elephant } from './Scenes'

// Trimmed garden tree: leafy balls with a light side and a shadow side.
const Ball = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={scallop(r, Math.round(r / 3.4))} fill="#3f6b3c" />
    <path d={scallop(r * 0.82, Math.round(r / 4))} transform={`translate(${-r * 0.1} ${-r * 0.12})`} fill="#5b8a4c" />
    <path d={scallop(r * 0.46, Math.round(r / 5) + 3)} transform={`translate(${-r * 0.24} ${-r * 0.3})`} fill="#7fa863" />
    <g fill="#2f5531" opacity=".55">{[[0.3, 0.1], [0.5, 0.35], [0.1, 0.45], [-0.3, 0.5], [0.55, -0.1], [0.25, 0.62]].map(([a, b], i) => <path key={i} transform={`translate(${a * r} ${b * r}) rotate(${i * 50})`} d="M0 -5C4 -2 4 3 0 5C-4 3 -4 -2 0 -5Z" />)}</g>
  </g>
)

const Topiary = ({ balls, h }) => (
  <g>
    <path d={`M-5 0C-8 ${-h * 0.4} 7 ${-h * 0.6} -2 ${-h}H5C12 ${-h * 0.6} -2 ${-h * 0.4} 6 0Z`} fill="#7a4f30" />
    {balls.map(([x, y, r]) => <Ball key={x + '' + y} x={x} y={y} r={r} />)}
  </g>
)

const Palm = ({ s = 1, r = 0 }) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    {[-74, -44, -14, 16, 46, 76].map((a, i) => <g key={a} transform={`rotate(${a})`}><path d="M0 0C17 -34 15 -96 0 -140C-15 -96 -17 -34 0 0Z" fill={i % 2 ? '#5b8a4c' : '#79a565'} /><path d="M0 0C17 -34 15 -96 0 -140Z" fill="#3f6b3c" opacity=".5" /></g>)}
  </g>
)

// Temple bell on a marigold thread.
const Bell = ({ x, y, len, s, delay }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="bell"><g className="sway" style={{ animationDelay: `${-delay}s` }}>
      <path d={`M0 0V${len}`} stroke="#b87a12" strokeWidth="1.600" />
      {Array.from({ length: Math.max(1, Math.floor(len / (s * 0.42))) }, (_, i) => <path key={i} d={scallop(s * 0.12, 6)} transform={`translate(0 ${s * 0.2 + i * s * 0.42})`} fill={i % 3 === 2 ? '#d3145a' : '#f5a21f'} />)}
      <g transform={`translate(0 ${len}) scale(${s / 40})`}>
        <circle cy="3" r="5" fill="none" stroke="#a86a12" strokeWidth="3" />
        <circle cy="43" r="5" fill="#7a4708" />
        <path d="M0 6C13 7 12 24 19 38H-19C-12 24 -13 7 0 6Z" fill="#d9982b" /><path d="M0 6C13 7 12 24 19 38H7C7 24 7 12 0 6Z" fill="#a86a12" /><path d="M-8 14C-9 22 -11 28 -14 35" stroke="#ffe3a1" strokeWidth="2.500" fill="none" strokeLinecap="round" />
        <rect x="-22" y="36" width="44" height="6" rx="3" fill="#f2c65a" /><path d="M-13 28Q0 33 14 28" stroke="#8f5a0c" strokeWidth="2" fill="none" />
      </g>
    </g></g>
  </g>
)

// Embroidered umbrella hung upside down.
const Umbrella = ({ x, y, s, tones = ['#f08c00', '#d9480f', '#c3142f'] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className="sway" style={{ animationDuration: '7s' }}>
    <path d="M0 -140V10" stroke="#a86a12" strokeWidth="4" />
    <path d="M-100 -18C-84 44 -40 70 0 72C40 70 84 44 100 -18Z" fill={tones[0]} /><path d="M-36 -18C-34 34 -16 66 0 72C16 66 34 34 36 -18Z" fill={tones[1]} /><path d="M100 -18C84 44 40 70 0 72C44 54 62 24 66 -18Z" fill={tones[2]} />
    <path d="M-92 2C-50 22 50 22 92 2M-74 30C-40 46 40 46 74 30" stroke="#ffe3a1" strokeWidth="3" fill="none" strokeDasharray="1 7" strokeLinecap="round" />
    {[[-62, 6], [0, 14], [60, 6], [-28, 42], [28, 42]].map(([a, b]) => <g key={a}><path d={scallop(10, 8)} transform={`translate(${a} ${b})`} fill="#ffe3a1" /><circle cx={a} cy={b} r="4" fill="#0c6a70" /></g>)}
    <path d="M-100 -18q10 14 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0Z" fill="#f2c65a" />
    {[-92, -46, 46, 92].map((a) => <g key={a}><path d={`M${a} -14V34`} stroke="#a86a12" strokeWidth="2" /><circle cx={a} cy="40" r="8" fill="#f06595" /><circle cx={a - 2} cy="37" r="2.500" fill="#ffe3ee" /></g>)}
    <path d="M-5 72H5L9 92H-9Z" fill="#d3145a" />
  </g></g>
)

// Dancing peacock. Feathers carry .feather so they can fan open on scroll.
const Peacock = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1].map((ring) => Array.from({ length: 15 - ring * 2 }, (_, i) => {
      const n = 15 - ring * 2, a = -84 + (168 * i) / (n - 1), l = ring ? 96 : 132
      return (
        <g key={ring + '-' + i} className="feather" data-a={a} transform={`rotate(${a})`}>
          <path d={`M0 0C5 ${-l * 0.4} 14 ${-l * 0.7} 13 ${-l * 0.86}C11 ${-l} 4 ${-l * 1.04} 0 ${-l * 1.06}C-4 ${-l * 1.04} -11 ${-l} -13 ${-l * 0.86}C-14 ${-l * 0.7} -5 ${-l * 0.4} 0 0Z`} fill={ring ? '#1f8a5b' : i % 2 ? '#167a55' : '#2a9a68'} />
          <ellipse cy={-l * 0.86} rx="8.500" ry="11" fill="#f2c65a" /><ellipse cy={-l * 0.85} rx="6" ry="8" fill="#0fa3a3" /><ellipse cy={-l * 0.84} rx="3.500" ry="5" fill="#1b2f8a" />
        </g>
      )
    }))}
    <path d="M-7 8L-9 32M7 8L9 32M-15 33H-3M3 33H15" stroke="#b87a12" strokeWidth="3" strokeLinecap="round" />
    <path d="M0 -74C13 -74 13 -56 10 -44C25 -32 27 4 0 14C-27 4 -25 -32 -10 -44C-13 -56 -13 -74 0 -74Z" fill="#1d4fa8" /><path d="M0 -74C13 -74 13 -56 10 -44C25 -32 27 4 0 14C14 -6 10 -34 2 -46C6 -56 6 -68 0 -74Z" fill="#143a82" />
    <path d="M-10 -20q10 8 20 0M-12 -8q12 9 24 0" stroke="#4fb3e0" strokeWidth="2.500" fill="none" strokeLinecap="round" />
    <circle cx="-4" cy="-64" r="2.600" fill="#fff" /><circle cx="5" cy="-64" r="2.600" fill="#fff" /><circle cx="-4" cy="-64" r="1.400" fill="#111" /><circle cx="5" cy="-64" r="1.400" fill="#111" /><path d="M-3 -59H4L0.500 -52Z" fill="#f2b63c" />
    {[-22, 0, 22].map((a) => <g key={a} transform={`rotate(${a} 0 -74)`}><path d="M0 -74V-88" stroke="#143a82" strokeWidth="1.800" /><circle cy="-91" r="3.400" fill="#0fa3a3" /></g>)}
  </g>
)

// Marble pavilion.
const Pavilion = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -330V-300" stroke="#e0a93c" strokeWidth="4" /><circle cy="-316" r="5" fill="#e0a93c" />
    <path d={dome(0, -196, 62)} fill="#fff8ea" /><path d="M0 -304C31 -270 78 -242 51 -196H20C46 -240 22 -270 0 -304Z" fill="#e6cfa8" />
    <path d="M-22 -198C-34 -240 -14 -270 0 -304M22 -198C34 -240 14 -270 0 -304" stroke="#dcc190" strokeWidth="2" fill="none" />
    <path d="M-82 -186Q0 -206 82 -186L76 -174H-76Z" fill="#f3e2c2" /><rect x="-66" y="-176" width="132" height="22" fill="#fff8ea" />{[-48, -24, 0, 24, 48].map((a) => <path key={a} d={scallop(6, 6)} transform={`translate(${a} -165)`} fill="#e9b8a6" />)}
    <path fillRule="evenodd" d="M-66 -154H66V-10H-66ZM-50 -10V-96C-50 -110 -38 -112 -34 -122C-26 -122 -22 -132 0 -138C22 -132 26 -122 34 -122C38 -112 50 -110 50 -96V-10Z" fill="#fff8ea" /><path d="M50 -154H66V-10H56V-96Z" fill="#e6cfa8" />
    <rect x="-78" y="-12" width="156" height="12" fill="#fff8ea" /><rect x="-78" y="-3" width="156" height="5" fill="#dcc190" />
  </g>
)

export const Ganesh = ({ c = '#9c0f2b', tilak = '#e8590c' }) => (
  <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.200">
    <path d="M-9 -23Q0 -28 9 -23M-7 -28.500Q0 -33 7 -28.500M-4 -34Q0 -37 4 -34" /><circle cy="-39" r="1.600" fill={c} strokeWidth="1" />
    <path d="M-10 -18C-30 -25 -36 -4 -23 3C-17 6 -13 1 -14 -4" /><path d="M10 -18C30 -25 36 -4 23 3C17 6 13 1 14 -4" />
    <path d="M-10 -18C-13 -8 -9 0 -6 5C-3 13 -5 22 4 24C12 25 14 17 8 15" strokeWidth="4" /><path d="M10 -18C13 -8 10 0 7 6" />
    <path d="M-5 -10Q-7 -12 -9 -10M5 -10Q7 -12 9 -10" strokeWidth="2.200" /><path d="M0 -19V-13" stroke={tilak} strokeWidth="3.600" />
    <path d="M-13 8C-26 12 -28 26 -17 31C-6 36 12 36 19 30C28 24 25 12 13 8" /><path d="M-30 33C-16 42 16 42 30 33" />
  </g>
)

// Emblem of Lord Ganesha inside a leafy ring.
export const GaneshSeal = ({ className }) => (
  <svg viewBox="-70 -70 140 140" className={className} role="img" aria-label="Lord Ganesha">
    <g fill="#a8660a">{Array.from({ length: 20 }, (_, i) => <path key={i} transform={`rotate(${i * 18}) translate(0 -52)`} d={i % 2 ? 'M0 2C7 -2 6 -10 0 -16C-6 -10 -7 -2 0 2Z' : 'M0 2C5 0 5 -6 0 -9C-5 -6 -5 0 0 2Z'} />)}</g>
    <circle r="49" fill="none" stroke="#a8660a" strokeWidth="3" /><circle r="44" fill="none" stroke="#a8660a" strokeWidth="1" />
    <Ganesh />
  </svg>
)

// Palace garden behind the doors, composed for the exact screen it is on.
export const Garden = memo(function Garden({ w, h }) {
  if (!w) return null
  const small = w < 700
  const aw = small ? w * 0.9 : Math.min(w * 0.8, h * 1.42), x0 = (w - aw) / 2, x1 = w - x0, cx = w / 2
  const top = h * (h < 480 ? 0.05 : small ? 0.085 : 0.1), spring = top + Math.min(aw * 0.34, h * (h < 480 ? 0.1 : 0.3))
  const arch = mehrab({ x0, x1, top, spring, bottom: h + 10, lobes: small ? 4 : 6 })
  const u = Math.min(h / 860, w / (small ? 420 : 1150)), rail = h * 0.83, lawn = h * 0.875
  // where a thread meets the arch, close enough to look tied on
  const archY = (t) => top + (spring - top) * Math.pow(Math.abs(t - 0.5) * 2, 2.1)
  const bells = h < 480 ? [] : w > h ? [[0.07, 56], [0.16, 34], [0.3, 26], [0.7, 26], [0.84, 34], [0.93, 56]] : small ? [[0.13, 22], [0.29, 34], [0.71, 34], [0.87, 22]] : [[0.1, 60], [0.2, 96], [0.3, 70], [0.7, 70], [0.8, 96], [0.9, 60]]
  const eh = (small ? 108 : 205) * u, ex = small ? -0.02 * w : x0 + aw * (w < 1000 && h > w ? 0.02 : 0.13)
  const post = 22 * u
  return (
    <svg width={w} height={h} className="absolute inset-0" aria-hidden="true">
      <defs>
        <radialGradient id="paper" cx=".5" cy=".36" r=".75"><stop offset="0" stopColor="#fffaf0" /><stop offset=".7" stopColor="#fdeed3" /><stop offset="1" stopColor="#f6dcb0" /></radialGradient>
        <pattern id="jaal" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M32 18C38 24 38 30 32 36C26 30 26 24 32 18ZM0 50C6 56 6 62 0 68C-6 62 -6 56 0 50ZM64 50C70 56 70 62 64 68C58 62 58 56 64 50Z" fill="#e9c88f" opacity=".28" /></pattern>
        <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcc77c" /><stop offset="1" stopColor="#8fa957" /></linearGradient>
      </defs>
      <rect width={w} height={h} fill="url(#paper)" /><rect width={w} height={h} fill="url(#jaal)" />

      {/* far garden, seen through the arch */}
      {!small && <>
        <g transform={`translate(${x0 + aw * 0.065} ${rail}) scale(${u})`}><Topiary h={300} balls={[[0, -300, 46], [-40, -215, 36], [42, -190, 38], [0, -120, 34]]} /></g>
        <g transform={`translate(${x1 - aw * 0.045} ${rail}) scale(${u})`}><Topiary h={320} balls={[[0, -330, 50], [40, -240, 40], [-42, -215, 36], [4, -140, 38]]} /></g>
        <g transform={`translate(${x1 - aw * 0.13} ${rail + 8}) scale(${u})`}><Palm s={1.15} r={-6} /></g>
        <Pavilion x={x0 + aw * 0.175} y={rail + 12 * u} s={u * 0.98} />
      </>}
      {small && <><g transform={`translate(${w * 0.1} ${rail}) scale(${u * 0.8})`}><Topiary h={150} balls={[[-6, -158, 36], [16, -100, 28]]} /></g><g transform={`translate(${w * 0.9} ${rail}) scale(${u * 0.8})`}><Topiary h={150} balls={[[6, -158, 36], [-16, -100, 28]]} /></g></>}

      {/* marble railing */}
      <rect y={rail - 34 * u} width={w} height={8 * u} fill="#fff8ea" /><rect y={rail - 27 * u} width={w} height={2.5 * u} fill="#dcc190" />
      <path d={Array.from({ length: Math.ceil(w / post) }, (_, i) => `M${i * post + post * 0.3} ${rail - 25 * u}q${7 * u} ${10 * u} 0 ${20 * u}q${-4 * u} ${5 * u} 0 ${8 * u}h${6 * u}q${4 * u} ${-3 * u} 0 ${-8 * u}q${-7 * u} ${-10 * u} 0 ${-20 * u}z`).join('')} fill="#f3e2c2" />
      <rect y={rail + 3 * u} width={w} height={h} fill="#fff8ea" /><rect y={rail + 12 * u} width={w} height={3 * u} fill="#dcc190" />
      <path d={`M0 ${lawn}Q${w * 0.25} ${lawn - 12 * u} ${w / 2} ${lawn}T${w} ${lawn}V${h}H0Z`} fill="url(#lawn)" />

      <Peacock x={cx} y={rail - (small ? 2 : 0) * u} s={u * (small ? 0.64 : 1.12)} />

      {/* threads start behind the arch, so they always look tied on */}
      {bells.map(([t, len], i) => <Bell key={t} x={x0 + aw * t} y={archY(t) - 60 * u} len={(len + 60) * u} s={(small ? 30 : 42) * u} delay={i * 0.8} />)}

      {/* carved ivory arch */}
      <path fillRule="evenodd" d={`M0 0H${w}V${h}H0Z${arch}Z`} fill="#c99a5a" opacity=".35" transform="translate(0 5)" />
      <path fillRule="evenodd" d={`M0 0H${w}V${h}H0Z${arch}Z`} fill="#fff6e2" />
      <path d={arch} fill="none" stroke="#d9a95a" strokeWidth={small ? 2.5 : 4} />
      <g fill="none" stroke="#e6c48c" strokeWidth={2.4 * u} strokeLinecap="round">
        {[1, -1].map((d) => <g key={d} transform={`translate(${d > 0 ? x0 : x1} ${top + 12 * u}) scale(${d * u * (small ? 0.62 : 1.15)} ${u * (small ? 0.62 : 1.15)})`}>
          <path d="M6 84C10 30 50 4 112 6M30 46C20 30 34 14 48 24C56 32 46 42 40 34M70 18C72 34 92 36 96 22M12 74C28 76 34 92 22 100" /><path d="M58 40C70 36 80 46 76 58C64 58 56 50 58 40ZM20 18C30 12 40 14 44 6" fill="#f3d8a8" />
        </g>)}
      </g>
      <rect width={w} height={h * 0.034} fill="#f3d8a8" /><rect y={h * 0.034} width={w} height={h * 0.006} fill="#d9a95a" />
      {Array.from({ length: Math.ceil(w / (30 * u)) }, (_, i) => <path key={i} d={scallop(7.5 * u, 6)} transform={`translate(${(i + 0.5) * 30 * u} ${h * 0.017})`} fill={i % 2 ? '#e58f8f' : '#fff6e2'} />)}
      {[0, 1].map((i) => <rect key={i} x={i ? x1 + x0 * 0.34 : x0 * 0.62} y={h * 0.04} width={x0 * 0.04 + 1} height={h} fill="#ecd3a4" />)}

      {!small && x0 > 90 && [[x0 * 0.46, 0], [w - x0 * 0.46, 1]].map(([x, i]) => <g key={i}>
        <Umbrella x={i ? w - x0 * 0.38 : x0 * 0.38} y={h * 0.17} s={Math.min(x0 / 300, 0.8)} tones={i ? ['#f5a21f', '#d6246a', '#a50f3c'] : undefined} />
        <g transform={`translate(${x} ${h}) scale(${Math.min(x0 / 190, 1)})`}><Topiary h={300} balls={[[0, -320, 52], [-34, -232, 42], [36, -212, 42], [0, -130, 46], [-40, -40, 56], [42, -34, 58]]} /></g>
      </g>)}

      {/* climbing roses at the shoulders */}
      {[1, -1].map((d) => <g key={d} transform={`translate(${d > 0 ? x0 * (small ? 0.5 : 0.95) : w - x0 * (small ? 0.5 : 0.95)} ${h * (small ? 0.075 : 0.1)}) scale(${d * u * (small ? 0.72 : 1)} ${u * (small ? 0.72 : 1)})`}>
        {[[8, 10, -60], [44, 12, -80], [10, 62, 30], [0, 120, -20], [12, 168, 24]].map(([x, y, r], i) => <Leaf key={i} x={x} y={y} l={48} r={r} />)}
        {[[0, 0, 54], [40, -4, 40], [4, 52, 46], [-4, 100, 40], [6, 144, 34], [0, 182, 24]].map(([x, y, s], i) => <Flower key={i} x={x} y={y} s={s} kind={i % 3 === 1 ? 'white' : 'rose'} />)}
      </g>)}

      {/* elephants salute from both sides */}
      {[1, -1].map((d) => <g key={d} transform={d < 0 ? `translate(${w} 0) scale(-1 1)` : undefined}><g className={d > 0 ? 'ele-l' : 'ele-r'}>
        <ellipse cx={ex + eh * 0.52} cy={h * 0.925} rx={eh * 0.5} ry={7 * u} fill="#5d7434" opacity=".5" />
        <Elephant x={ex} y={h * 0.925 - eh} width={eh * 1.4} height={eh} viewBox="0 0 430 305" rider={false} raised skin="#6d86a0" dark="#4b627c" cloth={d > 0 ? '#c3142f' : '#d3145a'} />
      </g></g>)}

      {/* lotus pond along the front */}
      <path d={`M0 ${h * 0.965}Q${w * 0.5} ${h * 0.945} ${w} ${h * 0.965}V${h}H0Z`} fill="#6fae9c" />
      {(small ? [[0.07, 0.36], [0.3, 0.3], [0.52, 0.42], [0.75, 0.3], [0.95, 0.36]] : [[0.03, 0.62], [0.14, 0.42], [0.27, 0.5], [0.4, 0.36], [0.5, 0.56], [0.61, 0.36], [0.73, 0.5], [0.86, 0.42], [0.97, 0.62]]).map(([k, s], i) => (
        <g key={k} transform={`translate(${w * k} ${h * 0.992})`}><ellipse cx={14 * u} cy={5} rx={s * 210 * u} ry={s * 40 * u} fill={i % 2 ? '#2f7a55' : '#1f6a4c'} /><Lotus x={0} y={0} s={s * u * (small ? 1 : 0.95)} tones={i % 2 ? ['#d6246a', '#f06595', '#ffa3c4', '#ffe3ee'] : undefined} /></g>
      ))}
    </svg>
  )
})
