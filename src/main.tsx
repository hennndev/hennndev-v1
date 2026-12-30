import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource/caveat/latin-500.css'
import './styles.css'
import App from './App'
import './scroll.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
