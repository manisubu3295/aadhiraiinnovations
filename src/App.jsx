import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout'
import HomePage from './pages/HomePage'
import FounderPage from './pages/FounderPage'
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const AboutPage    = lazy(() => import('./pages/AboutPage'))
const ContactPage  = lazy(() => import('./pages/ContactPage'))
const PrivacyPolicyPage    = lazy(() => import('./pages/PrivacyPolicyPage'))
const TermsOfServicePage   = lazy(() => import('./pages/TermsOfServicePage'))
const RefundPolicyPage     = lazy(() => import('./pages/RefundPolicyPage'))
const AdminApp = lazy(() => import('./admin/AdminApp'))
const ClientApp = lazy(() => import('./client/ClientApp'))
const ForumSection = lazy(() => import('./forum/ForumSection'))

/* Lazy-load all sub-pages — keeps initial bundle small */
const PharmacySoftwarePage = lazy(() => import('./pages/PharmacySoftwarePage'))
const ErpAutomationPage    = lazy(() => import('./pages/ErpAutomationPage'))
const MedoraPlusPage       = lazy(() => import('./pages/MedoraPlusPage'))
const MedoraOfflinePage    = lazy(() => import('./pages/MedoraOfflinePage'))
const HrInventoryPage      = lazy(() => import('./pages/HrInventoryPage'))
const WorkforceManagerPage = lazy(() => import('./pages/WorkforceManagerPage'))
const PosSystemPage        = lazy(() => import('./pages/PosSystemPage'))
const BillingPage          = lazy(() => import('./pages/BillingPage'))
const TransportLogisticsPage = lazy(() => import('./pages/TransportLogisticsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const BlogPostPage         = lazy(() => import('./pages/BlogPostPage'))
const BlogIndexPage        = lazy(() => import('./pages/BlogIndexPage'))
const CaseStudiesPage      = lazy(() => import('./pages/CaseStudiesPage'))
const PricingPage          = lazy(() => import('./pages/PricingPage'))
const CareersPage          = lazy(() => import('./pages/CareersPage'))
const ResourcesPage        = lazy(() => import('./pages/ResourcesPage'))
const AiCoursePage         = lazy(() => import('./pages/AiCoursePage'))
const AiCourseStatePage    = lazy(() => import('./pages/AiCourseLocationPage').then((m) => ({ default: m.AiCourseStatePage })))
const AiCourseDistrictPage = lazy(() => import('./pages/AiCourseLocationPage').then((m) => ({ default: m.AiCourseDistrictPage })))
const ProductPage          = lazy(() => import('./pages/ProductPage'))
const LocalSEOPage         = lazy(() => import('./pages/LocalSEOPage'))
const PharmacyLocationsHubPage = lazy(() => import('./pages/PharmacyLocationsHubPage'))
const StateSEOPage         = lazy(() => import('./pages/StateSEOPage'))
const HrmLocalSEOPage      = lazy(() => import('./pages/HrmLocalSEOPage'))
const HrmLocationsHubPage  = lazy(() => import('./pages/HrmLocationsHubPage'))
const HrmStateSEOPage      = lazy(() => import('./pages/HrmStateSEOPage'))
const TransportLocalSEOPage     = lazy(() => import('./pages/TransportLocalSEOPage'))
const TransportLocationsHubPage = lazy(() => import('./pages/TransportLocationsHubPage'))
const TransportStateSEOPage     = lazy(() => import('./pages/TransportStateSEOPage'))
/* Spinner while lazy chunks load */
function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-[#0B1F3A]" />
    </div>
  )
}

function App() {
  return (
    <Routes>
      {/* Admin — gated, own layout, deliberately outside SiteLayout's public Header/Footer/SEO */}
      <Route path="/admin/*" element={<Suspense fallback={<PageLoader />}><AdminApp /></Suspense>} />

      {/* Client portal — gated, own layout, outside SiteLayout */}
      <Route path="/portal/*" element={<Suspense fallback={<PageLoader />}><ClientApp /></Suspense>} />

      <Route element={<SiteLayout />}>

        {/* Core pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/founder" element={<FounderPage />} />
        <Route path="/services" element={<Suspense fallback={<PageLoader />}><ServicesPage /></Suspense>} />
        <Route path="/about" element={<Suspense fallback={<PageLoader />}><AboutPage /></Suspense>} />
        <Route path="/contact" element={<Suspense fallback={<PageLoader />}><ContactPage /></Suspense>} />
        <Route path="/privacy-policy" element={<Suspense fallback={<PageLoader />}><PrivacyPolicyPage /></Suspense>} />
        <Route path="/terms-of-service" element={<Suspense fallback={<PageLoader />}><TermsOfServicePage /></Suspense>} />
        <Route path="/refund-policy" element={<Suspense fallback={<PageLoader />}><RefundPolicyPage /></Suspense>} />

        {/* Community forum — public browsing, forum-login gated posting (see src/forum/ForumSection.jsx) */}
        <Route path="/forum/*" element={<Suspense fallback={<PageLoader />}><ForumSection /></Suspense>} />

        {/* Solution pages */}
        <Route
          path="/solutions/pharmacy-software"
          element={<Suspense fallback={<PageLoader />}><PharmacySoftwarePage /></Suspense>}
        />
        <Route
          path="/solutions/erp-automation"
          element={<Suspense fallback={<PageLoader />}><ErpAutomationPage /></Suspense>}
        />

        {/* Dedicated product pages */}
        <Route
          path="/products/medora-plus"
          element={<Suspense fallback={<PageLoader />}><MedoraPlusPage /></Suspense>}
        />
        <Route
          path="/products/medora-offline"
          element={<Suspense fallback={<PageLoader />}><MedoraOfflinePage /></Suspense>}
        />
        <Route
          path="/products/hr-inventory"
          element={<Suspense fallback={<PageLoader />}><HrInventoryPage /></Suspense>}
        />
        <Route
          path="/products/workforce-manager"
          element={<Suspense fallback={<PageLoader />}><WorkforceManagerPage /></Suspense>}
        />
        <Route
          path="/products/pos-system"
          element={<Suspense fallback={<PageLoader />}><PosSystemPage /></Suspense>}
        />
        <Route
          path="/products/billing"
          element={<Suspense fallback={<PageLoader />}><BillingPage /></Suspense>}
        />
        <Route
          path="/products/transport-logistics"
          element={<Suspense fallback={<PageLoader />}><TransportLogisticsPage /></Suspense>}
        />

        {/* Generic product pages — driven by products.js data */}
        {/* NOTE: this must come AFTER dedicated routes so that specific routes win */}
        <Route
          path="/products/:slug"
          element={<Suspense fallback={<PageLoader />}><ProductPage /></Suspense>}
        />

        {/* Blog */}
        <Route
          path="/blog"
          element={<Suspense fallback={<PageLoader />}><BlogIndexPage /></Suspense>}
        />
        <Route
          path="/blog/:slug"
          element={<Suspense fallback={<PageLoader />}><BlogPostPage /></Suspense>}
        />

        {/* Case studies, pricing, careers, resources */}
        <Route
          path="/case-studies"
          element={<Suspense fallback={<PageLoader />}><CaseStudiesPage /></Suspense>}
        />
        <Route
          path="/pricing"
          element={<Suspense fallback={<PageLoader />}><PricingPage /></Suspense>}
        />
        <Route
          path="/careers"
          element={<Suspense fallback={<PageLoader />}><CareersPage /></Suspense>}
        />
        <Route
          path="/resources"
          element={<Suspense fallback={<PageLoader />}><ResourcesPage /></Suspense>}
        />
        {/* The old webinar page now points to the e-learning course (the server also sends a 301). */}
        <Route path="/webinar" element={<Navigate to="/ai-course" replace />} />

        {/* E-learning: AI course for beginners, in English and Tamil, with state and district pages
            across India. More specific routes (tamil, state) come before the :city catch-all. */}
        <Route path="/ai-course" element={<Suspense fallback={<PageLoader />}><AiCoursePage /></Suspense>} />
        <Route path="/ai-course/tamil" element={<Suspense fallback={<PageLoader />}><AiCoursePage lang="ta" /></Suspense>} />
        <Route path="/ai-course/state/:stateSlug" element={<Suspense fallback={<PageLoader />}><AiCourseStatePage /></Suspense>} />
        <Route path="/ai-course/:city" element={<Suspense fallback={<PageLoader />}><AiCourseDistrictPage /></Suspense>} />

        {/* National pharmacy-software local SEO — hub -> state -> district. More specific
            routes (hub, state) must come before the single-segment :city catch-all. */}
        <Route
          path="/pharmacy-billing-software"
          element={<Suspense fallback={<PageLoader />}><PharmacyLocationsHubPage /></Suspense>}
        />
        <Route
          path="/pharmacy-billing-software/state/:stateSlug"
          element={<Suspense fallback={<PageLoader />}><StateSEOPage /></Suspense>}
        />
        {/* e.g. /pharmacy-billing-software/peravurani, /pharmacy-billing-software/thanjavur */}
        <Route
          path="/pharmacy-billing-software/:city"
          element={<Suspense fallback={<PageLoader />}><LocalSEOPage /></Suspense>}
        />

        {/* National HRM-software local SEO — hub -> state -> district. Same architecture as the
            pharmacy tree above but fully independent (own data/content files) since pharmacy's
            curated cities and this tree's don't necessarily match. */}
        <Route
          path="/hrm-software"
          element={<Suspense fallback={<PageLoader />}><HrmLocationsHubPage /></Suspense>}
        />
        <Route
          path="/hrm-software/state/:stateSlug"
          element={<Suspense fallback={<PageLoader />}><HrmStateSEOPage /></Suspense>}
        />
        {/* e.g. /hrm-software/chennai, /hrm-software/coimbatore */}
        <Route
          path="/hrm-software/:city"
          element={<Suspense fallback={<PageLoader />}><HrmLocalSEOPage /></Suspense>}
        />

        {/* National transport-software local SEO — hub -> state -> district, same mechanics as the
            hrm-software tree above but a fully independent slug source (src/data/transportLocationSlugs.js),
            since its curated cities/aliases don't necessarily match hrm-software's. */}
        <Route
          path="/transport-software"
          element={<Suspense fallback={<PageLoader />}><TransportLocationsHubPage /></Suspense>}
        />
        <Route
          path="/transport-software/state/:stateSlug"
          element={<Suspense fallback={<PageLoader />}><TransportStateSEOPage /></Suspense>}
        />
        {/* e.g. /transport-software/chennai, /transport-software/mumbai */}
        <Route
          path="/transport-software/:city"
          element={<Suspense fallback={<PageLoader />}><TransportLocalSEOPage /></Suspense>}
        />

        {/* Catch-all — real 404 page, not a silent redirect to home (was a soft-404 before) */}
        <Route path="*" element={<Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense>} />

      </Route>
    </Routes>
  )
}

export default App
