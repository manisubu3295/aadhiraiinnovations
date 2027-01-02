// Questions and answers for one page: shown in full, so they are in the pre-rendered HTML, and
// repeated as FAQPage structured data for search and answer engines.
import Container from '../ui/Container'
import { useJsonLd } from '../../hooks/useJsonLd.js'

export default function PageFaq({ title, items }) {
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  })

  return (
    <section className="bg-slate-50 border-y border-slate-100 py-16 md:py-20 lg:py-24">
      <Container>
        <h2 className="mb-12 max-w-xl text-3xl font-semibold leading-[1.2] tracking-tight text-[#0B1F3A] sm:text-4xl">
          {title}
        </h2>
        <div className="grid max-w-3xl gap-4">
          {items.map(({ q, a }) => (
            <div key={q} className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="mb-3 text-sm font-semibold text-[#0B1F3A]">{q}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{a}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
