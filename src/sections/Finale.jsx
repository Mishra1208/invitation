import { useRef } from 'react'
import { gsap, useGSAP, calm } from '../lib/gsap'
import { couple } from '../config'
import { Palace } from '../art/Palace'
import { Fireworks } from '../art/Petals'

export default function Finale() {
  const root = useRef(null)
  useGSAP(() => {
    if (calm) return
    gsap.from('.night', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } })
    gsap.from('.bye', { clipPath: 'inset(-25% 100% -35% -10%)', duration: 1.8, ease: 'power1.inOut', scrollTrigger: { trigger: root.current, start: 'top 45%' } })
  }, { scope: root })
  return (
    <footer ref={root} className="relative h-svh min-h-[560px] overflow-hidden bg-night text-malai">
      <div className="night absolute inset-0"><Palace mood="night" sun={false} className="h-full w-full" /></div>
      <Fireworks className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 top-[16svh] px-5 text-center">
        <p className="hindi font-display text-[clamp(22px,3vw,36px)] text-haldi" lang="hi">आपका इंतज़ार रहेगा</p>
        <h2 className="bye font-script text-[clamp(56px,9vw,120px)]">{couple.bride} &amp; {couple.groom}</h2>
      </div>
    </footer>
  )
}
