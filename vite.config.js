import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { ics, icsIds } from './src/lib/calendar.js'

// Writes a real /calendar/<function>.ics for each function that has a date.
// iPhones open a real file straight into Calendar; made-up links often fail there.
const calendarFiles = () => ({
  name: 'calendar-files',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const id = req.url.match(/^\/calendar\/(\w+)\.ics/)?.[1]
      if (!id) return next()
      const sample = await server.ssrLoadModule('/src/lib/sample.js')
      const body = sample && (await server.ssrLoadModule('/src/lib/calendar.js')).ics(id)
      if (!body) { res.statusCode = 404; return res.end() }
      res.setHeader('Content-Type', 'text/calendar; charset=utf-8')
      res.end(body)
    })
  },
  generateBundle() {
    for (const id of icsIds()) this.emitFile({ type: 'asset', fileName: `calendar/${id}.ics`, source: ics(id) })
  },
})

// host: lets phones on the same Wi-Fi open the site while it runs on this computer
export default defineConfig({ server: { host: true, port: 5180 }, plugins: [react(), tailwindcss(), calendarFiles()] })
