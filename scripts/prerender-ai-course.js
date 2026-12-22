// Runs after `vite build` (see package.json "build"). Writes a ready-made HTML file for every AI
// course page into dist/, e.g. dist/ai-course/madurai/index.html, with that page's title, meta,
// canonical, hreflang, JSON-LD and readable content inside #root. Vercel serves these files directly,
// so search engines and AI answer engines that do not run JavaScript see the real page; for people,
// React loads as usual and replaces the content with the interactive page.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { aiCoursePage, renderInto } from './aiCourseSeo.js'
import { aiStates } from '../src/data/aiCourseLocations.js'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const indexHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const paths = ['/ai-course', '/ai-course/tamil',
  ...aiStates.map((s) => `/ai-course/state/${s.stateSlug}`),
  ...aiStates.flatMap((s) => s.districts.map((d) => `/ai-course/${d.slug}`))]

let n = 0
for (const p of paths) {
  const pg = aiCoursePage(p)
  if (!pg) throw new Error(`No page content for ${p}`)
  const dir = path.join(dist, ...p.split('/').filter(Boolean))
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), renderInto(indexHtml, pg), 'utf8')
  n++
}
console.log(`✅ Pre-rendered ${n} AI course pages into dist/ai-course/`)
