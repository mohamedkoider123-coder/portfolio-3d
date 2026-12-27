import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// A 3D context can also die at runtime. Never leave the visitor locked behind it.
window.addEventListener('error', (event) => {
  const message = String((event && event.message) || '')
  if (!/webgl|three/i.test(message)) return
  document.body.classList.remove('is-locked')
  const intro = document.querySelector('.intro')
  if (intro) intro.classList.add('is-out')
})

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
