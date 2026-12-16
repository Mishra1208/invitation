import { scallop } from '../lib/geometry'

const N = 13, SPAN = 152
export const fanAngle = (i) => -SPAN / 2 + (SPAN * i) / (N - 1)

// A pankhi that opens blade by blade. Pivot sits at 0,0.
export function Fan({ tones, icon }) {
  const [deep, mid, light] = tones
  const a = ((SPAN / (N - 1) + 1.5) / 2) * (Math.PI / 180)
  const p = (r, k) => `${(r * Math.sin(a * k)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`
  return (
    <svg viewBox="-200 -206 400 262" className="w-full overflow-visible" aria-hidden="true">
      {Array.from({ length: N }, (_, i) => (
        <g key={i} className="blade" data-a={fanAngle(i)} transform={`rotate(${fanAngle(i)})`}>
          <path d={`M-3 0L${p(90, -0.6)}L${p(90, 0.6)}L3 0Z`} fill="#c98a1c" /><path d={`M0 0L${p(90, 0.1)}L${p(90, 0.6)}L3 0Z`} fill="#f2c65a" />
          <path d={`M${p(82, -1)}L${p(180, -1)}Q0 -202 ${p(180, 1)}L${p(82, 1)}Z`} fill={i % 2 ? mid : deep} />
          <path d={`M${p(166, -1)}L${p(180, -1)}Q0 -202 ${p(180, 1)}L${p(166, 1)}Z`} fill="#f2c65a" /><path d={`M${p(82, -1)}L${p(92, -1)}L${p(92, 1)}L${p(82, 1)}Z`} fill="#f2c65a" />
          <path d={scallop(9, 6)} transform="translate(0 -142)" fill={light} /><circle cy="-142" r="3.500" fill="#f2c65a" /><path d="M0 -126C6 -118 6 -110 0 -102C-6 -110 -6 -118 0 -126Z" fill={light} />
        </g>
      ))}
      <path d="M0 24V36" stroke="#c98a1c" strokeWidth="3" /><path d="M-7 36H7L10 56H-10Z" fill={mid} />
      <circle r="30" fill="#c98a1c" /><circle r="26" fill={deep} /><path d={scallop(21, 12)} fill="none" stroke="#f2c65a" strokeWidth="2" />
      <g fill="#ffe9ae" stroke="#ffe9ae">{icon}</g>
    </svg>
  )
}
