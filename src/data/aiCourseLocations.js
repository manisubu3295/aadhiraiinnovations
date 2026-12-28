// State and district pages for the AI course: /ai-course/state/:stateSlug and /ai-course/:city.
// Same slug rules as the other location trees (slugify + collision handling), but its own module so
// the course pages can never clash with the software pages. Content is generated per place with real
// local detail: the state's language, nearby districts, and everyday examples that use the place name.
// Plain JS (no JSX) so server.js and generate-sitemap.js can import it.
import indiaLocations from './indiaLocations.js'
import { cleanLocationName, slugify } from './transportLocationSlugs.js'
import { course, languageOf } from './aiCourse.js'

const seenState = new Set(), seenDistrict = new Set()
const unique = (base, extra, seen) => { const s = seen.has(base) ? `${base}-${extra}` : base; seen.add(s); return s }

export const aiStates = indiaLocations.map(({ state, districts }) => {
  const name = cleanLocationName(state)
  const stateSlug = unique(slugify(state), 'state', seenState)
  return {
    state: name,
    stateSlug,
    districts: districts.map((raw) => ({ district: cleanLocationName(raw), slug: unique(slugify(raw), stateSlug, seenDistrict) })),
  }
})
export const aiStateBySlug = new Map(aiStates.map((s) => [s.stateSlug, s]))
export const aiDistrictBySlug = new Map()
for (const s of aiStates) {
  s.districts.forEach((d, i) => {
    const near = s.districts.filter((_, j) => j !== i).slice(Math.max(0, i - 2), Math.max(0, i - 2) + 3).map((x) => x.district)
    aiDistrictBySlug.set(d.slug, { ...d, state: s.state, stateSlug: s.stateSlug, near })
  })
}

// Small deterministic hash so each place gets a stable but different mix of examples.
const hash = (str) => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
const pick = (arr, seed, n) => { const out = [], a = [...arr]; let s = seed; while (out.length < n && a.length) { s = (s * 1103515245 + 12345) >>> 0; out.push(a.splice(s % a.length, 1)[0]) } return out }

const LOCAL_USES = [
  (p, l) => ({ who: 'Shop owner', task: `Write a festival offer message for my textile shop in ${p}, in ${l} and English, for WhatsApp.` }),
  (p) => ({ who: 'College student', task: `Make a 4-week study plan for my semester exams at a college in ${p}. I can study 2 hours a day.` }),
  (p) => ({ who: 'Medical shop', task: `Write a polite reminder to customers in ${p} that our pharmacy now delivers medicines at home.` }),
  (p, l) => ({ who: 'Tuition teacher', task: `Make 10 simple questions on fractions for Class 6 students in ${p}, with answers, in ${l}.` }),
  (p) => ({ who: 'Farmer', task: `Explain this crop insurance form in simple words. I farm in ${p}. Do not guess anything that is not in the form.` }),
  (p) => ({ who: 'Job seeker', task: `Turn my experience into 5 resume points for a sales job in ${p}. Do not add skills I did not mention.` }),
  (p) => ({ who: 'Mobile shop', task: `Compare two phones for a customer in ${p} who wants a good camera under ₹15,000, in a simple table.` }),
  (p, l) => ({ who: 'Parent', task: `Is this "send money now" message a scam? Explain in ${l}. If you are not sure, say so.` }),
  (p) => ({ who: 'Office staff', task: `Summarise this 6-page circular for my team in ${p} in 5 bullet points.` }),
  (p) => ({ who: 'Bakery or hotel', task: `Write a short reply to a 3-star Google review of our restaurant in ${p}. Be polite, no excuses.` }),
]

function placeContent(place, state, seed, near = []) {
  const lang = languageOf(state)
  const tamil = state === 'Tamil Nadu' || state === 'Puducherry'
  const hindi = !tamil && /Hindi/.test(lang)
  const own = tamil ? 'Tamil' : hindi ? 'Hindi' : null
  const uses = pick(LOCAL_USES, seed, 3).map((f) => f(place, lang === 'your language' ? 'English' : lang.split(/,| and /)[0].trim()))
  return {
    lang,
    tamil,
    hindi,
    own,
    uses,
    near,
    intro: own
      ? `Learn how AI works and how to use it well, in ${own} or English, from anywhere in ${place}. ${course.lessons} short lessons with live AI practice, made for people who do not write code.`
      : `Learn how AI works and how to use it well, from anywhere in ${place}. ${course.lessons} short lessons in simple English, Tamil, Hindi or Chinese, with live AI practice you can do in ${lang} too.`,
    langNote: own
      ? `Every lesson, game, quiz and the AI guide are available in ${own}. Switch between ${own}, English and the other course languages any time.`
      : `The lessons are in simple English, Tamil, Hindi and Chinese. During live practice you can ask the AI in ${lang}, and the course shows you how to get good answers in your own language.`,
  }
}

export function buildAiStatePage(s) {
  const c = placeContent(s.state, s.state, hash(s.stateSlug), s.districts.slice(0, 6).map((d) => d.district))
  return {
    ...c,
    place: s.state,
    state: s.state,
    path: `/ai-course/state/${s.stateSlug}`,
    title: `AI Course Online in ${s.state} for Beginners${c.own ? `, in ${c.own} & English` : ''}, ₹${course.priceINR} | Aadhirai Innovations`,
    description: `Learn AI online in ${s.state}: how ChatGPT and Gemini work, how to write good prompts and check AI answers. ${course.lessons} lessons, live AI practice, certificate. ₹${course.priceINR} for 1 year. Two lessons free.`,
    h1: `Learn AI online in ${s.state}`,
  }
}

export function buildAiDistrictPage(d) {
  const c = placeContent(d.district, d.state, hash(d.slug), d.near)
  return {
    ...c,
    place: d.district,
    state: d.state,
    stateSlug: d.stateSlug,
    path: `/ai-course/${d.slug}`,
    title: `AI Course in ${d.district}, ${d.state}: Learn AI Online for ₹${course.priceINR}`,
    description: `Online AI course for beginners in ${d.district}, ${d.state}. Learn how AI works, write better prompts and use ChatGPT and Gemini for study, work and business. ${c.own ? `${c.own} and English. ` : ''}Certificate included. ₹${course.priceINR} for 1 year.`,
    h1: `Learn AI online in ${d.district}`,
  }
}
