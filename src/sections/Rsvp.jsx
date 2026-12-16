import { useRef, useState } from 'react'
import { gsap, useGSAP, calm } from '../lib/gsap'
import { functions, rsvp } from '../config'
import { newId, saved, sendReply } from '../lib/reply'
import { Flower, Garland, Leaf } from '../art/Flora'

const ALL = Object.values(functions).map((e) => e.name)
const blank = () => ({ id: newId(), name: '', coming: true, guests: 2, events: ALL })

const Tick = () => <svg viewBox="0 0 24 24" className="hidden size-4 shrink-0 in-[.pill:has(:checked)]:block" fill="none" stroke="currentColor" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6" /></svg>

export default function Rsvp() {
  const root = useRef(null), done = useRef(null)
  const [r, setR] = useState(() => saved() || blank())
  const [state, setState] = useState(() => (saved() ? 'sent' : 'form')) // form, sending, sent
  const [error, setError] = useState('')
  const set = (patch) => { setError(''); setR((old) => ({ ...old, ...patch })) }
  const toggle = (n) => set({ events: ALL.filter((x) => (x === n ? !r.events.includes(n) : r.events.includes(x))) })

  useGSAP(() => {
    if (calm) return
    gsap.from('.paper', { y: 160, rotate: 3, duration: 1.1, ease: 'back.out(1.3)', scrollTrigger: { trigger: root.current, start: 'top 55%' } })
  }, { scope: root })
  useGSAP(() => {
    if (state === 'sent' && !calm) gsap.from('.bloom', { scale: 0, rotate: -120, transformOrigin: '50% 50%', stagger: 0.08, duration: 0.9, ease: 'back.out(1.8)' })
  }, { scope: root, dependencies: [state] })

  const submit = async (ev) => {
    ev.preventDefault()
    const name = r.name.trim()
    if (!name) return setError('Please write your name.')
    if (r.coming && !r.events.length) return setError('Please choose at least one function.')
    setError(''); setState('sending')
    try {
      await sendReply({ ...r, name, guests: r.coming ? r.guests : 0, events: r.coming ? r.events : [] })
      setState('sent')
      setTimeout(() => done.current?.focus({ preventScroll: true }), 50)
    } catch (e) {
      setState('form')
      setError(e.message === 'not-connected' ? 'Replies are not open yet. Please try again later.' : 'Your reply did not go through. Please check your internet and try again.')
    }
  }
  const again = (next) => { setR(next); setError(''); setState('form') }

  const pill = 'pill flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-rani px-1 font-semibold whitespace-nowrap has-checked:bg-rani has-checked:text-malai has-focus-visible:outline-3 has-focus-visible:outline-offset-3'
  const step = 'grid size-12 cursor-pointer place-items-center rounded-full bg-rani text-2xl leading-none text-malai disabled:opacity-35'
  const link = 'min-h-11 cursor-pointer font-semibold underline underline-offset-4'
  const busy = state === 'sending'
  return (
    <section ref={root} id="rsvp" className="relative overflow-hidden bg-plum px-5 py-[10svh]">
      <h2 className="font-script text-center text-[clamp(50px,9vw,96px)] text-malai">Are you coming?</h2>
      <div className="paper relative mx-auto mt-12 max-w-[430px] rounded-2xl border-[3px] border-gold bg-[#fffaf2] px-6 pt-14 pb-8 text-center text-ink">
        <svg viewBox="-110 -50 220 100" className="absolute -top-12 left-1/2 w-52 -translate-x-1/2" aria-hidden="true"><Leaf x={-40} y={4} l={64} r={80} /><Leaf x={40} y={4} l={64} r={-80} /><Garland from={[-52, 0]} to={[52, 0]} sag={18} s={32} kinds={['rose', 'yellow', 'white']} /><Flower x={0} y={-4} s={60} kind="orange" /></svg>
        {state === 'sent' ? (
          <div ref={done} tabIndex={-1} className="outline-none!" role="status">
            <svg viewBox="-110 -62 220 124" className="mx-auto w-56" aria-hidden="true">{[[-66, 12, 50, 'rose'], [66, 12, 50, 'rose'], [-34, -16, 54, 'yellow'], [34, -16, 54, 'yellow'], [0, 8, 84, 'orange']].map(([x, y, s, k]) => <g key={x} className="bloom"><Flower x={x} y={y} s={s} kind={k} /></g>)}</svg>
            <h3 className="font-script mt-3 text-[54px] text-rani">{saved()?.coming ?? r.coming ? 'See you there!' : 'We’ll miss you'}</h3>
            <p className="mt-2 text-[19px] font-semibold">Thank you, {r.name.trim()}</p>
            {r.coming && <p className="mt-1">{r.guests} {r.guests === 1 ? 'guest' : 'guests'}: {r.events.join(', ')}</p>}
            <div className="mt-5 grid justify-items-center">
              <button className={link} onClick={() => again({ ...r, guests: r.guests || 2, events: r.events.length ? r.events : ALL })}>Change my reply</button>
              <button className={link} onClick={() => again(blank())}>Reply for someone else</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-6">
            <label htmlFor="name" className="block font-semibold">Your name
              <input id="name" name="name" value={r.name} onChange={(e) => set({ name: e.target.value })} maxLength={80} autoComplete="name" aria-describedby="reply-error" className="mt-1 block h-12 w-full rounded-none border-b-2 border-rani bg-transparent text-center text-xl outline-none! focus-visible:bg-blush" />
            </label>
            <fieldset className="grid grid-cols-2 gap-3">
              <legend className="sr-only">Are you coming?</legend>
              {[[true, 'Yes, gladly'], [false, 'Sadly, no']].map(([v, t]) => <label key={t} className={pill}><input type="radio" name="join" className="sr-only" checked={r.coming === v} onChange={() => set({ coming: v })} /><Tick />{t}</label>)}
            </fieldset>
            {r.coming && (
              <>
                <div className="flex items-center justify-between gap-3" role="group" aria-label="Number of guests">
                  <span className="text-left leading-tight font-semibold">How many guests?</span>
                  <div className="flex items-center gap-3">
                    <button type="button" className={step} aria-label="Fewer guests" disabled={r.guests <= 1} onClick={() => set({ guests: r.guests - 1 })}>−</button>
                    <output className="w-9 font-display text-3xl" aria-live="polite">{r.guests}</output>
                    <button type="button" className={step} aria-label="More guests" disabled={r.guests >= 20} onClick={() => set({ guests: r.guests + 1 })}>+</button>
                  </div>
                </div>
                <fieldset>
                  <legend className="mx-auto mb-3 font-semibold">Which functions?</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {ALL.map((n) => <label key={n} className={`${pill} last:odd:col-span-2`}><input type="checkbox" className="sr-only" checked={r.events.includes(n)} onChange={() => toggle(n)} /><Tick />{n}</label>)}
                  </div>
                </fieldset>
              </>
            )}
            <p id="reply-error" role="alert" className={error ? 'font-semibold text-crimson' : 'hidden'}>{error}</p>
            <button disabled={busy} className="h-14 cursor-pointer rounded-full bg-sindoor text-lg font-bold text-malai hover:bg-ink disabled:cursor-wait disabled:opacity-70">{busy ? 'Sending…' : 'Send my reply'}</button>
            {rsvp.replyBy && <p>Please reply by {rsvp.replyBy}</p>}
          </form>
        )}
      </div>
    </section>
  )
}
