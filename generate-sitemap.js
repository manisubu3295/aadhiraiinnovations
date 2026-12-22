/**
 * Sitemap Generation Script
 * Generates sitemap.xml for all pages including dynamic city pages
 * Run: node generate-sitemap.js
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { states } from './src/data/locationSlugs.js'
import { states as hrmStates } from './src/data/hrmLocationSlugs.js'
import { states as transportStates } from './src/data/transportLocationSlugs.js'
import { aiStates } from './src/data/aiCourseLocations.js'
import blogPosts from './src/data/blogPosts.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Must match the canonical domain used sitewide (index.html's default canonical/og:url and
// every SiteLayout.jsx SEO entry use www — a mismatched sitemap domain confuses search engines
// about which host is canonical).
const DOMAIN = 'https://www.aadhiraiinnovations.com'
const today = new Date().toISOString().split('T')[0]

// All static pages
const staticPages = [
  { path: '/', lastmod: today, priority: '1.0', changefreq: 'weekly' },
  { path: '/founder', lastmod: today, priority: '0.9', changefreq: 'monthly' },
  { path: '/solutions/pharmacy-software', lastmod: today, priority: '0.9', changefreq: 'monthly' },
  { path: '/solutions/erp-automation', lastmod: today, priority: '0.9', changefreq: 'monthly' },
  { path: '/products/medora-plus', lastmod: today, priority: '0.9', changefreq: 'monthly' },
  { path: '/products/medora-offline', lastmod: today, priority: '0.9', changefreq: 'monthly' },
  { path: '/about', lastmod: today, priority: '0.7', changefreq: 'monthly' },
  { path: '/services', lastmod: today, priority: '0.7', changefreq: 'monthly' },
  { path: '/pricing', lastmod: today, priority: '0.8', changefreq: 'monthly' },
  { path: '/case-studies', lastmod: today, priority: '0.7', changefreq: 'monthly' },
  { path: '/blog', lastmod: today, priority: '0.7', changefreq: 'weekly' },
  { path: '/resources', lastmod: today, priority: '0.6', changefreq: 'monthly' },
  { path: '/careers', lastmod: today, priority: '0.4', changefreq: 'monthly' },
  { path: '/contact', lastmod: today, priority: '0.7', changefreq: 'monthly' },
  { path: '/tools', lastmod: today, priority: '0.6', changefreq: 'monthly' },
  { path: '/privacy-policy', lastmod: today, priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-of-service', lastmod: today, priority: '0.3', changefreq: 'yearly' },
  { path: '/refund-policy', lastmod: today, priority: '0.3', changefreq: 'yearly' },
]

// Individual /tools/* pages — previously missing from the sitemap entirely.
const toolSlugs = [
  'gst-calculator',
  'amount-to-words',
  'emi-calculator',
  'docx-to-pdf-converter',
  'pdf-to-docx-converter',
  'pdf-editor',
  'json-formatter',
  'xml-formatter',
  'text-formatter',
  'json-to-xml',
  'xml-to-json',
  'qr-code-generator',
  'barcode-generator',
  'image-compressor',
  'password-generator',
  'unit-converter',
  'currency-converter',
  'percentage-calculator',
  'discount-calculator',
  'tds-calculator',
  'tax-simulator',
  'fd-calculator',
  'rd-calculator',
  'ppf-calculator',
  'gratuity-calculator',
  'retirement-calculator',
  'inflation-calculator',
  'rule-of-72-calculator',
  'break-even-calculator',
  'stamp-duty-calculator',
  'freelance-rate-calculator',
  'late-payment-interest-calculator',
  'bmi-calculator',
  'tip-calculator',
  'countdown-timer',
  'pomodoro-timer',
  'timezone-converter',
  'number-base-converter',
  'roman-numeral-converter',
  'morse-code-translator',
  'image-resizer',
  'image-format-converter',
  'random-picker',
  'bar-bending-schedule',
  'schema-markup-generator',
  'xml-sitemap-generator',
  'utm-link-builder',
  'keyword-density-checker',
  'title-tag-checker',
  'meta-description-checker',
  'readability-checker',
  'social-caption-checker',
  'yaml-json-converter',
  'markdown-html-converter',
  'html-formatter',
  'css-formatter',
  'js-formatter',
  'sql-formatter',
  'hash-generator',
  'csv-json-converter',
  'http-status-codes',
  'favicon-generator',
  'pdf-text-extractor',
  'ppt-to-pdf-converter',
  'excel-to-pdf-converter',
  'excel-csv-converter',
  'pdf-rotate',
  'pdf-signature',
  'concrete-volume-calculator',
  'concrete-mix-calculator',
  'cement-bags-calculator',
  'brick-calculator',
  'block-calculator',
  'plaster-calculator',
  'tile-calculator',
  'paint-calculator',
  'flooring-cost-calculator',
  'paver-block-calculator',
  'excavation-calculator',
  'waterproofing-calculator',
  'mortar-calculator',
  'tmt-steel-weight-calculator',
  'home-loan-eligibility-calculator',
  'rental-yield-calculator',
  'property-appreciation-calculator',
  'carpet-builtup-area-converter',
  'price-per-sqft-calculator',
  'property-tax-calculator',
  'brokerage-calculator',
  'rent-escalation-calculator',
  'rent-vs-buy-calculator',
  'down-payment-calculator',
  'ltv-calculator',
  'fsi-calculator',
  'land-area-unit-converter',
  'construction-cost-estimator',
  'staircase-calculator',
  'roof-pitch-calculator',
  'slope-gradient-calculator',
  'beam-depth-estimator',
  'column-size-estimator',
  'window-wall-ratio-calculator',
  'room-area-calculator',
  'construction-volume-converter',
  'curtain-fabric-calculator',
  'false-ceiling-calculator',
  'wallpaper-calculator',
  'modular-furniture-cost-estimator',
  'wall-putty-calculator',
  'skirting-calculator',
  'shuttering-calculator',
  'water-tank-calculator',
  'solar-panel-estimator',
  'borewell-cost-estimator',
  'property-document-checklist',
  'hsn-sac-lookup',
  'merge-pdf',
  'split-pdf',
  'image-to-pdf',
  'pdf-to-image',
  'age-calculator',
  'date-difference-calculator',
  'base64-encoder-decoder',
  'url-encoder-decoder',
  'timestamp-converter',
  'uuid-generator',
  'case-converter',
  'word-counter',
  'compound-interest-calculator',
  'simple-interest-calculator',
  'sip-calculator',
  'salary-ctc-calculator',
  'gstin-validator',
  'loan-comparison-calculator',
  'pdf-compressor',
  'watermark-pdf',
  'pdf-page-numbers',
  'jwt-decoder',
  'regex-tester',
  'text-diff-checker',
  'color-converter',
  'slug-generator',
  'cron-explainer',
  'lorem-ipsum-generator',
  'meta-tag-generator',
  'robots-txt-generator',
  'open-graph-preview',
]

const toolPages = toolSlugs.map(slug => ({
  path: `/tools/${slug}`,
  lastmod: today,
  priority: '0.6',
  changefreq: 'monthly',
}))

// Product pages (from products.js data) — 'medora-plus'/'medora-offline' deliberately excluded,
// already listed in staticPages above with a distinct priority; this was previously duplicated
// here. Slugs below must match the `route` field in src/data/products.js, not the `slug` field —
// several of these have historically drifted out of sync (fixed 2026-08).
// 'workforce-manager' deliberately excluded — that page now canonicalizes to /products/hr-inventory
// (HR & Inventory became the sole flagship HRM page), so it shouldn't self-list in the sitemap.
// 'decision-os', 'mouna-ai', 'school-os', 'crm', 'pharma-dist', 'passtrack', 'pos', 'voltage-iq'
// deliberately excluded (2026-08 audit) — these products have zero internal links anywhere on
// the site (no nav entry, no homepage tile), so sitemap-listing them was pure orphan-page SEO
// waste: indexed and crawlable with no internal PageRank flow and nowhere for a visitor who
// finds one via search to go next. Pages themselves stay live at /products/:slug for anyone with
// a direct link — see ProductPage.jsx's DEINDEXED_SLUGS for the matching noindex.
const productSlugs = [
  'billing',
  'hr-inventory',
  'transport-logistics',
  'clinic-pharmacy',
  'lab-management',
  'purchase-register',
  'moi-book',
]

const FLAGSHIP_PRODUCT_SLUGS = new Set(['hr-inventory', 'transport-logistics'])

const productPages = productSlugs.map(slug => ({
  path: `/products/${slug}`,
  lastmod: today,
  priority: FLAGSHIP_PRODUCT_SLUGS.has(slug) ? '0.9' : '0.8',
  changefreq: 'monthly'
}))

// Blog posts (from src/data/blogPosts.js) — kept in sync automatically since both the
// /blog index page and this sitemap read from the same source.
const blogPages = Object.keys(blogPosts).map(slug => ({
  path: `/blog/${slug}`,
  lastmod: today,
  priority: '0.5',
  changefreq: 'monthly',
}))

// National pharmacy-billing-software local SEO — hub -> state -> district. Slugs come from
// src/data/locationSlugs.js (a single source of truth shared with the routing/page-data layer),
// so this can never drift out of sync with what actually resolves at those URLs the way the old
// hand-maintained city list could.
const locationHubPage = [
  { path: '/pharmacy-billing-software', lastmod: today, priority: '0.9', changefreq: 'monthly' },
]

const statePages = states.map(({ stateSlug }) => ({
  path: `/pharmacy-billing-software/state/${stateSlug}`,
  lastmod: today,
  priority: '0.8',
  changefreq: 'monthly',
}))

const districtPages = states.flatMap(({ districts }) =>
  districts.map(({ slug }) => ({
    path: `/pharmacy-billing-software/${slug}`,
    lastmod: today,
    priority: '0.6',
    changefreq: 'monthly',
  }))
)

// National hrm-software local SEO — hub -> state -> district, same mechanics as the pharmacy
// tree above but a fully independent slug source (src/data/hrmLocationSlugs.js), since its
// curated cities/aliases don't necessarily match pharmacy's.
const hrmLocationHubPage = [
  { path: '/hrm-software', lastmod: today, priority: '0.9', changefreq: 'monthly' },
]

const hrmStatePages = hrmStates.map(({ stateSlug }) => ({
  path: `/hrm-software/state/${stateSlug}`,
  lastmod: today,
  priority: '0.8',
  changefreq: 'monthly',
}))

const hrmDistrictPages = hrmStates.flatMap(({ districts }) =>
  districts.map(({ slug }) => ({
    path: `/hrm-software/${slug}`,
    lastmod: today,
    priority: '0.6',
    changefreq: 'monthly',
  }))
)

// National transport-software local SEO — hub -> state -> district, same mechanics as the
// hrm-software tree above but a fully independent slug source (src/data/transportLocationSlugs.js),
// since its curated cities/aliases don't necessarily match hrm-software's.
const transportLocationHubPage = [
  { path: '/transport-software', lastmod: today, priority: '0.9', changefreq: 'monthly' },
]

const transportStatePages = transportStates.map(({ stateSlug }) => ({
  path: `/transport-software/state/${stateSlug}`,
  lastmod: today,
  priority: '0.8',
  changefreq: 'monthly',
}))

const transportDistrictPages = transportStates.flatMap(({ districts }) =>
  districts.map(({ slug }) => ({
    path: `/transport-software/${slug}`,
    lastmod: today,
    priority: '0.6',
    changefreq: 'monthly',
  }))
)

// E-learning: AI course (English + Tamil) and its state/district pages across India.
const aiCoursePages = [
  { path: '/ai-course', lastmod: today, priority: '0.9', changefreq: 'weekly' },
  { path: '/ai-course/tamil', lastmod: today, priority: '0.9', changefreq: 'weekly' },
  ...aiStates.map(({ stateSlug }) => ({ path: `/ai-course/state/${stateSlug}`, lastmod: today, priority: '0.7', changefreq: 'monthly' })),
  ...aiStates.flatMap(({ districts }) => districts.map(({ slug }) => ({ path: `/ai-course/${slug}`, lastmod: today, priority: '0.5', changefreq: 'monthly' }))),
]

// Combine all pages
const allPages = [
  ...staticPages, ...toolPages, ...productPages, ...blogPages,
  ...locationHubPage, ...statePages, ...districtPages,
  ...hrmLocationHubPage, ...hrmStatePages, ...hrmDistrictPages,
  ...transportLocationHubPage, ...transportStatePages, ...transportDistrictPages,
  ...aiCoursePages,
]

// Generate XML
const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>'
const xmlNamespace = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'

const urlEntries = allPages
  .map(page => `  <url>
    <loc>${DOMAIN}${page.path}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`)
  .join('\n')

const sitemap = `${xmlHeader}
${xmlNamespace}
${urlEntries}
</urlset>`

// Write to public directory
const outputPath = path.join(__dirname, 'public', 'sitemap.xml')
const publicDir = path.dirname(outputPath)

// Create public directory if it doesn't exist
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true })
}

fs.writeFileSync(outputPath, sitemap, 'utf8')
// `npm run build` runs vite first, which has already copied public/ into dist/, so also write the
// fresh sitemap into dist/ — otherwise the live site would keep serving the previous build's sitemap.
const distDir = path.join(path.dirname(publicDir), 'dist')
if (fs.existsSync(distDir)) fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8')

console.log(`✅ Sitemap generated successfully!`)
console.log(`📍 Location: public/sitemap.xml`)
console.log(`📊 Total URLs: ${allPages.length}`)
console.log(`   - Static pages: ${staticPages.length}`)
console.log(`   - Tool pages: ${toolPages.length}`)
console.log(`   - Product pages: ${productPages.length}`)
console.log(`   - Blog posts: ${blogPages.length}`)
console.log(`   - Location hub: ${locationHubPage.length}`)
console.log(`   - State pages: ${statePages.length}`)
console.log(`   - District pages: ${districtPages.length}`)
console.log(`   - HRM location hub: ${hrmLocationHubPage.length}`)
console.log(`   - HRM state pages: ${hrmStatePages.length}`)
console.log(`   - HRM district pages: ${hrmDistrictPages.length}`)
console.log(`   - Transport location hub: ${transportLocationHubPage.length}`)
console.log(`   - Transport state pages: ${transportStatePages.length}`)
console.log(`   - Transport district pages: ${transportDistrictPages.length}`)
