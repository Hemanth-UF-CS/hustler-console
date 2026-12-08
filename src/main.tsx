import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ensureDefaults } from './db/database'
import './index.css'
import App from './App.tsx'

void ensureDefaults()

// Older builds registered a worker at the app's Vite base URL.
if ('serviceWorker' in navigator) {
  const appScope = new URL(import.meta.env.BASE_URL, window.location.href).href
  void navigator.serviceWorker
    .getRegistration(appScope)
    .then((registration) => {
      if (registration?.scope === appScope) return registration.unregister()
      return undefined
    })
    .catch(() => undefined)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
