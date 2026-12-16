import { functions } from '../config'

// While no real date is filled in, the site on your own computer shows sample
// dates so the calendar can be seen working. Never included in the built site.
const SAMPLE = { engagement: '2027-02-14T18:00', mehndi: '2027-02-26T17:00', haldi: '2027-02-27T10:00', wedding: '2027-03-06T19:00', reception: '2027-03-08T19:00' }
export const isSample = import.meta.env.DEV && Object.values(functions).every((e) => !e.start)
if (isSample) for (const id in SAMPLE) if (functions[id]) functions[id].start = SAMPLE[id]
