import { createRoot } from 'react-dom/client'
import '@fontsource/rozha-one/400.css'
import '@fontsource/great-vibes/400.css'
import '@fontsource/mukta/400.css'
import '@fontsource/mukta/600.css'
import '@fontsource/mukta/700.css'
import './index.css'
import './lib/sample'
import App from './App'

createRoot(document.getElementById('root')).render(<App />)
