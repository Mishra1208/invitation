import { couple, functions } from '../config'

// Times in config are Indian time.
const utc = (iso) => new Date(`${iso.slice(0, 16)}:00+05:30`)
const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
const ends = (e) => (e.end ? utc(e.end) : new Date(+utc(e.start) + 3 * 36e5))
const title = (e) => `${e.name}: ${couple.bride} & ${couple.groom}`
const where = (e) => [e.venue, e.address].filter(Boolean).join(', ')

export const googleCal = (e) => `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: title(e), dates: `${stamp(utc(e.start))}/${stamp(ends(e))}`, location: where(e) })}`
export const outlookCal = (e) => `https://outlook.live.com/calendar/0/deeplink/compose?${new URLSearchParams({ path: '/calendar/action/compose', rru: 'addevent', subject: title(e), startdt: utc(e.start).toISOString(), enddt: ends(e).toISOString(), location: where(e) })}`

// Long lines must be folded at 75 bytes without cutting a Hindi letter in half.
const bytes = (s) => new TextEncoder().encode(s).length
const fold = (line) => {
  const out = ['']
  for (const ch of line) {
    if (bytes(out.at(-1) + ch) > 73) out.push(' ')
    out[out.length - 1] += ch
  }
  return out.join('\r\n')
}
const text = (s) => s.replace(/[\;,]/g, '\\$&').replace(/\n/g, '\\n')

// Standard calendar file: iPhone, iPad, Mac, Samsung Calendar, Outlook.
export function ics(id) {
  const e = functions[id]
  if (!e?.start) return ''
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding//Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    `UID:${id}-${e.start.slice(0, 10)}@wedding-invitation`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(utc(e.start))}`, `DTEND:${stamp(ends(e))}`,
    `SUMMARY:${text(title(e))}`, `LOCATION:${text(where(e))}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-P1D', `DESCRIPTION:${text(title(e))}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n'
}
export const icsIds = () => Object.keys(functions).filter((id) => functions[id].start)
