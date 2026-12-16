export const TAU = Math.PI * 2
const f = (n) => Math.round(n * 10) / 10

// A closed ring of rounded petals.
export function scallop(r, n, bulge = 0.62) {
  const p = (i) => [r * Math.cos((i / n) * TAU), r * Math.sin((i / n) * TAU)]
  const chord = 2 * r * Math.sin(Math.PI / n)
  let d = `M${p(0).map(f)}`
  for (let i = 1; i <= n; i++) d += `A${f(chord * bulge)} ${f(chord * bulge)} 0 0 1 ${p(i).map(f)}`
  return d + 'Z'
}

// A multifoil Mughal arch. Returns the arch curve from left foot to right foot.
export function mehrab({ x0, x1, top, spring, bottom, lobes = 4 }) {
  const cx = (x0 + x1) / 2
  const q = (t) => {
    const cy = top + (spring - top) * 0.18
    const u = 1 - t
    return [u * u * x0 + 2 * u * t * (x0 + (cx - x0) * 0.08) + t * t * cx, u * u * spring + 2 * u * t * cy + t * t * top]
  }
  const left = Array.from({ length: lobes + 1 }, (_, i) => q(i / lobes))
  const pts = [...left, ...left.slice(0, -1).reverse().map(([x, y]) => [2 * cx - x, y])]
  let d = `M${f(x0)} ${f(bottom)}L${f(x0)} ${f(spring)}`
  for (let i = 1; i < pts.length; i++) {
    const r = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) * 0.56
    d += `A${f(r)} ${f(r)} 0 0 1 ${pts[i].map(f).join(' ')}`
  }
  return d + `L${f(x1)} ${f(bottom)}`
}

// Evenly spaced points on a hanging curve.
export function swag(x0, y0, x1, y1, sag, n) {
  return Array.from({ length: n }, (_, i) => {
    const t = n === 1 ? 0.5 : i / (n - 1)
    return [f(x0 + (x1 - x0) * t), f(y0 + (y1 - y0) * t + 4 * sag * t * (1 - t))]
  })
}

// Onion dome outline sitting on y.
export const dome = (cx, y, r) =>
  `M${f(cx - r * 0.82)} ${f(y)}C${f(cx - r * 1.25)} ${f(y - r * 0.75)} ${f(cx - r * 0.5)} ${f(y - r * 1.2)} ${f(cx)} ${f(y - r * 1.75)}` +
  `C${f(cx + r * 0.5)} ${f(y - r * 1.2)} ${f(cx + r * 1.25)} ${f(y - r * 0.75)} ${f(cx + r * 0.82)} ${f(y)}Z`
