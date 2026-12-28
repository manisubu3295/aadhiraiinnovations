import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, PlayCircle, CheckCircle2, Languages, Award, Smartphone, MapPin } from 'lucide-react'
import Container from '../components/ui/Container'
import { course, keyFacts, modules, steps, audiences, faqs, keyFactsTa, modulesTa, stepsTa, audiencesTa, faqsTa, offerOn, offerNote, offerNoteTa, courseSchema, breadcrumbSchema, SITE, COURSE_PATH } from '../data/aiCourse.js'
import { aiStates } from '../data/aiCourseLocations.js'
import { useDropServerHead } from '../hooks/useDropServerHead.js'

// Tamil version of the page copy. Course facts (lessons, price) come from aiCourse.js either way.
const TA = {
  title: `தமிழில் AI கற்றுக்கொள்ளுங்கள்: ஆரம்பநிலையாளர்களுக்கான AI பாடநெறி, ₹${course.priceINR} | Aadhirai Innovations`,
  description: `AI எப்படி வேலை செய்கிறது, ChatGPT, Gemini-ஐ எப்படிச் சரியாகப் பயன்படுத்துவது என்று தமிழில் கற்றுக்கொள்ளுங்கள். 20 சிறு பாடங்கள், நேரடி AI பயிற்சி, சான்றிதழ். 1 வருடத்துக்கு ₹${course.priceINR}.`,
  eyebrow: 'ஆன்லைன் AI பாடநெறி · தமிழ் & ஆங்கிலம்',
  h1: 'AI எப்படி வேலை செய்கிறது? தமிழில், எளிய வார்த்தைகளில் கற்றுக்கொள்ளுங்கள்.',
  lead: 'ChatGPT, Gemini போன்ற AI உண்மையில் சிந்திப்பதில்லை; அடுத்த வார்த்தையை ஊகிக்கிறது. இதைப் புரிந்தால் AI-யை நம்பிக்கையுடன், பாதுகாப்பாகப் பயன்படுத்தலாம். கோடிங் தேவையில்லை, போன் போதும்.',
  try: 'இரண்டு பாடங்கள் இலவசம்', buy: `₹${course.priceINR}-க்கு முழு பாடநெறி`, facts: ['20 பாடங்கள்', 'சுமார் 4 மணி நேரம்', 'தமிழ் & ஆங்கிலம்', 'சரிபார்க்கக்கூடிய சான்றிதழ்'],
  rule: 'ஒவ்வொரு ப்ராம்ப்டுக்கும் மூன்று பகுதிகள்: பங்கு (Role), வேலை (Task), வரம்பு (Limits).',
  lessonsH: '20 பாடங்களில் என்ன கற்பீர்கள்', enLink: 'Read this page in English',
  understandH: 'நீங்கள் புரிந்துகொள்வது', ruleLabel: 'நல்ல ப்ராம்ப்டின் விதி',
  ruleEg: 'பங்கு: “நீங்கள் என் பேக்கரியின் மரியாதையான வாடிக்கையாளர் சேவை எழுத்தாளர்.” வேலை: “தாமதமான கேக் ஆர்டர் பற்றிய இந்தப் புகாருக்குத் தமிழிலும் ஆங்கிலத்திலும் பதில் எழுதுங்கள்.” வரம்பு: “60 வார்த்தைகளுக்குள். பணம் திருப்பித் தருவதாக வாக்குறுதி கூடாது. உறுதியாகத் தெரியாவிட்டால் சொல்லுங்கள். ஊகிக்காதீர்கள்.”',
  stepsH: 'ஒவ்வொரு பாடமும் சுமார் 15 நிமிடம், 5 படிகளில்', step: 'படி',
  feats: [['தமிழ் அல்லது ஆங்கிலம்', 'தொடக்கத்தில் மொழியைத் தேர்ந்தெடுங்கள். ஒவ்வொரு பாடம், விளையாட்டு, வினாடி வினா, AI வழிகாட்டி இரண்டிலும் வேலை செய்யும்.'],
    ['போனுக்காக உருவாக்கப்பட்டது', 'எந்த போனிலும், ஒரு நேரத்தில் 15 நிமிடம். உங்கள் முன்னேற்றம் உங்கள் மின்னஞ்சலில் சேமிக்கப்படும்.'],
    ['பகிரக்கூடிய சான்றிதழ்', 'யாரும் ஸ்கேன் செய்து சரிபார்க்கக்கூடிய QR குறியீடுடன் சான்றிதழ். ஒரே தட்டில் LinkedIn-ல் சேர்க்கலாம்.']],
  whoH: 'யாருக்கானது', whoSub: 'போன் பயன்படுத்தும், AI குழப்பாமல் உதவ வேண்டும் என்று நினைக்கும் எல்லோருக்கும். கோடிங் இல்லை; எந்தத் தொழில்நுட்ப வார்த்தையும் எளிய விளக்கத்துடன்.',
  priceH: `ஒரு வருடத்துக்கு ₹${course.priceINR}`, priceSub: 'எல்லா 20 பாடங்கள், தினமும் நேரடி AI பயிற்சி, 50 தயார் ப்ராம்ப்ட்கள், AI வழிகாட்டி, உங்கள் சான்றிதழ். Razorpay மூலம் UPI, கார்டு அல்லது நெட் பேங்கிங்கில் செலுத்துங்கள். தானாகப் புதுப்பிக்காது.',
  getIt: 'பாடநெறியைப் பெறுங்கள்', tryFree: 'இரண்டு பாடங்கள் இலவசம்', faqH: 'மக்கள் கேட்கும் கேள்விகள்',
  indiaH: 'இந்தியாவின் எந்த இடத்திலிருந்தும் கற்கலாம்', indiaSub: 'பாடநெறி முழுவதும் ஆன்லைன். உங்கள் மாநிலத்தைத் தேர்ந்தெடுத்து உள்ளூர் உதாரணங்களைப் பாருங்கள்.',
}
const EN = {
  understandH: 'What you will understand', ruleLabel: 'The rule every prompt in the course follows', rule: 'Role, then Task, then Limits.',
  ruleEg: 'Role: “You are a polite customer-service writer for my bakery.” Task: “Reply to this complaint about a late cake order, in Tamil and English.” Limits: “Under 60 words. Do not promise a refund. If you are not sure about something, say so. Do not guess.”',
  stepsH: 'Every lesson takes about 15 minutes, in 5 steps', step: 'Step',
  feats: [['Tamil or English', 'Choose your language at the start. Every lesson, game, quiz and the AI guide works in both.'],
    ['Made for phones', 'Learn on any phone, 15 minutes at a time. Your progress is saved to your email.'],
    ['Certificate you can share', 'A certificate of completion with a QR code anyone can scan to verify. Add it to LinkedIn in one tap.']],
  whoH: 'Who it is for', whoSub: 'Anyone who uses a phone and wants AI to help, not confuse. No coding, no technical words without a simple explanation.',
  priceH: `₹${course.priceINR} for one year`, priceSub: `All ${course.lessons} lessons, live AI practice every day, 50 ready prompts, the AI guide and your certificate. Pay by UPI, card or net banking through Razorpay. Nothing renews automatically.`,
  getIt: 'Get the course', tryFree: 'Try 2 lessons free', faqH: 'Questions people ask',
  indiaH: 'Learn from anywhere in India', indiaSub: 'The course is fully online. Find your state for local examples and the languages you can practise in.',
}

function AiCoursePage({ lang = 'en' }) {
  useDropServerHead()
  const ta = lang === 'ta'
  const L = ta ? TA : EN
  const D = ta ? { keyFacts: keyFactsTa, modules: modulesTa, steps: stepsTa, audiences: audiencesTa, faqs: faqsTa } : { keyFacts, modules, steps, audiences, faqs }
  const url = `${SITE}${COURSE_PATH}${ta ? '/tamil' : ''}`
  const title = ta ? TA.title : `AI Course for Beginners in India (English, Tamil, Hindi, Chinese), ₹${course.priceINR} | The Guessing Machine`
  const description = ta ? TA.description : `Learn how AI works and how to use ChatGPT, Gemini and other AI tools well. ${course.lessons} short lessons with live AI practice, games and a verifiable certificate, in English, Tamil, Hindi and Chinese. ₹${course.priceINR} for 1 year. Two lessons free.`
  const tnStates = aiStates.filter((s) => ['tamil-nadu', 'puducherry', 'karnataka', 'kerala', 'andhra-pradesh', 'telangana', 'maharashtra', 'delhi'].includes(s.stateSlug))

  return (
    <article className="bg-white" lang={ta ? 'ta' : 'en'}>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="en-IN" href={`${SITE}${COURSE_PATH}`} />
        <link rel="alternate" hrefLang="ta-IN" href={`${SITE}${COURSE_PATH}/tamil`} />
        <link rel="alternate" hrefLang="x-default" href={`${SITE}${COURSE_PATH}`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={ta ? 'ta_IN' : 'en_IN'} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        {courseSchema(url, { lang }).map((s, i) => <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>)}
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([{ name: 'Home', url: `${SITE}/` }, { name: 'AI course', url: `${SITE}${COURSE_PATH}` }, ...(ta ? [{ name: 'தமிழில்', url }] : [])]))}</script>
      </Helmet>

      {/* Hero */}
      <section className="border-b border-slate-100 bg-gradient-to-br from-[#F4F7FB] to-white py-16 md:py-24">
        <Container>
          <p className="mb-4 text-sm font-medium text-[#1E5753]">{ta ? TA.eyebrow : 'Online AI course in English, Tamil, Hindi and Chinese'}</p>
          <h1 className="max-w-3xl font-semibold tracking-[-0.03em] text-[#0B1F3A] leading-[1.1]" style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.5rem)' }}>
            {ta ? TA.h1 : 'Understand how AI really works. Then use it well.'}
          </h1>
          <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.8] text-slate-600">
            {ta ? TA.lead : 'AI chatbots like ChatGPT and Gemini do not think. They guess the next word. Once you see that, you know when to trust AI, how to ask it properly, and how to make it save you hours. No coding. A phone is enough.'}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={course.trialUrl} className="group inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#173762]">
              <PlayCircle className="h-5 w-5" /> {ta ? TA.try : 'Try two lessons free'}
            </a>
            <a href={course.buyUrl} className="inline-flex items-center gap-2 rounded-lg border-2 border-[#C9A45C] px-7 py-4 text-[15px] font-semibold text-[#0B1F3A] transition-colors hover:bg-[#FBF6EA]">
              {ta ? TA.buy : `Get the full course for ₹${course.priceINR}`} <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          {offerOn && <p className="mt-4 text-sm font-semibold text-[#8E2F2A]">{ta ? offerNoteTa : offerNote}</p>}
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            {(ta ? TA.facts : [`${course.lessons} lessons`, `About ${course.hours} hours`, '4 languages', 'Verifiable certificate']).map((f) => (
              <li key={f} className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#1E5753]" />{f}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm"><a className="text-[#1E5753] underline" href="https://learn.aadhiraiinnovations.com/">{ta ? 'எங்கள் எல்லாப் பாடநெறிகளையும் பாருங்கள்' : 'See all our courses'}</a></p>
          {ta
            ? <p className="mt-6 text-sm"><Link className="text-[#1E5753] underline" to={COURSE_PATH} hrefLang="en">{TA.enLink}</Link></p>
            : <p className="mt-6 text-sm"><Link className="text-[#1E5753] underline" to={`${COURSE_PATH}/tamil`} hrefLang="ta" lang="ta">இந்தப் பக்கத்தைத் தமிழில் படிக்க</Link></p>}
        </Container>
      </section>

      {/* Answer-first summary: what this course is, in plain facts (also what AI answer engines quote). */}
      <section className="border-b border-slate-100 py-14 md:py-20">
        <Container>
          <h2 className="text-2xl font-semibold text-[#0B1F3A] md:text-3xl">{L.understandH}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {D.keyFacts.map((f) => (
              <li key={f} className="flex gap-3 rounded-xl border border-slate-200 p-5 text-[15px] leading-[1.75] text-slate-700"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#1E5753]" />{f}</li>
            ))}
          </ul>
          <div className="mt-8 rounded-xl bg-[#0B1F3A] p-6 text-white md:p-8">
            <p className="text-sm text-[#E9D7AE]">{L.ruleLabel}</p>
            <p className="mt-2 text-xl font-semibold md:text-2xl">{L.rule}</p>
            <p className="mt-3 max-w-[64ch] text-[15px] leading-[1.75] text-slate-200">
              {L.ruleEg}
            </p>
          </div>
        </Container>
      </section>

      {/* How each lesson works */}
      <section className="border-b border-slate-100 bg-slate-50 py-14 md:py-20">
        <Container>
          <h2 className="text-2xl font-semibold text-[#0B1F3A] md:text-3xl">{L.stepsH}</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {D.steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-slate-200 bg-white p-5">
                <span className="text-sm font-semibold text-[#C9A45C]">{L.step} {i + 1}</span>
                <h3 className="mt-1 text-lg font-semibold text-[#0B1F3A]">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[Languages, Smartphone, Award].map((Icon, k) => ({ Icon, h: L.feats[k][0], t: L.feats[k][1] })).map((f) => (
              <div key={f.h} className="flex gap-4 rounded-xl bg-white p-5 ring-1 ring-slate-200">
                <f.Icon className="h-6 w-6 shrink-0 text-[#1E5753]" />
                <div><h3 className="font-semibold text-[#0B1F3A]">{f.h}</h3><p className="mt-1 text-[14px] leading-[1.7] text-slate-600">{f.t}</p></div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Curriculum */}
      <section className="border-b border-slate-100 py-14 md:py-20" id="lessons">
        <Container>
          <h2 className="text-2xl font-semibold text-[#0B1F3A] md:text-3xl">{ta ? TA.lessonsH : `What you learn in ${course.lessons} lessons`}</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-2">
            {D.modules.map((m) => (
              <li key={m.n} className="flex gap-4 border-b border-slate-100 pb-4">
                <span className="w-8 shrink-0 text-right font-semibold text-[#C9A45C]">{m.n}</span>
                <div><h3 className="font-semibold text-[#0B1F3A]">{m.title}</h3><p className="mt-1 text-[14px] leading-[1.7] text-slate-600">{m.sum}</p></div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Who it's for */}
      <section className="border-b border-slate-100 bg-slate-50 py-14 md:py-20">
        <Container>
          <h2 className="text-2xl font-semibold text-[#0B1F3A] md:text-3xl">{L.whoH}</h2>
          <p className="mt-3 max-w-[62ch] text-slate-600">{L.whoSub}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {D.audiences.map((a) => (
              <div key={a.who} className="rounded-xl bg-white p-5 ring-1 ring-slate-200">
                <h3 className="font-semibold text-[#0B1F3A]">{a.who}</h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-slate-600">{a.why}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Price */}
      <section className="border-b border-slate-100 py-14 md:py-20" id="price">
        <Container>
          <div className="mx-auto max-w-2xl rounded-2xl border-2 border-[#C9A45C] p-8 text-center md:p-10">
            <h2 className="text-2xl font-semibold text-[#0B1F3A] md:text-3xl">{L.priceH}</h2>
            <p className="mt-3 text-slate-600">{L.priceSub}</p>
            {offerOn && <p className="mt-4 font-semibold text-[#8E2F2A]"><s className="mr-2 font-normal text-slate-500">₹{course.listPriceINR}</s>{ta ? offerNoteTa : offerNote}</p>}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={course.buyUrl} className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-7 py-4 font-semibold text-white hover:bg-[#173762]">{L.getIt} <ArrowRight className="h-4 w-4" /></a>
              <a href={course.trialUrl} className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-300 px-7 py-4 font-semibold text-[#0B1F3A] hover:border-[#0B1F3A]">{L.tryFree}</a>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-b border-slate-100 bg-slate-50 py-14 md:py-20" id="faq">
        <Container>
          <h2 className="text-2xl font-semibold text-[#0B1F3A] md:text-3xl">{L.faqH}</h2>
          <div className="mt-8 max-w-3xl divide-y divide-slate-200 rounded-xl bg-white ring-1 ring-slate-200">
            {D.faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="cursor-pointer list-none font-semibold text-[#0B1F3A]">{f.q}</summary>
                <p className="mt-3 text-[15px] leading-[1.75] text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Across India */}
      <section className="py-14 md:py-20">
        <Container>
          <h2 className="text-2xl font-semibold text-[#0B1F3A] md:text-3xl">{L.indiaH}</h2>
          <p className="mt-3 max-w-[62ch] text-slate-600">{L.indiaSub}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {tnStates.concat(aiStates.filter((s) => !tnStates.includes(s))).map((s) => (
              <li key={s.stateSlug}>
                <Link to={`${COURSE_PATH}/state/${s.stateSlug}`} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-sm text-slate-700 hover:border-[#0B1F3A] hover:text-[#0B1F3A]">
                  <MapPin className="h-3.5 w-3.5" />{s.state}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </article>
  )
}

export default AiCoursePage
