import { createElement as h } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { SpriteDefs } from './Flora'

// Turns a drawing into a ready-made picture once, so nothing is redrawn while it moves.
export const toCanvas = async (node, [x, y, w, hh], px) => {
  await null // let React finish its own work first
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
      ok(c)
    }
    img.onerror = no
    img.src = url
  })
}
