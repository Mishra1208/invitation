import { weddingMonth } from '../config'

const fmt = (iso, o) => new Intl.DateTimeFormat('en-IN', o).format(new Date(iso))

export const dateText = (e) => (e.start ? fmt(e.start, { weekday: 'short', day: 'numeric', month: 'long' }) : e.dateLabel)
export const timeText = (e) => (e.start ? fmt(e.start, { hour: 'numeric', minute: '2-digit' }) : '')

// What Google Maps searches for: the exact pin if given, else venue name + address.
export const place = (e) => e.pin || (e.address ? `${e.venue}, ${e.address}` : '')
export const mapLink = (e) => e.mapUrl || (place(e) && `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: place(e) })}`)
export const mapEmbed = (e) => place(e) && `https://www.google.com/maps?${new URLSearchParams({ q: place(e), z: 15, output: 'embed' })}`
export const shortDate = (e) => (e.start ? `${fmt(e.start, { weekday: 'short', day: 'numeric', month: 'short' })}, ${timeText(e)}` : e.dateLabel)
export const weddingDateHindi = (e) => new Intl.DateTimeFormat('hi-IN', e.start ? { weekday: 'long', day: 'numeric', month: 'long', numberingSystem: 'latn' } : { month: 'long', year: 'numeric', numberingSystem: 'latn' }).format(new Date(e.start || weddingMonth))
