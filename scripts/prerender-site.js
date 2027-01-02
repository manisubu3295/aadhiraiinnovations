// Runs after `vite build` and the sitemap (see package.json "build"). Writes a ready-made HTML file
// for every public page into dist/, with that page's own title, description, canonical, structured
// data and content, so search engines and AI answer engines that do not run JavaScript see the real
// page. People get the same file and React then takes over. The AI course pages are written by
// scripts/prerender-ai-course.js.
import fs from 'fs'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ORIGIN = 'https://www.aadhiraiinnovations.com'
const { render, products } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')))

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const dropCanonical = (html) => html.replace(/<link[^>]*rel="canonical"[^>]*>/, '')
// The plain shell, for the parts that are not pre-rendered (admin, client portal, forum threads).
fs.writeFileSync(path.join(dist, 'app.html'), dropCanonical(template), 'utf8')

const sitemapPaths = [...fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(ORIGIN, '') || '/')
  .filter((p) => !p.startsWith('/ai-course'))

// Pages that work by direct link but are not in the sitemap.
const unlisted = [...new Set([...products.flatMap((p) => [p.route, `/products/${p.slug}`]), '/products/pos-system', '/forum'])]
  .filter((p) => !sitemapPaths.includes(p))

// Head tags as React writes them, pulled out of the body so each appears once (the last one wins).
const HEAD_TAG = /<title[^>]*>[\s\S]*?<\/title>|<meta\s[^>]*>|<link\s[^>]*rel="canonical"[^>]*>/g
const keyOf = (tag) => (tag.startsWith('<title') ? 'title'
  : tag.startsWith('<link') ? 'canonical'
  : tag.match(/\s(?:name|property)="([^"]+)"/)?.[1])

const jsonLdTag = (data) => `<script type="application/ld+json" data-seo>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
const plain = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')

const SECTIONS = {
  blog: 'Blog', 'pharmacy-billing-software': 'Pharmacy Billing Software',
  'hrm-software': 'HRM Software', 'transport-software': 'Transport Software',
}

function breadcrumbs(p, title) {
  const [section, ...rest] = p.split('/').filter(Boolean)
  const trail = [['Home', `${ORIGIN}/`]]
  if (SECTIONS[section] && rest.length) trail.push([SECTIONS[section], `${ORIGIN}/${section}`])
  trail.push([plain(title).split(/ [|—] /)[0], `${ORIGIN}${p}`])
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
}

const problems = []
const titles = new Map()

for (const p of [...sitemapPaths, ...unlisted, '/404']) {
  const { html, jsonLd } = await render(p)
  const listed = sitemapPaths.includes(p)

  const tags = new Map()
  const body = html
    .replace(HEAD_TAG, (tag) => {
      const key = keyOf(tag)
      if (!key) return tag
      tags.set(key, tag)
      return ''
    })
    // Scroll animations start hidden; show the content until React takes over.
    .replace(/style="([^"]*)"/g, (_, css) => `style="${css.replace(/(^|;)opacity:0(?=;|$)/g, '$1').replace(/(^|;)transform:translate[^;]*/g, '$1')}"`)

  const title = tags.get('title')?.replace(/<\/?title[^>]*>/g, '')
  if (!title) problems.push(`${p}: no title`)
  if (listed) {
    if (!tags.has('canonical')) problems.push(`${p}: no canonical`)
    if (!tags.has('description')) problems.push(`${p}: no description`)
    if (!/<h1[\s>]/.test(body)) problems.push(`${p}: no h1`)
    // A page that points its canonical elsewhere is an alias and may share that page's title.
    if (tags.get('canonical')?.includes(`href="${ORIGIN}${p === '/' ? '/' : p}"`)) titles.set(title, [...(titles.get(title) ?? []), p])
  }

  // Direct-link-only pages stay out of search results unless they point to a listed page.
  const canonicalPath = tags.get('canonical')?.match(/href="([^"]+)"/)?.[1].replace(ORIGIN, '')
  if (p === '/404' || (!listed && p !== '/forum' && !sitemapPaths.includes(canonicalPath))) {
    tags.set('robots', '<meta name="robots" content="noindex, follow"/>')
  }
  if (p === '/404') tags.delete('canonical')

  let page = p === '/404' ? dropCanonical(template) : template
  for (const key of tags.keys()) {
    if (key === 'title') page = page.replace(/<title[^>]*>[\s\S]*?<\/title>/, '')
    else if (key === 'canonical') page = dropCanonical(page)
    else page = page.replace(new RegExp(`<meta[^>]*?\\s(?:name|property)="${key}"[^>]*>`), '')
  }

  const head = [...tags.values()].map((tag) => tag.replace(/^<(title|meta|link)/, '<$1 data-seo'))
  const schemas = p === '/' || p === '/404' || !title ? jsonLd : [...jsonLd, breadcrumbs(p, title)]
  page = page
    .replace('</head>', () => `    ${[...head, ...schemas.map(jsonLdTag)].join('\n    ')}\n  </head>`)
    .replace(/<div id="root">\s*<\/div>/, () => `<div id="root">${body}</div>`)

  const file = p === '/404' ? path.join(dist, '404.html') : path.join(dist, ...p.split('/').filter(Boolean), 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page, 'utf8')
}

for (const [title, pages] of titles) if (pages.length > 1) problems.push(`same title "${title}" on ${pages.join(', ')}`)
console.log(`✅ Pre-rendered ${sitemapPaths.length + unlisted.length} pages into dist/`)
if (problems.length) console.warn(`⚠ ${problems.length} SEO problems:\n  ${problems.slice(0, 40).join('\n  ')}`)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
