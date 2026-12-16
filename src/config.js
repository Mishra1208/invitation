// ─────────────────────────────────────────────────────────────
//  EVERYTHING YOU NEED TO PERSONALISE THE SITE IS IN THIS FILE
// ─────────────────────────────────────────────────────────────

// "Dulhan" and "Dulha" (bride and groom) are placeholders for the real names.
export const couple = {
  bride: 'Dulhan',
  groom: 'Dulha',
  brideParents: '', // e.g. 'Daughter of Smt. … & Shri …' (hidden while empty)
  groomParents: '', // e.g. 'Son of Smt. … & Shri …'
  city: '',         // e.g. 'Lucknow' (hidden while empty)
}

// start / end → '2027-02-14T18:00' once fixed. Leave '' until then.
// dateLabel   → what guests read while start is empty.
// venue       → name of the place, e.g. 'Shri Ram Marriage Hall'
// address     → full address. The Google map and buttons appear by themselves once this is filled.
// pin         → optional: exact spot as 'latitude,longitude' if Google finds the wrong place.
// mapUrl      → optional: your own Google Maps share link for the button.
export const functions = {
  engagement: { name: 'Engagement', hindi: 'सगाई', start: '', end: '', dateLabel: 'February 2027', venue: 'Venue to be announced', address: '', pin: '', mapUrl: '' },
  haldi: { name: 'Haldi', hindi: 'हल्दी', start: '', end: '', dateLabel: 'February 2027', venue: 'Venue to be announced', address: '', pin: '', mapUrl: '' },
  mehndi: { name: 'Mehndi', hindi: 'मेहंदी', start: '', end: '', dateLabel: 'February 2027', venue: 'Venue to be announced', address: '', pin: '', mapUrl: '' },
  wedding: { name: 'Wedding', hindi: 'शुभ विवाह', start: '', end: '', dateLabel: 'March 2027', venue: 'Venue to be announced', address: '', pin: '', mapUrl: '' },
  reception: { name: 'Reception', hindi: 'स्वागत समारोह', start: '', end: '', dateLabel: 'March 2027', venue: 'Venue to be announced', address: '', pin: '', mapUrl: '' },
}

// Month shown on the calendar until the wedding date is filled in.
export const weddingMonth = '2027-03-01T00:00'

// Guest replies are saved to your Google Sheet. Paste the web app address from
// Google Apps Script here (ends in /exec). Steps: google-sheet/HOW-TO.md
// replyBy is optional, e.g. '10 February'.
export const rsvp = { sheetUrl: 'https://script.google.com/macros/s/AKfycbwh8nwK1RxBZYFLmvKtFgypYe4YDZWFUtEFZmBLI7JW7x_jwfq4-8RFiejpoNA-Ttk/exec', replyBy: '' }
