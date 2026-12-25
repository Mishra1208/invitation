import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger, calm } from './lib/gsap'
import { couple } from './config'
import { Sprites } from './art/Flora'
import { Petals } from './art/Petals'
import Opening from './sections/Opening'
import SaveDate from './sections/SaveDate'
import Celebrations from './sections/Celebrations'
import Wedding from './sections/Wedding'
import Venue from './sections/Venue'
import Rsvp from './sections/Rsvp'
import Finale from './sections/Finale'

export default function App() {
  useEffect(() => {
    document.title = `${couple.bride} & ${couple.groom}`
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    if (calm) return
    const lenis = new Lenis({ lerp: 0.1, anchors: true })
    window.lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(raf); lenis.destroy() }
  }, [])

  return (
    <>
      <Sprites />
      <Petals />
      <div className="grain" aria-hidden="true" />
      <main>
        <Opening />
        <SaveDate />
        <Celebrations />
        <Wedding />
        <Venue />
        <Rsvp />
      </main>
      <Finale />
    </>
  )
}
