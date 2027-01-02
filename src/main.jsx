import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import './business-tools/inline-document-builder.css'
import App from './App.jsx'

// The built HTML carries the page's head tags for crawlers (marked data-seo). React renders its own,
// so drop the static ones to avoid two titles and two canonicals. Admin and portal set none.
if (!/^\/(admin|portal)(\/|$)/.test(window.location.pathname)) {
  document.head.querySelectorAll('[data-seo]').forEach((tag) => tag.remove())
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
