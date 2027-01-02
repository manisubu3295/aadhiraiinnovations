import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Mail, MessageCircle, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../components/ui/Container'
import PatternBackground from '../components/ui/PatternBackground'
import { API_BASE } from '../lib/apiBase'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

const nextSteps = [
  'We call or message you within one business day.',
  'We ask how you work today and show you the software that fits.',
  'We agree the price and timeline with you before any work starts.',
]

const BUSINESS_TYPES = [
  'Pharmacy or medical shop',
  'Clinic or lab',
  'Retail shop',
  'Transport or logistics',
  'Software company (engineering services)',
  'Other',
]

const LABEL = 'block text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500 mb-2'
const FIELD = 'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-[13.5px] text-[#0B1F3A] placeholder-slate-400 outline-none transition-all focus:border-[#0B1F3A]/30 focus:ring-2 focus:ring-[#0B1F3A]/10'

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '', contact: '', business: '', details: '',
  })

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    const message = [
      `Contact: ${form.contact}`,
      `Business type: ${form.business}`,
      form.details && `\n${form.details}`,
    ].filter(Boolean).join('\n')

    try {
      const response = await fetch(`${API_BASE}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, contact: form.contact, message }),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Unable to send enquiry.')
      }

      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Failed to send enquiry. Please try again or email us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-100 py-20 sm:py-24 lg:py-28">
        <PatternBackground />
        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1F3A]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</span>
            <h1
              className="mt-4 font-semibold tracking-[-0.04em] text-[#0B1F3A]"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)' }}
            >
              Let's talk.
            </h1>
            <p className="mt-5 max-w-[46ch] text-[15px] text-slate-500 leading-[1.85]">
              Tell us what you run. We reply within one business day, in English or Tamil.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Form + info */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_360px] lg:gap-20 lg:items-start">

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              {submitted ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#0B1F3A]/40" strokeWidth={1.5} />
                  <p className="mt-4 text-[15px] font-semibold text-[#0B1F3A]">Your enquiry is on its way.</p>
                  <p className="mt-2 text-[13.5px] text-slate-500">We'll call or message you within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className={LABEL}>Name</label>
                    <input id="name" name="name" autoComplete="name" value={form.name} onChange={handleChange} required className={FIELD} placeholder="Your name" />
                  </div>

                  <div>
                    <label htmlFor="contact" className={LABEL}>Phone / WhatsApp number</label>
                    <input
                      id="contact"
                      type="tel"
                      autoComplete="tel"
                      pattern="[+0-9 \-\(\)]{8,20}"
                      title="10-digit mobile number, or with country code if outside India"
                      name="contact"
                      value={form.contact}
                      onChange={handleChange}
                      required
                      className={FIELD}
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label htmlFor="business" className={LABEL}>Your business</label>
                    <select id="business" name="business" value={form.business} onChange={handleChange} required className={FIELD}>
                      <option value="">Select one</option>
                      {BUSINESS_TYPES.map((type) => <option key={type}>{type}</option>)}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="details" className={LABEL}>What do you need? (optional)</label>
                    <textarea id="details" name="details" value={form.details} onChange={handleChange} rows={4} className={`${FIELD} resize-none`} placeholder="For example: billing and expiry alerts for one medical shop." />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2.5 rounded-sm bg-[#0B1F3A] px-7 py-[14px] text-[13.5px] font-bold text-white transition-all hover:bg-[#173762] active:scale-[0.985] disabled:opacity-60"
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </button>

                  {error && (
                    <p className="text-[13px] text-red-600" role="status">{error}</p>
                  )}
                </form>
              )}
            </motion.div>

            {/* Right: direct contact + what happens next */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="space-y-8 lg:sticky lg:top-24"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 mb-5">Direct contact</p>
                <a
                  href="https://wa.me/918508716957"
                  target="_blank"
                  rel="noreferrer"
                  className="group mb-3 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 transition-colors hover:border-slate-300"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-slate-400 flex-none" strokeWidth={1.75} />
                    <div>
                      <div className="text-[13.5px] font-semibold text-[#0B1F3A]">WhatsApp</div>
                      <div className="text-[11.5px] text-slate-500 mt-0.5">+91 8508716957</div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition-all" strokeWidth={1.75} />
                </a>
                <a
                  href="mailto:info@aadhiraiinnovations.com"
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 transition-colors hover:border-slate-300"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-slate-400 flex-none" strokeWidth={1.75} />
                    <div>
                      <div className="text-[13.5px] font-semibold text-[#0B1F3A]">Email</div>
                      <div className="text-[11.5px] text-slate-400 mt-0.5">info@aadhiraiinnovations.com</div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition-all" strokeWidth={1.75} />
                </a>
                <p className="mt-3 text-[12px] text-slate-400">
                  We respond to all enquiries within one business day.
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 mb-4">What happens next</p>
                <div className="space-y-4">
                  {nextSteps.map((step, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border border-slate-200 text-[10px] font-bold text-slate-400">
                        {i + 1}
                      </span>
                      <p className="text-[13px] text-slate-500 leading-[1.7]">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
                <p className="text-[12px] text-slate-400 leading-[1.7]">
                  Not ready to reach out yet? The{' '}
                  <Link to="/services" className="font-semibold text-[#0B1F3A] underline underline-offset-3 hover:opacity-70">
                    Services page
                  </Link>{' '}
                  has full details on scope, methodology, and pricing.
                </p>
              </div>
            </motion.div>

          </div>
        </Container>
      </section>
    </>
  )
}

export default ContactPage
