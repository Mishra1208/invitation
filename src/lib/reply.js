import { rsvp } from '../config'

// Remembers this guest's last reply on their own phone, so they can change it
// later and the sheet updates their row instead of adding a second one.
const KEY = 'wedding-reply'
export const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null } }
const keep = (r) => { try { localStorage.setItem(KEY, JSON.stringify(r)) } catch { /* private browsing */ } }
export const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('')

// Resolves only when the sheet itself confirms the row was written.
export async function sendReply(reply) {
  if (!rsvp.sheetUrl) throw new Error('not-connected')
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000)
  try {
    // text/plain keeps this a simple request, which Google Apps Script needs
    const res = await fetch(rsvp.sheetUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(reply), signal: stop.signal })
    if (!(await res.json()).ok) throw new Error('refused')
    keep(reply)
  } finally { clearTimeout(timer) }
}
