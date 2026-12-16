import { createElement as h } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { SpriteDefs } from './Flora'
import { Elephant } from './Scenes'
import { Back, BandL, BandR, Birds, BOARD, DOOR, DoorLeaf, Front, Knot, LoopL, LoopR, Rickshaw } from './Street'

// The street is turned into ready-made pictures once, then drawn on a single
// screen-sized canvas. Nothing is re-laid-out while the camera moves.

const toImage = (node, [x, y, w, hh], px) => {
  const host = document.createElement('div'), root = createRoot(host)
  flushSync(() => root.render(h('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: `${x} ${y} ${w} ${hh}`, width: Math.round(w * px), height: Math.round(hh * px) }, h('defs', null, h(SpriteDefs)), node)))
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(host.firstChild)], { type: 'image/svg+xml' }))
  root.unmount()
  return new Promise((ok, no) => {
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      c.width = img.width; c.height = img.height
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      ok({ c, x, y, w, h: hh, px })
    }
    img.onerror = no
    img.src = url
  })
}

const STRIDES = [-9, -5, 0, 5, 9]
const ELE = [480, 690, 320, 340]

export async function paintStreet({ w, h: vh, s, near, dpr }) {
  await Promise.all([document.fonts.load('700 31px Mukta', BOARD.text), null])
  const sharp = s * dpr * near
  // what the camera can see at the start, and what it sees once at the door
  const wide = [800 - w / s / 2 - 2, 1100 - vh / s - 2, w / s + 4, vh / s + 4]
  const cw = w / s / near + 40, ch = Math.min(vh / s / near + 260, 1100 - 420)
  const close = [800 - cw / 2, 1100 - ch, cw, ch]
  const fit = (box, px, max) => Math.min(px, Math.sqrt(max / (box[2] * box[3])))
  const el = (stride) => h(Elephant, { x: 496, y: 716, width: 279, height: 300, stride })
  const front = [640, 560, 320, 460]
  const [back, door, leaf, fr, bl, br, ll, lr, knot, birds, auto, ...eles] = await Promise.all([
    toImage(h(Back), wide, fit(wide, s * dpr * 1.5, 7e6)),
    toImage(h(Back), close, fit(close, sharp, 6e6)),
    toImage(h(DoorLeaf), [703, 664, 99, 350], sharp),
    toImage(h(Front), front, sharp),
    toImage(h(BandL), [690, 830, 114, 42], sharp), toImage(h(BandR), [796, 830, 114, 42], sharp),
    toImage(h(LoopL), [734, 806, 70, 66], sharp), toImage(h(LoopR), [796, 806, 70, 66], sharp),
    toImage(h(Knot), [758, 830, 84, 102], sharp),
    toImage(h(Birds), [400, 240, 680, 110], s * dpr * 1.5),
    toImage(h(Rickshaw), [-4, 0, 280, 186], sharp),
    ...STRIDES.map((d) => toImage(el(d), ELE, sharp)),
  ])
  const g = fr.c.getContext('2d')
  g.setTransform(fr.px, 0, 0, fr.px, -front[0] * fr.px, -front[1] * fr.px)
  g.font = `700 ${BOARD.size}px Mukta`; g.textAlign = 'center'; g.fillStyle = BOARD.color
  g.fillText(BOARD.text, BOARD.x, BOARD.y)
  return { back, door, leaf, fr, bl, br, ll, lr, knot, birds, auto, eles }
}

const rad = Math.PI / 180

// cam: k zoom, y shift. The rest are positions of the moving pieces.
export const startState = () => ({ k: 1, y: 0, loop: 1, knotY: 0, knotA: 1, band: 0, bandA: 1, leaf: 1, skew: 0, hathi: 0, step: 0, auto: 0, sway: 0, fly: 0 })

export function drawStreet(g, S, v, { w, h: vh, s, dy, dpr }) {
  g.setTransform(1, 0, 0, 1, 0, 0)
  g.clearRect(0, 0, g.canvas.width, g.canvas.height)
  const z = s * v.k
  g.setTransform(dpr * z, 0, 0, dpr * z, dpr * (w / 2 - DOOR.cx * z), dpr * (dy + v.y - DOOR.cy * z))
  const put = (p, dx = 0, dy2 = 0) => g.drawImage(p.c, p.x + dx, p.y + dy2, p.w, p.h)
  const about = (x, y, fn) => { g.save(); g.translate(x, y); fn(); g.translate(-x, -y) }

  put(S.back)
  if (v.k > 1.02) put(S.door)
  if (v.k < 2) put(S.birds, v.fly, -v.fly * 0.18)

  about(705, 840, () => g.transform(v.leaf, Math.tan(v.skew * rad), 0, 1, 0, 0)); put(S.leaf); g.restore()
  g.save(); g.translate(1600, 0); g.scale(-1, 1)
  about(705, 840, () => g.transform(v.leaf, Math.tan(v.skew * rad), 0, 1, 0, 0)); put(S.leaf); g.restore(); g.restore()

  put(S.fr)

  if (v.bandA > 0) {
    g.globalAlpha = v.bandA
    about(694, 846, () => g.rotate(v.band * rad)); put(S.bl); g.restore()
    about(906, 846, () => g.rotate(-v.band * rad)); put(S.br); g.restore()
  }
  if (v.knotA > 0) {
    g.globalAlpha = v.knotA
    about(800, 848, () => { g.translate(0, v.knotY); g.rotate(v.sway * rad) }); put(S.knot)
    for (const l of [S.ll, S.lr]) { about(800, 848, () => g.scale(v.loop, 0.45 + 0.55 * v.loop)); put(l); g.restore() }
    g.fillStyle = '#d3145a'; g.beginPath(); g.roundRect(789, 835, 22, 25, 8); g.fill()
    g.restore()
  }
  g.globalAlpha = 1
  const n = S.eles.length
  put(S.eles[Math.round(((Math.sin(v.step) + 1) / 2) * (n - 1))], v.hathi, -Math.abs(Math.cos(v.step)) * (v.hathi ? 2 : 0))
  g.drawImage(S.auto.c, 1100 + v.auto - 4, 866, S.auto.w, S.auto.h)
}
