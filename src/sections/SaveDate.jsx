import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, calm } from '../lib/gsap'
import { useBox, useNow } from '../lib/hooks'
import { functions, weddingMonth } from '../config'
import { googleCal, outlookCal } from '../lib/calendar'
import { isSample } from '../lib/sample'
import { dateText, shortDate, timeText } from '../lib/event'
import { DateFrame, Daisy, Sprig } from '../art/Arch'
import { Standing } from '../art/Standing'

const TONE = { engagement: '#7b3fa0', haldi: '#b86a00', mehndi: '#1c7a45', wedding: '#c3142f', reception: '#0c6a70' }
const ids = Object.keys(functions).sort((a, b) => (functions[a].start || 'z').localeCompare(functions[b].start || 'z'))
const monthOf = (iso) => iso.slice(0, 7)
const home = monthOf(functions.wedding.start || weddingMonth)
const months = [...new Set([home, ...ids.filter((id) => functions[id].start).map((id) => monthOf(functions[id].start))])].sort()

const Heart = () => (
  <svg viewBox="0 0 40 38" className="heart pointer-events-none absolute top-0 left-0 z-10 w-[58px]" aria-hidden="true">
    <path d="M20 36C6 26 1 18 2 10C3 1 15 -1 20 8C25 -1 37 1 38 10C39 18 34 26 20 36Z" fill="none" stroke="#d3145a" strokeWidth="2.400" strokeLinejoin="round" />
  </svg>
)
const Plus = () => <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M20 11V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h6M4 10h16M8 3v4M16 3v4M18 15v6M15 18h6" /></svg>

// The guest's own device decides which calendar is offered first.
const ua = navigator.userAgent
const device = /android/i.test(ua) ? 'android' : /iphone|ipad|ipod|macintosh/i.test(ua) ? 'apple' : 'pc'

function AddSheet({ id, onClose }) {
  const box = useRef(null), e = functions[id]
  useEffect(() => {
    const d = box.current
    if (!id) return
    if (!d.open) d.showModal()
    window.lenis?.stop()
    return () => window.lenis?.start()
  }, [id])
  const file = { href: `${import.meta.env.BASE_URL}calendar/${id}.ics`, name: { apple: 'Apple Calendar', android: 'Samsung or other calendar', pc: 'Outlook app or other calendar' }[device] }
  const google = { href: id && googleCal(e), name: 'Google Calendar', out: true }, outlook = { href: id && outlookCal(e), name: 'Outlook.com', out: true }
  const list = device === 'apple' ? [file, google, outlook] : device === 'android' ? [google, file, outlook] : [google, outlook, file]
  return (
    <dialog ref={box} onClose={onClose} onClick={(ev) => ev.target === box.current && box.current.close()} aria-labelledby="add-title"
      className="m-auto mb-0 w-full max-w-none rounded-t-3xl bg-[#fffaf2] p-0 text-ink backdrop:bg-night/60 sm:mb-auto sm:max-w-[400px] sm:rounded-3xl">
      {id && <div className="px-6 pt-7 pb-[max(1.75rem,env(safe-area-inset-bottom))] text-center">
        <h3 id="add-title" className="font-script text-[50px]" style={{ color: TONE[id] }}>{e.name}</h3>
        <p className="mt-1 text-lg font-semibold">{dateText(e)}, {timeText(e)}</p>
        <div className="mt-5 grid gap-3">
          {list.map((o, i) => <a key={o.name} href={o.href} {...(o.out && { target: '_blank', rel: 'noreferrer' })} onClick={() => setTimeout(() => box.current?.close(), 400)}
            className="grid min-h-13 place-items-center rounded-full border-2 px-5 text-lg font-semibold" style={i ? { borderColor: TONE[id] } : { borderColor: TONE[id], background: TONE[id], color: '#fffaf2' }}>{o.name}</a>)}
          <button onClick={() => box.current.close()} className="min-h-12 cursor-pointer font-semibold underline underline-offset-4">Close</button>
        </div>
      </div>}
    </dialog>
  )
}

function Legend({ id, shown, onShow, onAdd }) {
  const e = functions[id], day = e.start && +e.start.slice(8, 10)
  return (
    <li className="key flex items-center gap-1 rounded-2xl" style={{ background: shown ? `${TONE[id]}14` : undefined }}>
      <button onClick={onShow} className="flex min-h-[58px] grow cursor-pointer items-center gap-3 px-2 text-left" aria-label={`Show ${e.name} on the calendar`}>
        <span className="grid size-10 shrink-0 place-items-center rounded-full text-[17px] font-bold text-white" style={{ background: TONE[id] }}>{day || '♥'}</span>
        <span><b className="block text-[18px] leading-tight font-semibold" style={{ color: TONE[id] }}>{e.name}</b><span className="block text-[16px] leading-tight text-ink">{shortDate(e)}</span></span>
      </button>
      {e.start && <button onClick={onAdd} className="grid h-[54px] w-12 shrink-0 cursor-pointer place-content-center justify-items-center rounded-xl text-[15px] leading-tight font-semibold hover:bg-ink/10" style={{ color: TONE[id] }} aria-label={`Add ${e.name} to calendar`}><Plus />Add</button>}
    </li>
  )
}

export default function SaveDate() {
  const root = useRef(null), grid = useRef(null), seen = useRef(false)
  const { w, h } = useBox(root)
  const [month, setMonth] = useState(home), [add, setAdd] = useState(null)
  const e = functions.wedding
  const [y, m] = month.split('-').map(Number)
  const first = new Date(y, m - 1, 1).getDay(), days = new Date(y, m, 0).getDate()
  const on = (d) => ids.filter((id) => functions[id].start.slice(0, 10) === `${month}-${String(d).padStart(2, '0')}`)
  const now = useNow(60000)
  const left = e.start ? Math.ceil((new Date(`${e.start.slice(0, 16)}:00+05:30`) - now) / 864e5) : 0
  const at = months.indexOf(month)
  const target = e.start && month === monthOf(e.start) ? +e.start.slice(8, 10) - 1 : null

  useGSAP(() => {
    if (calm || !h) return
    const st = { trigger: '.card', start: 'top 72%' }
    gsap.from('.card', { y: 90, opacity: 0, duration: 1, ease: 'back.out(1.3)', scrollTrigger: st })
    gsap.from('.key', { x: 40, opacity: 0, stagger: 0.1, duration: 0.6, delay: 0.5, scrollTrigger: st })
    gsap.from('.pair', { y: 60, opacity: 0, duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: '.pair', start: 'top 80%' } })
    gsap.from('.bed', { y: 200, duration: 1.2, stagger: 0.15, ease: 'back.out(1.2)', scrollTrigger: { trigger: root.current, start: 'bottom 130%' } })
  }, { scope: root, dependencies: [!!h] })

  // the heart hops around, then settles on the wedding day
  useGSAP(() => {
    const cells = gsap.utils.toArray('.day'), heart = '.heart'
    const pos = (i) => { const c = cells[i]; return { x: c.offsetLeft + c.offsetWidth / 2 - 29, y: c.offsetTop + c.offsetHeight / 2 - 26 } }
    if (target === null && (e.start || calm)) { gsap.set(heart, { autoAlpha: 0 }); return }
    gsap.set(heart, { autoAlpha: 1, transformOrigin: '50% 50%', ...pos(target ?? 3) })
    if (calm) return
    const path = target === null ? [11, 19, 9, 25, 16, 3] : seen.current ? [] : [17, 23, 12, 26, target]
    const tl = gsap.timeline({ repeat: target === null ? -1 : 0, onComplete: () => { seen.current = true; gsap.to(heart, { scale: 1.14, duration: 0.7, yoyo: true, repeat: -1, ease: 'sine.inOut' }) }, scrollTrigger: { trigger: '.card', start: 'top 65%', toggleActions: 'play none none none' } })
    if (path.length) gsap.set(heart, pos(path[0]))
    path.slice(1).forEach((i) => tl.to(heart, { x: () => pos(i).x, duration: 0.5, ease: 'power1.inOut' }).to(heart, { y: () => pos(i).y, duration: 0.5, ease: 'back.in(2.5)' }, '<').to({}, { duration: 0.2 }))
    if (!path.length) tl.from(heart, { scale: 0, duration: 0.5, ease: 'back.out(2)' })
  }, { scope: root, dependencies: [month], revertOnUpdate: true })

  const turn = (to) => {
    if (to === month) return
    if (calm) return setMonth(to)
    const d = to > month ? 1 : -1
    gsap.to('.leaf', { rotateY: -80 * d, opacity: 0, duration: 0.22, ease: 'power1.in', onComplete: () => { setMonth(to); gsap.fromTo('.leaf', { rotateY: 80 * d, opacity: 0 }, { rotateY: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }) } })
  }
  const show = (id) => {
    if (!functions[id].start) return
    const go = () => { const c = root.current.querySelector(`[data-ids~="${id}"]`); c && !calm && gsap.fromTo(c, { scale: 1 }, { scale: 1.4, duration: 0.22, yoyo: true, repeat: 3, ease: 'sine.inOut' }) }
    const to = monthOf(functions[id].start)
    if (to === month) go(); else { turn(to); setTimeout(go, 520) }
  }
  const arrow = 'grid size-12 cursor-pointer place-items-center rounded-full text-3xl text-rani disabled:invisible'

  return (
    <section ref={root} id="date" className="relative overflow-hidden bg-[#fffbf3] text-center text-plum">
      <DateFrame w={w} h={h} />
      <div className="relative mx-auto flex max-w-[1180px] flex-col items-center px-6 pt-[92px] min-[1240px]:min-h-svh min-[1240px]:flex-row min-[1240px]:justify-center min-[1240px]:gap-[3vw] min-[1240px]:px-[5vw] min-[1240px]:pt-16 min-[1240px]:pb-10">
        <div className="pair order-2 mt-6 min-[1240px]:order-1 min-[1240px]:mt-auto min-[1240px]:-mb-6 min-[1240px]:shrink-0"><Standing className="h-[440px] w-auto min-[1240px]:h-[min(72svh,46vw)]" /></div>
        <div className="order-1 w-full min-[1240px]:order-2 min-[1240px]:w-auto">
          <h2 className="font-script text-[clamp(50px,6.4vw,88px)] text-sindoor">Save the date</h2>
          <div className="card relative mx-auto mt-5 w-full max-w-[420px] rounded-3xl border-[3px] border-gold bg-[#fffdf8] px-3 pt-5 pb-5 shadow-[0_18px_50px_rgb(150_60_50/.2)] min-[1240px]:flex min-[1240px]:max-w-none min-[1240px]:items-center min-[1240px]:gap-5 min-[1240px]:px-6">
            <svg viewBox="-110 -110 220 220" className="pointer-events-none absolute -top-[62px] -left-[50px] w-[118px]" aria-hidden="true"><Sprig x={10} y={0} r={84} s={0.72} bud /><Sprig x={0} y={10} r={172} s={0.72} /><Daisy s={108} /><Daisy x={-34} y={48} s={62} r={10} /></svg>
            <svg viewBox="-110 -110 220 220" className="pointer-events-none absolute -right-[50px] -bottom-[62px] w-[118px]" aria-hidden="true"><Sprig x={-10} y={0} r={-84} s={0.72} bud /><Sprig x={0} y={-10} r={-8} s={0.72} /><Daisy s={108} r={14} /><Daisy x={38} y={-48} s={62} /></svg>
            <div style={{ perspective: 900 }}><div className="leaf min-[1240px]:w-[340px]">
              <div className="flex items-center justify-between">
                <button className={arrow} disabled={at <= 0} onClick={() => turn(months[at - 1])} aria-label="Previous month">‹</button>
                <h3 className="font-script text-[clamp(38px,11vw,46px)] whitespace-nowrap text-rani" aria-live="polite">{new Date(y, m - 1).toLocaleDateString('en-IN', { month: 'long' })} <span className="font-display text-[24px]">{y}</span></h3>
                <button className={arrow} disabled={at >= months.length - 1} onClick={() => turn(months[at + 1])} aria-label="Next month">›</button>
              </div>
              <div ref={grid} className="relative mt-1 grid min-h-[256px] grid-cols-7 content-start text-[17px]">
                {'SMTWTFS'.split('').map((d, i) => <span key={i} className="pb-1 font-semibold text-ink/75">{d}</span>)}
                {Array.from({ length: days }, (_, i) => {
                  const f = on(i + 1), start = i ? undefined : { gridColumnStart: first + 1 }
                  if (!f.length) return <span key={month + i} className="day grid h-[44px] place-items-center text-ink" style={start}>{i + 1}</span>
                  const bg = f.length > 1 ? `conic-gradient(${f.map((id, k) => `${TONE[id]} ${(k / f.length) * 360}deg ${((k + 1) / f.length) * 360}deg`).join()})` : TONE[f[0]]
                  return <button key={month + i} data-ids={f.join(' ')} onClick={() => setAdd(f[0])} className="day grid h-[44px] cursor-pointer place-items-center" style={start} aria-label={`${i + 1}, ${f.map((id) => functions[id].name).join(' and ')}. Add to calendar`}><span className="grid size-[34px] place-items-center rounded-full font-bold text-white" style={{ background: bg }}>{i + 1}</span></button>
                })}
                <Heart />
              </div>
            </div></div>
            <ul className="mt-3 grid gap-0.5 border-t-2 border-dashed border-gold pt-3 min-[1240px]:mt-0 min-[1240px]:w-[336px] min-[1240px]:border-t-0 min-[1240px]:border-l-2 min-[1240px]:pt-0 min-[1240px]:pl-4">
              {ids.map((id) => <Legend key={id} id={id} shown={functions[id].start && monthOf(functions[id].start) === month} onShow={() => show(id)} onAdd={() => setAdd(id)} />)}
            </ul>
          </div>
          {left > 0 && <p className="mt-5 text-xl font-semibold">{left} days to go</p>}
          {isSample && <p className="mx-auto mt-2 w-fit rounded-full bg-haldi px-4 py-1 text-base font-semibold text-ink">Sample dates, only on your computer</p>}
        </div>
      </div>
      <AddSheet id={add} onClose={() => setAdd(null)} />
    </section>
  )
}
