import { memo } from 'react'
import { dome } from '../lib/geometry'
import { Lotus, Diya } from './Flora'

const PAL = {
  dusk: { far: '#f2705f', mid: '#cf2f63', front: '#8f1249', shade: '#6f0b3b', win: '#ffd076', trim: '#f59a3c', water: '#b81f5c', ripple: '#f58a5a', deep: '#7c0f45' },
  night: { far: '#4a1238', mid: '#6b1745', front: '#8c1d4b', shade: '#64123a', win: '#ffcf5c', trim: '#f2b63c', water: '#1f0519', ripple: '#c9762d', deep: '#17030f' },
}

const Finial = ({ x, y, h, c }) => (
  <g fill={c}>
    <rect x={x - 1.5} y={y - h} width="3" height={h} />
    <circle cx={x} cy={y - h * 0.3} r={h * 0.15} />
    <circle cx={x} cy={y - h * 0.62} r={h * 0.1} />
  </g>
)

const Dome = ({ x, y, r, c }) => (
  <g>
    <Finial x={x} y={y - r * 1.68} h={r * 0.6} c={c.trim} />
    <path d={dome(x, y, r)} fill={c.front} />
    <path d={`M${x} ${y - r * 1.75}C${x + r * 0.5} ${y - r * 1.2} ${x + r * 1.25} ${y - r * 0.75} ${x + r * 0.82} ${y}H${x + r * 0.2}C${x + r * 0.7} ${y - r * 0.7} ${x + r * 0.3} ${y - r * 1.2} ${x} ${y - r * 1.75}Z`} fill={c.shade} />
    <rect x={x - r * 0.95} y={y - 2} width={r * 1.9} height={r * 0.14 + 3} fill={c.trim} />
  </g>
)

const Chhatri = ({ x, y, w, c }) => {
  const h = w * 0.62
  return (
    <g>
      {[-0.42, -0.14, 0.14, 0.42].map((k) => <rect key={k} x={x + k * w - w * 0.035} y={y - h} width={w * 0.07} height={h} fill={k > 0 ? c.shade : c.front} />)}
      <path d={`M${x - w * 0.66} ${y - h + w * 0.06}Q${x} ${y - h - w * 0.2} ${x + w * 0.66} ${y - h + w * 0.06}Z`} fill={c.trim} />
      <Dome x={x} y={y - h - w * 0.05} r={w * 0.4} c={c} />
      <rect x={x - w * 0.55} y={y - w * 0.08} width={w * 1.1} height={w * 0.08} fill={c.trim} />
    </g>
  )
}

const win = (x, y, w, h) => `M${x} ${y + h}V${y + w * 0.7}Q${x} ${y + w * 0.2} ${x + w / 2} ${y}Q${x + w} ${y + w * 0.2} ${x + w} ${y + w * 0.7}V${y + h}Z`

const Block = ({ x, y, w, base, rows, cols, c }) => {
  const ch = (base - y - 14) / rows, cw = w / cols
  let d = ''
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) d += win(x + i * cw + cw * 0.27, y + 14 + r * ch + ch * 0.2, cw * 0.46, ch * 0.62)
  return (
    <g>
      <rect x={x} y={y} width={w} height={base - y} fill={c.front} />
      <rect x={x + w * 0.86} y={y} width={w * 0.14} height={base - y} fill={c.shade} />
      <path d={d} fill={c.win} />
      <rect x={x - 5} y={y} width={w + 10} height="7" fill={c.trim} />
      <path d={Array.from({ length: Math.round(w / 14) }, (_, i) => `M${x + i * 14} ${y}v-6q5 -8 10 0v6z`).join('')} fill={c.front} />
    </g>
  )
}

const B = 660 // waterline

// A lake palace. Layers carry data-depth for parallax.
export const Palace = memo(function Palace({ mood = 'dusk', sun = true, className }) {
  const c = PAL[mood]
  const id = 'sky-' + mood
  return (
    <svg className={className} viewBox="0 -80 1600 880" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {mood === 'dusk'
            ? <><stop offset="0" stopColor="#f58a1f" /><stop offset=".45" stopColor="#ffae3d" /><stop offset=".74" stopColor="#ff7d6b" /></>
            : <><stop offset="0" stopColor="#2b0720" /><stop offset=".74" stopColor="#6d1440" /></>}
        </linearGradient>
      </defs>
      <rect y="-900" width="1600" height="1800" fill={mood === 'dusk' ? '#f58a1f' : '#2b0720'} />
      <rect width="1600" height="900" fill={`url(#${id})`} />
      {sun && <g data-depth="sun"><circle cx="800" cy="235" r="262" fill="#ffc45c" /><circle cx="800" cy="235" r="226" fill="#ffe3a1" /></g>}
      <g data-depth="far" fill={c.far}>
        <path d={`M0 ${B}V560Q120 500 250 560T520 540T800 575T1090 535T1370 560T1600 530V${B}Z`} />
        {[330, 420, 1190, 1290].map((x, i) => <g key={x}><rect x={x - 26} y={500 + (i % 2) * 18} width="52" height="160" /><path d={dome(x, 502 + (i % 2) * 18, 26)} /></g>)}
      </g>
      <g data-depth="mid">
        {[[60, 590, 190, 2, 6], [1350, 590, 190, 2, 6]].map(([x, y, w, r, n]) => <Block key={x} x={x} y={y} w={w} base={B} rows={r} cols={n} c={{ ...c, front: c.mid, shade: c.front }} />)}
        <Chhatri x={100} y={586} w={50} c={{ ...c, front: c.mid, shade: c.front }} />
        <Chhatri x={1500} y={586} w={50} c={{ ...c, front: c.mid, shade: c.front }} />
      </g>
      <g data-depth="front">
        <Block x={330} y={590} w={290} base={B} rows={2} cols={9} c={c} />
        <Block x={980} y={590} w={290} base={B} rows={2} cols={9} c={c} />
        <Block x={455} y={552} w={110} base={590} rows={1} cols={4} c={c} />
        <Block x={1035} y={552} w={110} base={590} rows={1} cols={4} c={c} />
        {[[510, 548, 66], [1090, 548, 66], [350, 586, 46], [1250, 586, 46]].map(([x, y, w]) => <Chhatri key={x} x={x} y={y} w={w} c={c} />)}
        <Block x={620} y={556} w={360} base={B} rows={2} cols={10} c={c} />
        <Block x={700} y={506} w={200} base={556} rows={1} cols={6} c={c} />
        <Chhatri x={656} y={552} w={54} c={c} />
        <Chhatri x={944} y={552} w={54} c={c} />
        <Chhatri x={716} y={502} w={34} c={c} />
        <Chhatri x={884} y={502} w={34} c={c} />
        <Dome x={800} y={502} r={62} c={c} />
      </g>
      <rect y={B} width="1600" height="900" fill={c.water} />
      <g fill={c.deep} opacity=".55">
        <path d={`M620 ${B}H980L960 ${B + 60}H900L860 ${B + 110}H740L700 ${B + 60}H640Z`} />
        <path d={`M330 ${B}H620V${B + 46}H350ZM980 ${B}H1270L1250 ${B + 46}H980Z`} />
      </g>
      <g stroke={c.ripple} strokeLinecap="round" strokeWidth="3" data-depth="ripple">
        {Array.from({ length: 46 }, (_, i) => {
          const y = B + 10 + ((i * 47) % 215), x = (i * 331) % 1600, l = 20 + ((i * 29) % 70)
          return <line key={i} className="twinkle" style={{ animationDelay: `${-(i % 9) * 0.4}s` }} x1={x} x2={x + l} y1={y} y2={y} />
        })}
      </g>
      <g transform="translate(0 -88)"><g data-depth="near">
        {[[655, 846, 0.36], [958, 862, 0.42], [420, 856, 0.5], [1190, 846, 0.48], [160, 872, 0.62], [1460, 874, 0.6]].map(([x, y, s]) => (
          <g key={x}><ellipse cx={x} cy={y + 3} rx={s * 190} ry={s * 26} fill="#0c5a48" /><Lotus x={x} y={y} s={s * 0.72} /></g>
        ))}
        {[[800, 800, 34], [735, 760, 24], [880, 748, 22], [560, 775, 28], [1060, 780, 28], [300, 780, 30], [1330, 790, 32]].map(([x, y, s]) => <Diya key={x} x={x} y={y + 30} s={s} />)}
      </g></g>
    </svg>
  )
})
