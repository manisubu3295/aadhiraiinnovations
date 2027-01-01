import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Download } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Container from '../ui/Container'
import { course } from '../../data/aiCourse.js'

/* ─── Navigation structure ───────────────────────────────────────────── */
const NAV = [
  {
    key: 'products',
    label: 'Products',
    groups: [
      {
        items: [
          { label: 'Medora+', desc: 'AI-powered pharmacy management, cloud-synced', href: '/products/medora-plus' },
          { label: 'Medora Offline', desc: 'Fully offline pharmacy software — one-time license, no internet needed', href: '/products/medora-offline' },
          { label: 'Clinic Pharmacy', desc: 'Pharmacy billing, stock & doctor referrals for clinics with their own dispensary', href: '/products/clinic-pharmacy' },
          { label: 'Aadhirai LIMS', desc: 'Lab management with HL7/ASTM analyzer interfacing — results to report, no re-typing', href: '/products/lab-management' },
          { label: 'Aadhirai Billing', desc: 'Multi-tenant billing & inventory — free signup, isolated database per business', href: '/products/billing' },
          { label: 'HR & Inventory', desc: 'HRM software with payroll, attendance & inventory — built for growing Indian businesses', href: '/products/hr-inventory' },
          { label: 'Transport & Logistics', desc: 'Quotation-to-invoice, live GPS driver tracking, and fleet management', href: '/products/transport-logistics' },
          { label: 'Purchase Register', desc: 'Construction site purchasing — bill photo to PO, indent & workbook. Web and Android app', href: '/products/purchase-register' },
          { label: 'Moi Book', desc: 'Tamil moi register for functions — speak names and amounts. Free Android app on Google Play', href: '/products/moi-book' },
        ],
      },
    ],
  },
  {
    key: 'services',
    label: 'Services',
    groups: [
      {
        items: [
          { label: 'Production Readiness Audit', desc: '3-week assessment · ₹4–6 lakh · written report', href: '/services#audit' },
          { label: 'Architecture Advisory Retainer', desc: 'Monthly senior guidance as you scale', href: '/services#retainer' },
          { label: 'Fixed-Scope Engineering', desc: 'Senior implementation on a defined project', href: '/services#engineering' },
        ],
      },
    ],
  },
  {
    key: 'tools',
    label: 'Tools',
    href: '/tools',
  },
  {
    key: 'elearning',
    label: 'E-learning',
    groups: [
      {
        items: [
          { label: 'All courses', desc: 'Our e-learning home · two lessons free in every course', href: 'https://learn.aadhiraiinnovations.com/', isAnchor: true },
          { label: 'AI scam safety course', desc: `Spot fake voices, videos and messages · ₹${course.priceINR}`, href: 'https://learn.aadhiraiinnovations.com/ai-scam-safety', isAnchor: true },
          { label: 'AI course for beginners', desc: `How AI works and how to use it well · ₹${course.priceINR} for 1 year`, href: '/ai-course' },
          { label: 'AI course in Tamil', desc: 'தமிழில் AI கற்றுக்கொள்ளுங்கள்', href: '/ai-course/tamil' },
        ],
      },
    ],
  },
  {
    key: 'company',
    label: 'Company',
    groups: [
      {
        items: [
          { label: 'About', desc: 'Our story and approach', href: '/about' },
          { label: 'Case Studies', desc: 'Real client results, in their own words', href: '/case-studies' },
          { label: 'Blog', desc: 'Guides on pharmacy operations, GST, and business software', href: '/blog' },
          { label: 'Resources', desc: 'Free tools and a downloadable compliance checklist', href: '/resources' },
          { label: 'Careers', desc: 'How we hire, and our current opening', href: '/careers' },
          { label: 'Contact', desc: 'Start a conversation', href: '/contact' },
          { label: 'Forum', desc: 'Ask questions, browse answers from our community and team', href: '/forum' },
        ],
      },
    ],
  },
]

/* ─── Generic dropdown component ─────────────────────────────────────── */
function NavDropdown({ label, groups }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 text-[13.5px] font-medium text-[#0B1F3A]/60 hover:text-[#0B1F3A] whitespace-nowrap transition-colors duration-150"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          strokeWidth={1.75}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="absolute left-0 top-full mt-3 min-w-[240px] max-h-[70vh] overflow-y-auto rounded-xl border border-slate-100 bg-white shadow-[0_8px_32px_rgba(11,31,58,0.1)] z-50"
          >
            {groups.map((group, groupIdx) => (
              <div key={groupIdx}>
                {group.heading && (
                  <div className="px-4 pt-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    {group.heading}
                  </div>
                )}
                {group.items.map((item) => {
                  const ItemComponent = item.isAnchor ? 'a' : Link
                  const itemProps = item.isAnchor ? { href: item.href } : { to: item.href }
                  return (
                    <ItemComponent
                      key={item.href}
                      {...itemProps}
                      onClick={() => setOpen(false)}
                      className="flex flex-col gap-0.5 px-4 py-3.5 hover:bg-slate-50 border-b border-slate-50 last:border-0 transition-colors"
                    >
                      <span className="text-[13px] font-semibold text-[#0B1F3A]">{item.label}</span>
                      <span className="text-[11px] text-slate-400">{item.desc}</span>
                    </ItemComponent>
                  )
                })}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── Header ─────────────────────────────────────────────────────────── */
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openMobile, setOpenMobile] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    setIsMenuOpen(false)
    setOpenMobile(null)
  }, [pathname, hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_1px_0_rgba(11,31,58,0.08),0_4px_24px_rgba(11,31,58,0.05)]' : 'border-b border-slate-100'
      }`}
    >
      <Container>
        <div className="flex h-[64px] items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3 flex-shrink-0">
            <div className="flex flex-col gap-[4px] flex-none">
              <div className="h-[2px] w-5 bg-[#0B1F3A] rounded-full transition-all duration-300 group-hover:w-6" />
              <div className="h-[2px] w-3 bg-[#0B1F3A]/35 rounded-full transition-all duration-300 group-hover:w-5" />
            </div>
            <span className="text-[12.5px] font-bold tracking-[0.15em] text-[#0B1F3A] uppercase leading-none whitespace-nowrap">
              Aadhirai<span className="text-[#0B1F3A]/35 font-normal mx-1.5">·</span>Innovations
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 flex-1 justify-center">
            {NAV.map((item) =>
              item.groups ? (
                <NavDropdown key={item.key} label={item.label} groups={item.groups} />
              ) : (
                <Link
                  key={item.key}
                  to={item.href}
                  className="text-[13.5px] font-medium text-[#0B1F3A]/60 hover:text-[#0B1F3A] whitespace-nowrap transition-colors duration-150"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              to="/pricing"
              className="text-[13.5px] font-medium text-[#0B1F3A]/60 hover:text-[#0B1F3A] whitespace-nowrap transition-colors duration-150"
            >
              Pricing
            </Link>
          </nav>

          {/* Right side: CTA + Mobile toggle */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              to="/products/medora-offline?download=1"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-md border border-[#0B1F3A]/20 px-4 py-2 text-[13px] font-semibold text-[#0B1F3A] transition-colors duration-150 hover:bg-[#0B1F3A]/5 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={2} />
              Download Medora
            </Link>
            <a
              href="/contact"
              className="hidden lg:inline-flex rounded-md bg-[#0B1F3A] px-5 py-2 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#173762] whitespace-nowrap"
            >
              Get Started
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={isMenuOpen}
              className="rounded-md p-2 text-[#0B1F3A]/60 hover:text-[#0B1F3A] hover:bg-slate-50 transition-colors lg:hidden"
              onClick={() => setIsMenuOpen(v => !v)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              className="overflow-hidden border-t border-slate-100 lg:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <div className="flex flex-col gap-0.5 py-3 px-1">
                {NAV.map((navItem) =>
                  !navItem.groups ? (
                    <Link
                      key={navItem.key}
                      to={navItem.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center rounded-md px-3 py-2.5 text-[13px] font-medium text-[#0B1F3A]/70 hover:bg-slate-50 transition-colors"
                    >
                      {navItem.label}
                    </Link>
                  ) : (
                  <div key={navItem.key}>
                    {/* Accordion toggle button */}
                    <button
                      type="button"
                      onClick={() => setOpenMobile(openMobile === navItem.key ? null : navItem.key)}
                      className="flex items-center justify-between rounded-md px-3 py-2.5 w-full text-[13px] font-medium text-[#0B1F3A]/70 hover:bg-slate-50 transition-colors"
                    >
                      {navItem.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          openMobile === navItem.key ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>

                    {/* Accordion items */}
                    <AnimatePresence>
                      {openMobile === navItem.key && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-0.5 pl-3 py-1">
                            {navItem.groups.map((group, groupIdx) => (
                              <div key={groupIdx}>
                                {group.items.map((item) => {
                                  const ItemComponent = item.isAnchor ? 'a' : Link
                                  const itemProps = item.isAnchor ? { href: item.href } : { to: item.href }
                                  return (
                                    <ItemComponent
                                      key={item.href}
                                      {...itemProps}
                                      onClick={() => setIsMenuOpen(false)}
                                      className="flex flex-col gap-0.5 px-3 py-2 hover:bg-slate-50 rounded-md transition-colors"
                                    >
                                      <span className="text-[12px] font-semibold text-[#0B1F3A]">{item.label}</span>
                                      <span className="text-[10px] text-slate-400">{item.desc}</span>
                                    </ItemComponent>
                                  )
                                })}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  )
                )}

                {/* Pricing — plain link, not a dropdown */}
                <Link
                  to="/pricing"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center rounded-md px-3 py-2.5 text-[13px] font-medium text-[#0B1F3A]/70 hover:bg-slate-50 transition-colors"
                >
                  Pricing
                </Link>

                {/* Mobile CTA */}
                <Link
                  to="/products/medora-offline?download=1"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md border border-[#0B1F3A]/20 px-3 py-3 text-[13px] font-semibold text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A]/5 w-full"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={2} />
                  Download Medora
                </Link>
                <a
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-2 rounded-md bg-[#0B1F3A] px-3 py-3 text-[13px] font-semibold text-white text-center transition-colors hover:bg-[#173762] w-full"
                >
                  Get Started
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </Container>
    </header>
  )
}

export default Header
