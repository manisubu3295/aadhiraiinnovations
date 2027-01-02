// Pre-rendered HTML for the AI course pages (written into dist/ at build time by prerender-ai-course.js) (/ai-course, /ai-course/tamil, /ai-course/state/:s,
// /ai-course/:city). The website is a client-rendered React app, so crawlers that do not run
// JavaScript (most AI answer engines: GPTBot, PerplexityBot, ClaudeBot) would otherwise see the
// homepage's tags and an empty page. Here we put the right title, description, canonical, hreflang
// and JSON-LD into <head>, and readable course content into #root. React's createRoot replaces
// #root on load, and the injected head tags carry data-ssr; the page removes them once React has added its own,
// so people see exactly the same page as before.
import { course, offerNote, keyFacts, modules, faqs, keyFactsTa, modulesTa, faqsTa, courseSchema, breadcrumbSchema, SITE, COURSE_PATH } from '../src/data/aiCourse.js'
import { aiStates, aiStateBySlug, aiDistrictBySlug, buildAiStatePage, buildAiDistrictPage } from '../src/data/aiCourseLocations.js'

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const ld = (o) => `<script type="application/ld+json" data-ssr="1">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`
const li = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`

function page({ lang = 'en', title, description, canonical, alternates = [], schemas = [], body }) {
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" data-ssr="1" />`,
    `<link rel="canonical" href="${esc(canonical)}" data-ssr="1" />`,
    ...alternates.map(([hl, href]) => `<link rel="alternate" hreflang="${hl}" href="${esc(href)}" data-ssr="1" />`),
    `<meta property="og:title" content="${esc(title)}" data-ssr="1" />`,
    `<meta property="og:description" content="${esc(description)}" data-ssr="1" />`,
    `<meta property="og:url" content="${esc(canonical)}" data-ssr="1" />`,
    `<meta property="og:locale" content="${lang === 'ta' ? 'ta_IN' : 'en_IN'}" data-ssr="1" />`,
    `<meta name="twitter:title" content="${esc(title)}" data-ssr="1" />`,
    `<meta name="twitter:description" content="${esc(description)}" data-ssr="1" />`,
    ...schemas.map(ld),
  ].join('\n    ')
  return { lang, head, body }
}

const hreflang = [['en-IN', `${SITE}${COURSE_PATH}`], ['ta-IN', `${SITE}${COURSE_PATH}/tamil`], ['x-default', `${SITE}${COURSE_PATH}`]]

function mainPage(ta) {
  const url = `${SITE}${COURSE_PATH}${ta ? '/tamil' : ''}`
  const F = ta ? keyFactsTa : keyFacts, M = ta ? modulesTa : modules, Q = ta ? faqsTa : faqs
  const title = ta ? `தமிழில் AI கற்றுக்கொள்ளுங்கள்: ஆரம்பநிலையாளர்களுக்கான AI பாடநெறி, ₹${course.priceINR} | Aadhirai Innovations`
    : `AI Course for Beginners in India (English, Tamil, Hindi, Chinese), ₹${course.priceINR} | The Guessing Machine`
  const description = ta ? `AI எப்படி வேலை செய்கிறது, ChatGPT, Gemini-ஐ எப்படிச் சரியாகப் பயன்படுத்துவது என்று தமிழில் கற்றுக்கொள்ளுங்கள். 20 சிறு பாடங்கள், நேரடி AI பயிற்சி, சான்றிதழ். 1 வருடத்துக்கு ₹${course.priceINR}.`
    : `Learn how AI works and how to use ChatGPT, Gemini and other AI tools well. ${course.lessons} short lessons with live AI practice, games and a verifiable certificate, in English, Tamil, Hindi and Chinese. ₹${course.priceINR} for 1 year. Two lessons free.`
  const body = `<article>
<h1>${esc(ta ? 'AI எப்படி வேலை செய்கிறது? தமிழில், எளிய வார்த்தைகளில் கற்றுக்கொள்ளுங்கள்.' : 'Understand how AI really works. Then use it well.')}</h1>
<p>${esc(course.oneLine)}</p>
<p><a href="${course.trialUrl}">${ta ? 'இரண்டு பாடங்கள் இலவசம்' : 'Try two lessons free'}</a> · <a href="${course.buyUrl}">${ta ? `₹${course.priceINR}-க்கு முழு பாடநெறி` : `Get the full course for ₹${course.priceINR}`}</a></p>
<h2>${ta ? 'நீங்கள் புரிந்துகொள்வது' : 'What you will understand'}</h2>${li(F.map(esc))}
<h2>${ta ? '20 பாடங்களில் என்ன கற்பீர்கள்' : `What you learn in ${course.lessons} lessons`}</h2>
<ol>${M.map((m) => `<li><strong>${esc(m.title)}</strong>: ${esc(m.sum)}</li>`).join('')}</ol>
<h2>${ta ? 'மக்கள் கேட்கும் கேள்விகள்' : 'Questions people ask'}</h2>
${Q.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('\n')}
<h2>${ta ? 'இந்தியாவின் எந்த இடத்திலிருந்தும் கற்கலாம்' : 'Learn from anywhere in India'}</h2>
${li(aiStates.map((s) => `<a href="${COURSE_PATH}/state/${s.stateSlug}">${esc(s.state)}</a>`))}
<p><a href="https://learn.aadhiraiinnovations.com/">${ta ? 'எங்கள் எல்லாப் பாடநெறிகளையும் பாருங்கள்' : 'See all our courses'}</a></p>
<p><a href="${COURSE_PATH}${ta ? '' : '/tamil'}">${ta ? 'Read this page in English' : 'இந்தப் பக்கத்தைத் தமிழில் படிக்க'}</a></p>
</article>`
  return page({
    lang: ta ? 'ta' : 'en', title, description, canonical: url, alternates: hreflang,
    schemas: [...courseSchema(url, { lang: ta ? 'ta' : 'en' }), breadcrumbSchema([{ name: 'Home', url: `${SITE}/` }, { name: 'AI course', url: `${SITE}${COURSE_PATH}` }, ...(ta ? [{ name: 'தமிழில்', url }] : [])])],
    body,
  })
}

function placePage(data, crumbs, links, linksTitle) {
  const url = `${SITE}${data.path}`
  const area = data.place === data.state ? { '@type': 'State', name: data.state } : { '@type': 'City', name: data.place, containedInPlace: { '@type': 'State', name: data.state } }
  const body = `<article>
<p>${crumbs.map((c) => `<a href="${c.url.replace(SITE, '') || '/'}">${esc(c.name)}</a>`).join(' / ')}</p>
<h1>${esc(data.h1)}</h1>
<p>${esc(data.intro)}</p>
<p><a href="${course.trialUrl}">Try two lessons free</a> · <a href="${COURSE_PATH}">About the course</a> · <a href="https://learn.aadhiraiinnovations.com/">All courses</a></p>
<h2>How people in ${esc(data.place)} can use AI, the right way</h2>
${li(data.uses.map((u) => `<strong>${esc(u.who)}</strong>: “${esc(u.task)}”`))}
<h2>Your language</h2><p>${esc(data.langNote)}</p>
<h2>₹${course.priceINR} for one year</h2><p>All ${course.lessons} lessons, live AI practice, 50 ready prompts and a certificate you can verify online. ${offerNote}</p>
<h2>What you learn</h2>${li(modules.slice(0, 8).map((m) => `<strong>${esc(m.title)}</strong>: ${esc(m.sum)}`))}
<h2>${esc(linksTitle)}</h2>${li(links.map((l) => `<a href="${l.to}">${esc(l.label)}</a>`))}
</article>`
  return page({ title: data.title, description: data.description, canonical: url, schemas: [courseSchema(url, { area })[0], breadcrumbSchema(crumbs)], body })
}

// Returns { lang, head, body } for a course path, or null for any other path / unknown place.
export function aiCoursePage(pathname) {
  const p = pathname.replace(/\/+$/, '') || '/'
  if (p === COURSE_PATH) return mainPage(false)
  if (p === `${COURSE_PATH}/tamil`) return mainPage(true)
  let m = p.match(/^\/ai-course\/state\/([a-z0-9-]+)$/)
  if (m) {
    const s = aiStateBySlug.get(m[1]); if (!s) return null
    const data = buildAiStatePage(s)
    return placePage(data, [{ name: 'Home', url: `${SITE}/` }, { name: 'AI course', url: `${SITE}${COURSE_PATH}` }, { name: s.state, url: `${SITE}${data.path}` }],
      s.districts.map((d) => ({ to: `${COURSE_PATH}/${d.slug}`, label: d.district })), `AI course in districts of ${s.state}`)
  }
  m = p.match(/^\/ai-course\/([a-z0-9-]+)$/)
  if (m) {
    const d = aiDistrictBySlug.get(m[1]); if (!d) return null
    const data = buildAiDistrictPage(d), st = aiStateBySlug.get(d.stateSlug)
    return placePage(data, [{ name: 'Home', url: `${SITE}/` }, { name: 'AI course', url: `${SITE}${COURSE_PATH}` }, { name: d.state, url: `${SITE}${COURSE_PATH}/state/${d.stateSlug}` }, { name: d.district, url: `${SITE}${data.path}` }],
      st.districts.filter((x) => x.slug !== d.slug).slice(0, 24).map((x) => ({ to: `${COURSE_PATH}/${x.slug}`, label: x.district })), `More districts in ${d.state}`)
  }
  return null
}

// Puts a page's head tags and body into the built index.html, replacing the homepage defaults.
export function renderInto(indexHtml, pg) {
  let html = indexHtml
    .replace(/<title[^>]*>[\s\S]*?<\/title>/, '')
    .replace(/<meta[^>]*?\sname="description"[\s\S]*?\/>/, '')
    .replace(/<link[^>]*?rel="canonical"[^>]*>/, '')
    .replace(/<meta[^>]*?\sproperty="og:(url|title|description|locale)"[\s\S]*?\/>/g, '')
    .replace(/<meta[^>]*?\sname="twitter:(title|description)"[\s\S]*?\/>/g, '')
    .replace('</head>', `    ${pg.head}\n  </head>`)
    .replace(/<div id="root">\s*<\/div>/, `<div id="root">${pg.body}</div>`)
  if (pg.lang === 'ta') html = html.replace('<html lang="en">', '<html lang="ta">')
  return html
}
