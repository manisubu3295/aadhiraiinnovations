import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, PlayCircle, MapPin, CheckCircle2, MessageSquareText } from 'lucide-react'
import Container from '../components/ui/Container'
import { course, modules, offerNote, courseSchema, breadcrumbSchema, SITE, COURSE_PATH } from '../data/aiCourse.js'
import { aiStateBySlug, aiDistrictBySlug, buildAiStatePage, buildAiDistrictPage } from '../data/aiCourseLocations.js'
import { useNoIndex } from '../hooks/useNoIndex.js'
import { useDropServerHead } from '../hooks/useDropServerHead.js'

function NotFound({ what }) {
  useNoIndex(true)
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white px-6 text-center">
      <div>
        <h1 className="text-3xl font-bold text-[#0B1F3A]">Page not found</h1>
        <p className="mt-3 text-slate-600">We could not find the AI course page for {what}.</p>
        <Link to={COURSE_PATH} className="mt-6 inline-block font-semibold text-[#1E5753] underline">See the AI course</Link>
      </div>
    </div>
  )
}

function LocationBody({ data, crumbs, links, linksTitle }) {
  useDropServerHead()
  const url = `${SITE}${data.path}`
  const area = data.place === data.state
    ? { '@type': 'State', name: data.state, containedInPlace: { '@type': 'Country', name: 'India' } }
    : { '@type': 'City', name: data.place, containedInPlace: { '@type': 'State', name: data.state } }
  return (
    <article className="bg-white">
      <Helmet>
        <title>{data.title}</title>
        <meta name="description" content={data.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={data.title} />
        <meta property="og:description" content={data.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={data.title} />
        <meta name="twitter:description" content={data.description} />
        <script type="application/ld+json">{JSON.stringify(courseSchema(url, { area })[0])}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema(crumbs))}</script>
      </Helmet>

      <section className="border-b border-slate-100 bg-gradient-to-br from-[#F4F7FB] to-white py-14 md:py-20">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
            {crumbs.map((c, i) => (
              <span key={c.url} className="inline-flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < crumbs.length - 1 ? <Link className="hover:text-[#0B1F3A]" to={c.url.replace(SITE, '')}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
              </span>
            ))}
          </nav>
          <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5753]"><MapPin className="h-4 w-4" />{data.place === data.state ? data.state : `${data.place}, ${data.state}`} · Online</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#0B1F3A] sm:text-5xl">{data.h1}</h1>
          <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.8] text-slate-600">{data.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={course.trialUrl} className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-7 py-4 font-semibold text-white hover:bg-[#173762]"><PlayCircle className="h-5 w-5" />Try two lessons free</a>
            <Link to={COURSE_PATH} className="inline-flex items-center gap-2 rounded-lg border-2 border-[#C9A45C] px-7 py-4 font-semibold text-[#0B1F3A] hover:bg-[#FBF6EA]">About the course <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-100 py-14">
        <Container>
          <h2 className="text-2xl font-semibold text-[#0B1F3A]">How people in {data.place} can use AI, the right way</h2>
          <p className="mt-3 max-w-[62ch] text-slate-600">Three real examples written with the course's Role, Task, Limits rule. You learn to write prompts like these in lesson 5.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {data.uses.map((u) => (
              <div key={u.who} className="rounded-xl border border-slate-200 p-5">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E5753]"><MessageSquareText className="h-4 w-4" />{u.who}</p>
                <p className="mt-3 text-[15px] leading-[1.7] text-slate-700">“{u.task}”</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-100 bg-slate-50 py-14">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-[#0B1F3A]">Your language</h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-slate-600">{data.langNote}</p>
              <h2 className="mt-10 text-2xl font-semibold text-[#0B1F3A]">₹{course.priceINR} for one year</h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-slate-600">All {course.lessons} lessons, live AI practice, 50 ready prompts and a certificate you can verify online and add to LinkedIn. Pay by UPI, card or net banking. Learn on your phone from anywhere in {data.place}.</p>
              {offerNote && <p className="mt-3 text-[15px] font-semibold text-[#8E2F2A]">{offerNote}</p>}
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-[#0B1F3A]">What you learn</h2>
              <ul className="mt-4 space-y-2">
                {modules.slice(0, 8).map((m) => (
                  <li key={m.n} className="flex gap-2 text-[15px] text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5753]" /><span><b className="font-semibold text-[#0B1F3A]">{m.title}:</b> {m.sum}</span></li>
                ))}
              </ul>
              <Link to={`${COURSE_PATH}#lessons`} className="mt-4 inline-block text-sm font-semibold text-[#1E5753] underline">See all {course.lessons} lessons</Link>
            </div>
          </div>
        </Container>
      </section>

      {links.length > 0 && (
        <section className="py-14">
          <Container>
            <h2 className="text-xl font-semibold text-[#0B1F3A]">{linksTitle}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {links.map((l) => (
                <li key={l.to}><Link to={l.to} className="inline-flex rounded-full border border-slate-200 px-3.5 py-1.5 text-sm text-slate-700 hover:border-[#0B1F3A] hover:text-[#0B1F3A]">{l.label}</Link></li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </article>
  )
}

export function AiCourseStatePage() {
  const { stateSlug } = useParams()
  const s = aiStateBySlug.get(String(stateSlug).toLowerCase())
  if (!s) return <NotFound what={stateSlug} />
  const data = buildAiStatePage(s)
  return (
    <LocationBody
      data={data}
      crumbs={[{ name: 'Home', url: `${SITE}/` }, { name: 'AI course', url: `${SITE}${COURSE_PATH}` }, { name: s.state, url: `${SITE}${data.path}` }]}
      linksTitle={`AI course in districts of ${s.state}`}
      links={s.districts.map((d) => ({ to: `${COURSE_PATH}/${d.slug}`, label: d.district }))}
    />
  )
}

export function AiCourseDistrictPage() {
  const { city } = useParams()
  const d = aiDistrictBySlug.get(String(city).toLowerCase())
  if (!d) return <NotFound what={city} />
  const data = buildAiDistrictPage(d)
  const st = aiStateBySlug.get(d.stateSlug)
  return (
    <LocationBody
      data={data}
      crumbs={[{ name: 'Home', url: `${SITE}/` }, { name: 'AI course', url: `${SITE}${COURSE_PATH}` }, { name: d.state, url: `${SITE}${COURSE_PATH}/state/${d.stateSlug}` }, { name: d.district, url: `${SITE}${data.path}` }]}
      linksTitle={`More districts in ${d.state}`}
      links={st.districts.filter((x) => x.slug !== d.slug).slice(0, 24).map((x) => ({ to: `${COURSE_PATH}/${x.slug}`, label: x.district }))}
    />
  )
}
