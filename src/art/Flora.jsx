import { memo } from 'react'
import { scallop, swag } from '../lib/geometry'

const bloom = (id, tones) => (
  <symbol id={id} viewBox="-50 -50 100 100" overflow="visible">
    <path d={scallop(42, 14)} fill={tones[0]} />
    <path d={scallop(34, 12)} fill={tones[1]} transform="rotate(12)" />
    <path d={scallop(25, 10)} fill={tones[0]} transform="rotate(4)" />
    <path d={scallop(20, 9)} fill={tones[2]} transform="rotate(20)" />
    <path d={scallop(11, 7)} fill={tones[1]} />
    <path d={scallop(5, 5)} fill={tones[3]} />
  </symbol>
)

export const SpriteDefs = () => (
  <>
        {bloom('m-orange', ['#d9480f', '#f76707', '#ff922b', '#c2410c'])}
        {bloom('m-yellow', ['#f08c00', '#fab005', '#ffd43b', '#e67700'])}
        {bloom('m-rose', ['#a50f3c', '#d6246a', '#f06595', '#8a0c33'])}
        {bloom('m-white', ['#f1d9a8', '#fff4dc', '#ffffff', '#fab005'])}
        <symbol id="leaf" viewBox="-20 0 40 100" overflow="visible">
          <path d="M0 0C24 24 22 66 0 100C-22 66 -24 24 0 0Z" fill="#1c7a45" />
          <path d="M0 0C24 24 22 66 0 100Z" fill="#115c33" />
        </symbol>
        <symbol id="diya" viewBox="-50 -70 100 110" overflow="visible">
          <path className="flicker" d="M0 -62C15 -36 18 -22 12 -10C8 -2 -8 -2 -12 -10C-18 -22 -15 -36 0 -62Z" fill="#ffc21f" />
          <path className="flicker" d="M0 -40C7 -26 8 -18 5 -10C3 -6 -3 -6 -5 -10C-8 -18 -7 -26 0 -40Z" fill="#fff4dc" />
          <path d="M-46 -8C-30 -2 30 -2 46 -8C44 18 24 32 0 32C-24 32 -44 18 -46 -8Z" fill="#d9480f" />
          <path d="M10 -3C24 -3.500 38 -5 46 -8C44 18 24 32 0 32C16 24 22 12 10 -3Z" fill="#a8330a" />
          <path d="M-46 -8C-30 -2 30 -2 46 -8" fill="none" stroke="#ffd43b" strokeWidth="4" strokeLinecap="round" />
        </symbol>
      </>
)

// Shared sprites, drawn once and reused everywhere with <use>.
export function Sprites() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs><SpriteDefs /></defs>
    </svg>
  )
}

export const Flower = ({ x = 0, y = 0, s = 40, kind = 'orange', ...p }) => (
  <use href={`#m-${kind}`} x={x - s / 2} y={y - s / 2} width={s} height={s} {...p} />
)
export const Leaf = ({ x, y, l = 60, r = 0 }) => (
  <use href="#leaf" x={-l * 0.2} y={0} width={l * 0.4} height={l} transform={`translate(${x} ${y}) rotate(${r})`} />
)
export const Diya = ({ x, y, s = 60, ...p }) => <use href="#diya" x={x - s / 2} y={y - s * 0.7} width={s} height={s * 1.1} {...p} />

const pick = (kinds, i) => kinds[i % kinds.length]

// A garland draped between two points.
export const Garland = memo(function Garland({ from, to, sag, s = 30, kinds = ['orange', 'yellow'], leaves = false }) {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]) + sag * 1.1
  const pts = swag(...from, ...to, sag, Math.max(3, Math.round(len / (s * 0.74))))
  return (
    <g>
      {leaves && pts.filter((_, i) => i % 3 === 1).map(([x, y], i) => <Leaf key={'l' + i} x={x} y={y} l={s * 1.8} />)}
      {pts.map(([x, y], i) => <Flower key={i} x={x} y={y} s={s} kind={pick(kinds, i)} />)}
    </g>
  )
})

// A straight hanging strand.
export const Strand = memo(function Strand({ x, y, len, s = 24, kinds = ['orange', 'orange', 'yellow'], delay = 0 }) {
  const n = Math.max(1, Math.round(len / (s * 0.8)))
  return (
    <g className="sway" style={{ animationDelay: `${-delay}s` }}>
      <line x1={x} y1={y} x2={x} y2={y + len} stroke="#7a3b06" strokeWidth="1.5" />
      <Leaf x={x} y={y + n * s * 0.8 - s * 0.3} l={s * 1.7} />
      {Array.from({ length: n }, (_, i) => <Flower key={i} x={x} y={y + i * s * 0.8} s={s} kind={pick(kinds, i)} />)}
    </g>
  )
})

// Layered lotus. Petals carry .petal so sections can open it on scroll.
export function Lotus({ x = 0, y = 0, s = 1, tones = ['#a50f4c', '#d6246a', '#f06595', '#ffc2d8'] }) {
  const row = (n, spread, len, w, c, k) =>
    Array.from({ length: n }, (_, i) => {
      const a = n === 1 ? 0 : -spread + (2 * spread * i) / (n - 1)
      return (
        <g key={k + i} transform={`rotate(${a})`}>
          <g className="petal" data-a={a}>
            <path d={`M0 0C${-w} ${-len * 0.35} ${-w * 0.7} ${-len * 0.8} 0 ${-len}C${w * 0.7} ${-len * 0.8} ${w} ${-len * 0.35} 0 0Z`} fill={c} />
            <path d={`M0 0C${w} ${-len * 0.35} ${w * 0.7} ${-len * 0.8} 0 ${-len}C${w * 0.25} ${-len * 0.6} ${w * 0.2} ${-len * 0.3} 0 0Z`} fill="#6d0a34" opacity=".16" />
          </g>
        </g>
      )
    })
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {row(8, 84, 165, 46, tones[0], 'a')}
      {row(7, 66, 158, 46, tones[1], 'b')}
      {row(6, 46, 140, 42, tones[2], 'c')}
      {row(3, 20, 112, 36, tones[3], 'd')}
    </g>
  )
}
