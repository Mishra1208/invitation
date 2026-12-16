# Wedding website

Run it: `npm run dev`. Build it: `npm run build` (output in `dist/`).

Everything to personalise is in `src/config.js`: names, parents, dates, venues,
venue addresses (Google Maps appears by itself), and the Google Sheet address for replies (steps in `google-sheet/HOW-TO.md`).

The first, longer version of the site is kept in `archive/version-1-src/`.

While no function has a date, `npm run dev` shows sample dates (`src/lib/sample.js`).
They never go into the built site. Each dated function gets its own calendar file,
`/calendar/<function>.ics`, made during the build.
