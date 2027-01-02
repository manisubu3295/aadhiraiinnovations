import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import Header from './Header'
import { course, offerOn, COURSE_URL } from '../../data/aiCourse.js'
import Footer from './Footer'
import WhatsAppWidget from '../ui/WhatsAppWidget'

/* ─── Per-route SEO config ────────────────────────────────────────────
   All title/description/og values are set here in one place. Rendered as a
   <Helmet> below (not a direct document.title/DOM mutation) so that dynamic
   pages rendering their own nested <Helmet> (LocalSEOPage, HrmLocalSEOPage,
   TransportLocalSEOPage, etc.) always win via react-helmet-async's normal
   "innermost/last-mounted wins" merge, instead of racing a separate DOM-
   mutation effect that could fire after Helmet's own commit and clobber it
   back to this fallback — which is exactly what happened on client-side
   redirects (e.g. an aliased city slug navigating to its canonical page)
   before this fix, and would have started happening on the new
   /transport-software tree's own alias redirects too.
──────────────────────────────────────────────────────────────────────── */
const SEO = {
  '/': {
    title: 'Business Software for Pharmacy, Billing, HR & Transport | Aadhirai Innovations',
    description:
      'Aadhirai Innovations builds enterprise software for Indian businesses — Medora+ pharmacy billing, multi-tenant Aadhirai Billing, HR & Inventory management, and Transport & Logistics with live GPS tracking. GST-compliant, offline-first. Tamil Nadu-based, serving India & globally.',
    ogTitle: 'Business Software for Pharmacy, Billing, HR & Transport | Aadhirai Innovations',
    ogDescription:
      'Four flagship products in one company: Medora+ pharmacy billing, Aadhirai Billing, HR & Inventory management, and Transport & Logistics. GST-compliant, offline-first, built for Indian businesses.',
    canonical: 'https://www.aadhiraiinnovations.com/',
  },
  '/services': {
    title: 'Services — Backend Architecture Engagements | Aadhirai Innovations',
    description:
      'Production Readiness Audit (₹4–6 lakh, 3 weeks), Architecture Advisory Retainer, and Fixed-Scope Engineering for Series A and B software companies.',
    ogTitle: 'Services | Aadhirai Innovations',
    ogDescription:
      'Three ways to engage: Production Readiness Audit, Architecture Advisory Retainer, Fixed-Scope Engineering. Backend architecture specialists for growth-stage companies.',
    canonical: 'https://www.aadhiraiinnovations.com/services',
  },
  '/about': {
    title: 'About Aadhirai Innovations — Backend Architecture Specialists',
    description:
      'Aadhirai Innovations was founded to help funded Indian startups build backend infrastructure that scales. Senior architect with enterprise-grade financial systems experience.',
    ogTitle: 'About | Aadhirai Innovations',
    ogDescription:
      'Senior backend architecture for funded Indian startups. Founded by Arthi Manikandan. Senior architect with 10+ years experience in high-availability systems.',
    canonical: 'https://www.aadhiraiinnovations.com/about',
  },
  '/contact': {
    title: 'Contact Aadhirai Innovations — Book a Production Readiness Audit',
    description:
      'Get in touch with Aadhirai Innovations to discuss a Production Readiness Audit, Architecture Advisory Retainer, or Fixed-Scope Engineering engagement.',
    ogTitle: 'Contact | Aadhirai Innovations',
    ogDescription:
      'Book a Production Readiness Audit or discuss an architecture engagement. We respond within one business day.',
    canonical: 'https://www.aadhiraiinnovations.com/contact',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Aadhirai Innovations',
    description:
      'How Aadhirai Innovations collects, uses, and protects your personal information across our website, and Medora+ and Medora Offline software.',
    ogTitle: 'Privacy Policy | Aadhirai Innovations',
    ogDescription: 'How we collect, use, and protect your personal information.',
    canonical: 'https://www.aadhiraiinnovations.com/privacy-policy',
  },
  '/terms-of-service': {
    title: 'Terms of Service | Aadhirai Innovations',
    description:
      'The terms governing use of aadhiraiinnovations.com, and Medora+ and Medora Offline licenses.',
    ogTitle: 'Terms of Service | Aadhirai Innovations',
    ogDescription: 'Terms governing use of our website and software licenses.',
    canonical: 'https://www.aadhiraiinnovations.com/terms-of-service',
  },
  '/refund-policy': {
    title: 'Refund & Cancellation Policy | Aadhirai Innovations',
    description:
      'Our refund and cancellation policy for Medora Offline license purchases, including exceptions for duplicate or failed payments.',
    ogTitle: 'Refund & Cancellation Policy | Aadhirai Innovations',
    ogDescription: 'Refund and cancellation terms for Medora Offline license purchases.',
    canonical: 'https://www.aadhiraiinnovations.com/refund-policy',
  },
  '/solutions/pharmacy-software': {
    title: 'Pharmacy Management Software India — Medora+ | Aadhirai Innovations',
    description:
      'GST-compliant pharmacy billing software with AI stock forecasting, expiry alerts, and offline-first architecture. Built for Indian pharmacies. Free demo available.',
    ogTitle: 'Medora+ Pharmacy Management Software India | Aadhirai Innovations',
    ogDescription:
      "India's AI-powered pharmacy management system. Billing, stock control, expiry alerts, GST compliance. Demo available.",
    canonical: 'https://www.aadhiraiinnovations.com/solutions/pharmacy-software',
  },
  '/solutions/erp-automation': {
    title: 'ERP & Business Automation Software for Indian SMEs | Aadhirai Innovations',
    description:
      'Affordable ERP systems and workflow automation for small and mid-sized businesses in India. AI analytics, inventory control. Built in Tamil Nadu.',
    ogTitle: 'ERP & Business Automation for Indian SMEs | Aadhirai Innovations',
    ogDescription:
      'Custom ERP and workflow automation built for Indian SMEs. AI-powered analytics, offline-first, GST-ready.',
    canonical: 'https://www.aadhiraiinnovations.com/solutions/erp-automation',
  },
  '/products/medora-plus': {
    title: 'Medora+ — AI Pharmacy Management Software India | Aadhirai Innovations',
    description:
      "Medora+ is India's AI-powered pharmacy management system. Billing, stock control, expiry tracking, GST compliance, and cloud sync. Demo available.",
    ogTitle: 'Medora+ Pharmacy Software | Aadhirai Innovations',
    ogDescription:
      'Complete pharmacy management: GST billing, AI forecasting, expiry alerts, offline operation with cloud sync. Built for Indian pharmacies.',
    canonical: 'https://www.aadhiraiinnovations.com/products/medora-plus',
  },
  '/products/medora-offline': {
    title: 'Offline Pharmacy Billing Software India — Medora Pharma (Windows) | Aadhirai Innovations',
    description:
      'Offline pharmacy management software for India and Tamil Nadu. No internet, no monthly server costs — GST billing, FEFO inventory, and reports run entirely on your own Windows computer. Free 30-day trial.',
    ogTitle: 'Offline Pharmacy Software India — Medora Pharma | Aadhirai Innovations',
    ogDescription:
      'The offline pharmacy billing and inventory system built for Indian pharmacies — GST-compliant, works with zero internet after install, data never leaves your computer. Free trial.',
    canonical: 'https://www.aadhiraiinnovations.com/products/medora-offline',
  },
  '/products/hr-inventory': {
    title: 'HRM Software India — HR & Inventory Management | Aadhirai Innovations',
    description:
      'HRM software for growing Indian businesses — employee records, leave, attendance, payroll, shift scheduling, and real-time inventory in one system. Free demo available.',
    ogTitle: 'HR & Inventory — HRM Software India | Aadhirai Innovations',
    ogDescription:
      'Complete HRM software: employee records, leave and attendance, payroll data, shift scheduling, and inventory control. Built for growing Indian businesses.',
    canonical: 'https://www.aadhiraiinnovations.com/products/hr-inventory',
  },
  '/products/transport-logistics': {
    title: 'Transport & Logistics Software India — Quotation, Invoicing, Fleet Tracking | Aadhirai Innovations',
    description:
      'Transport and logistics software for Indian fleet operators — quotation-to-invoice conversion, live GPS driver tracking, delivery job tracking, fleet management, and revenue reporting in one system. Free live demo available.',
    ogTitle: 'Transport & Logistics Software India | Aadhirai Innovations',
    ogDescription:
      'Quotation-to-invoice conversion, live GPS driver tracking, delivery job tracking, fleet management, and revenue reporting — built for transport and logistics companies.',
    canonical: 'https://www.aadhiraiinnovations.com/products/transport-logistics',
  },
  '/products/clinic-pharmacy': {
    title: 'Clinic Pharmacy Software India — Billing & Medicine Stock for Clinics | Aadhirai Innovations',
    description:
      'Pharmacy software for clinics with their own dispensary — GST billing, credit billing, batch and expiry stock, doctor referrals and commissions, Tally export. Runs offline. Pairs with Aadhirai LIMS.',
    ogTitle: 'Clinic Pharmacy Software | Aadhirai Innovations',
    ogDescription:
      'GST billing, batch and expiry stock, and doctor referrals for clinic dispensaries — shares patients and doctors with the clinic lab.',
    canonical: 'https://www.aadhiraiinnovations.com/products/clinic-pharmacy',
  },
  '/products/lab-management': {
    title: 'Aadhirai LIMS — Lab Management & Analyzer Interfacing Software India | Aadhirai Innovations',
    description:
      'Laboratory information management software (LIMS) with HL7/ASTM analyzer interfacing — registration, GST billing, barcode samples, QC, and NABL-style QR-verified reports. Cloud, on-premise, or offline branch servers.',
    ogTitle: 'Aadhirai LIMS — Lab Management & Interfacing | Aadhirai Innovations',
    ogDescription:
      'Results captured straight from lab analyzers into patient reports — no re-typing. Built for clinic labs and diagnostic centres.',
    canonical: 'https://www.aadhiraiinnovations.com/products/lab-management',
  },
  '/products/purchase-register': {
    title: 'Purchase Register — Construction Purchase Order & Site Workbook Software | Aadhirai Innovations',
    description:
      'Purchase software for construction sites — read vendor bills from a photo or PDF, make indents and purchase/work orders with per-site numbering, compare quotations, and keep the site workbook and stock register. Web and Android app.',
    ogTitle: 'Purchase Register — Construction Site Purchasing | Aadhirai Innovations',
    ogDescription:
      'From a photo of the shop bill to the PO, indent, quotation comparison, and site workbook. Download the Android app.',
    canonical: 'https://www.aadhiraiinnovations.com/products/purchase-register',
  },
  '/products/moi-book': {
    title: 'Moi Book (மொய் புத்தகம்) — Tamil Moi Register App for Functions | Aadhirai Innovations',
    description:
      'Record moi at weddings and family functions by speaking in Tamil — names, villages, amounts, and jewels. Final list by village as PDF, WhatsApp, or Excel; tracks what to return. Works offline. Free on Google Play.',
    ogTitle: 'Moi Book — Tamil Moi Register App | Aadhirai Innovations',
    ogDescription:
      'Just speak. Record moi names, villages, amounts, and jewels on your phone — no notebook needed.',
    canonical: 'https://www.aadhiraiinnovations.com/products/moi-book',
  },
  '/founder': {
    title: 'Founder | Aadhirai Innovations — Enterprise Software Company, Tamil Nadu',
    description:
      'Manikandan Subramaniyan, founder of Aadhirai Innovations. 10+ years building pharmacy software, ERP systems, and enterprise automation for Indian businesses.',
    ogTitle: 'Founder | Aadhirai Innovations',
    ogDescription:
      'Building reliable pharmacy software and enterprise systems for India. 10+ years of engineering experience from Tamil Nadu.',
    canonical: 'https://www.aadhiraiinnovations.com/founder',
  },
  '/forum': {
    title: 'Community Forum — Ask a Question | Aadhirai Innovations',
    description:
      'Ask questions about Medora+, Medora Offline, Aadhirai Billing, or any of our products and get answers from our community and support team.',
    ogTitle: 'Community Forum | Aadhirai Innovations',
    ogDescription: 'Ask a question, browse answers, or help someone else out.',
    canonical: 'https://www.aadhiraiinnovations.com/forum',
  },
  '/blog': {
    title: 'Blog — Pharmacy & Business Software Insights | Aadhirai Innovations',
    description:
      'Practical guides on GST compliance, pharmacy operations, inventory management, workforce scheduling, and digitizing retail — from real implementation experience.',
    ogTitle: 'Blog | Aadhirai Innovations',
    ogDescription: 'Practical guides on pharmacy operations, GST compliance, inventory, and business software.',
    canonical: 'https://www.aadhiraiinnovations.com/blog',
  },
  '/case-studies': {
    title: 'Case Studies — Client Results | Aadhirai Innovations',
    description:
      'Client results and delivered work from Aadhirai Innovations — clinics, pharmacies, retailers, and transport operators running on our pharmacy, lab, billing, and logistics software, websites, and SEO.',
    ogTitle: 'Case Studies | Aadhirai Innovations',
    ogDescription: 'Real client results from Aadhirai Innovations products and engineering work.',
    canonical: 'https://www.aadhiraiinnovations.com/case-studies',
  },
  '/pricing': {
    title: 'Pricing — Medora+, Medora Offline, Aadhirai Billing | Aadhirai Innovations',
    description:
      'Pricing for Medora+ pharmacy software, Medora Offline licenses, and Aadhirai Billing. Custom-scoped pricing for our other business systems.',
    ogTitle: 'Pricing | Aadhirai Innovations',
    ogDescription: 'Transparent pricing for Medora+, Medora Offline, and Aadhirai Billing.',
    canonical: 'https://www.aadhiraiinnovations.com/pricing',
  },
  '/careers': {
    title: 'Careers — Join Aadhirai Innovations',
    description:
      'How we hire at Aadhirai Innovations, and our current opening for a Sales Partner covering Medora+ and Aadhirai Billing.',
    ogTitle: 'Careers | Aadhirai Innovations',
    ogDescription: 'Current opening: Sales Partner for Medora+ and Aadhirai Billing. Remote, commission or salaried.',
    canonical: 'https://www.aadhiraiinnovations.com/careers',
  },
  '/resources': {
    title: 'Resources — Pharmacy Compliance Checklist | Aadhirai Innovations',
    description:
      'A free, downloadable pharmacy GST & compliance checklist, from Aadhirai Innovations.',
    ogTitle: 'Resources | Aadhirai Innovations',
    ogDescription: 'Downloadable guides for pharmacy and business operations.',
    canonical: 'https://www.aadhiraiinnovations.com/resources',
  },
  '/ai-course': {
    title: `AI Course for Beginners in India (Tamil & English), ₹${course.priceINR} | The Guessing Machine`,
    description:
      `Learn how AI works and how to use ChatGPT, Gemini and other AI tools well. 20 short lessons with live AI practice, games and a verifiable certificate, in English and Tamil. ₹${course.priceINR} for 1 year.`,
    ogTitle: 'AI Course for Beginners, in Tamil & English | Aadhirai Innovations',
    ogDescription: `How AI really works and how to use it well. 20 lessons, live AI practice, certificate. ₹${course.priceINR} for 1 year.`,
    canonical: 'https://www.aadhiraiinnovations.com/ai-course',
  },
}

const DEFAULT_SEO = SEO['/']

function SiteLayout() {
  const { pathname, hash } = useLocation()

  /* Scroll to hash anchor or page top on navigation.
     Every route in App.jsx is React.lazy + Suspense, so on a cold-cache navigation to a hash
     link (e.g. a case-study card's "Read full story" -> /case-studies#slug) this effect can
     fire while the target route is still showing its Suspense fallback — document.querySelector
     finds nothing yet, and a single attempt would silently fall back to scrolling to the top,
     with nothing re-triggering the scroll once the real content mounts a moment later. Poll
     briefly instead of giving up on the first render. */
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    let cancelled = false
    let attempts = 0
    const maxAttempts = 40 // ~2s at 50ms — generous for a lazy chunk fetch on a slow connection
    let timer

    const tryScroll = () => {
      if (cancelled) return
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      attempts += 1
      if (attempts >= maxAttempts) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      timer = setTimeout(tryScroll, 50)
    }
    tryScroll()

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [pathname, hash])

  /* Fallback SEO for this route, rendered as a <Helmet> further up this component's
     JSX below — any page rendered via <Outlet /> that mounts its own <Helmet> (all the
     dynamic/local-SEO pages do) is nested deeper and always wins per-tag, no DOM-mutation
     race involved. Routes with a specific SEO[pathname] entry get it exactly; anything
     else (including every dynamic city/state/district page) falls back to the homepage's
     tags here until/unless its own page-level Helmet overrides them. */
  const seoConfig = SEO[pathname] ?? DEFAULT_SEO
  // AI course pages set every tag themselves. On React 19 these fallback tags are not replaced by a
  // page's own <Helmet> but added next to it, which would give those pages two canonicals.
  const pageOwnsSeo = pathname.startsWith('/ai-course')

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A]">
      {!pageOwnsSeo && (
        <Helmet>
          <title>{seoConfig.title}</title>
          <meta name="description" content={seoConfig.description} />
          <meta property="og:title" content={seoConfig.ogTitle} />
          <meta property="og:description" content={seoConfig.ogDescription} />
          <meta property="og:url" content={seoConfig.canonical} />
          <meta name="twitter:title" content={seoConfig.ogTitle} />
          <meta name="twitter:description" content={seoConfig.ogDescription} />
          <link rel="canonical" href={seoConfig.canonical} />
        </Helmet>
      )}

      {/* Christmas and New Year offer on the courses; goes away by itself after OFFER_ENDS. */}
      {offerOn && (
        <a href={`${COURSE_URL}/`} className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-0.5 bg-[#8E2F2A] px-4 py-2 text-center text-sm font-semibold text-white">
          <span>Christmas and New Year offer on our courses</span>
          <span><s className="mr-1.5 opacity-75">₹{course.listPriceINR}</s><b className="text-base text-[#FFE3A3]">₹{course.priceINR}</b></span>
          <span>Limited time: ends 7 January</span>
        </a>
      )}
      <Header />
      <main>
        <Outlet />
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  )
}

export default SiteLayout
