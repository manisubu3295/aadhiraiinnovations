// Server entry for scripts/prerender-site.js: renders one route of the public site to HTML.
import { text } from 'node:stream/consumers'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'

export { default as products } from './data/products.js'

export async function render(url) {
  globalThis.__jsonLd = []
  const { prelude } = await prerenderToNodeStream(
    <HelmetProvider>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
    { onError: (error) => { throw error }, progressiveChunkSize: Infinity },
  )
  return { html: await text(prelude), jsonLd: globalThis.__jsonLd }
}
