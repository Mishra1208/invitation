import { useEffect, useLayoutEffect, useState } from 'react'

// Size of an element in px. Ignores the small height jumps of mobile address bars.
export function useBox(ref) {
  const [box, set] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = ref.current
    const read = () =>
      set((b) => {
        const w = el.clientWidth, h = el.clientHeight
        return b.w === w && Math.abs(b.h - h) < 2 ? b : { w, h }
      })
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return box
}

export function useNow(ms = 1000) {
  const [now, set] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => set(Date.now()), ms)
    return () => clearInterval(id)
  }, [ms])
  return now
}
