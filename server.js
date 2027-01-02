import fs from 'node:fs'
import path from 'path'
import { fileURLToPath } from 'url'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import { getGoogleRating } from './server/googleRating.js'
import { handleEnquiry } from './server/enquiry.js'
import { sendToCrm } from './server/crm.js'
import { prisma } from './server/prismaClient.js'
import authRoutes from './server/routes/auth.js'
import adminRoutes from './server/routes/admin.js'
import employeeRoutes from './server/routes/employee.js'
import ticketRoutes from './server/routes/tickets.js'
import clientRoutes from './server/routes/client.js'
import whatsappSettingsRoutes from './server/routes/whatsappSettings.js'
import conversationRoutes from './server/routes/conversations.js'
import chatFlowRoutes from './server/routes/chatFlows.js'
import menuPermissionRoutes from './server/routes/menuPermissions.js'
import offlineLicenseRoutes from './server/routes/offlineLicense.js'
import pricingInquiryRoutes from './server/routes/pricingInquiry.js'
import resourcesRoutes from './server/routes/resources.js'
import licenseRoutes from './server/routes/licenses.js'
import geoRoutes from './server/routes/geo.js'
import forumRoutes from './server/routes/forum.js'
import forumAdminRoutes from './server/routes/forumAdmin.js'
import { deliverMail } from './server/mailer.js'
import { getSettings } from './server/settings.js'
import { getTemplate, renderTemplate, htmlToText } from './server/emailTemplates.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

dotenv.config()

const requiredEnv = ['JWT_SECRET', 'DATABASE_URL']
const missingRequiredEnv = requiredEnv.filter((key) => !process.env[key])
if (missingRequiredEnv.length) {
  console.error(`Missing required environment variable(s): ${missingRequiredEnv.join(', ')}. See .env.example.`)
  process.exit(1)
}

const app = express()
const port = process.env.PORT || 8787

// Behind nginx/a reverse proxy in production — needed so express-rate-limit sees the
// real client IP (not the proxy's) instead of rate-limiting every visitor as one.
if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1)
}

const corsOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim())

app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({ origin: corsOrigins, credentials: true }))
// The `verify` callback captures the raw request bytes onto req.rawBody for every request —
// needed by the Razorpay webhook route to verify its HMAC signature, since by the time a route
// handler runs, express.json() has already consumed and discarded the original raw body.
app.use(express.json({ verify: (req, res, buf) => { req.rawBody = buf } }))
app.use(cookieParser())

app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/employee', employeeRoutes)
app.use('/api/tickets', ticketRoutes)
app.use('/api/client', clientRoutes)
app.use('/api/whatsapp', whatsappSettingsRoutes)
app.use('/api/whatsapp/conversations', conversationRoutes)
app.use('/api/whatsapp/flows', chatFlowRoutes)
app.use('/api/menu-permissions', menuPermissionRoutes)
app.use('/api/offline-license', offlineLicenseRoutes)
app.use('/api/pricing-inquiry', pricingInquiryRoutes)
app.use('/api/resources', resourcesRoutes)
app.use('/api/licenses', licenseRoutes)
app.use('/api/geo', geoRoutes)
app.use('/api/forum', forumRoutes)
app.use('/api/admin/forum', forumAdminRoutes)

app.get('/api/google-rating', async (_req, res) => {
  try {
    res.json((await getGoogleRating()) ?? {})
  } catch (error) {
    console.error('Google rating lookup failed:', error.message)
    res.json({})
  }
})

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' })
})

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many enquiries from this address. Try again later.' },
})

app.post('/api/enquiry', enquiryLimiter, async (req, res) => {
  const result = await handleEnquiry(req.body, {
    saveLead: async (data) => {
      let lead
      try {
        lead = await prisma.lead.create({ data })
        return lead
      } finally {
        // Sent even if our own database could not save it. Not awaited: the visitor does not wait.
        sendToCrm(lead ?? data, { city: String(req.body?.city ?? '') })
      }
    },
    notify: async (vars, lead) => {
      const settings = await getSettings()
      if (!settings.smtpHost || !settings.enquiryNotifyEmail) {
        console.error('Enquiry email not sent: SMTP is not configured.')
        return false
      }
      const tpl = await getTemplate('ENQUIRY_STAFF_NOTIFY')
      // The stored template has no contact line, so it goes with the message.
      const contact = String(req.body?.contact ?? '').trim()
      const message = contact && !vars.message.includes(contact) ? `Contact: ${contact}\n${vars.message}` : vars.message
      const { subject, html } = renderTemplate(tpl, { ...vars, message })
      await deliverMail({
        to: settings.enquiryNotifyEmail,
        replyTo: contact.includes('@') ? contact : settings.enquiryReplyTo || undefined,
        subject,
        text: htmlToText(html),
        html,
        meta: { templateKey: 'ENQUIRY_STAFF_NOTIFY', relatedType: 'ENQUIRY', relatedId: lead?.id },
      })
      return true
    },
  })
  res.status(result.status).json(result.body)
})

// On a self-hosted Linux server (not Vercel), this process also serves the built SPA
// so nginx/PM2 only need to point at one Node process. Run `npm run build` first.
if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, 'dist')
  app.use(express.static(distPath, { redirect: false }))
  app.get(/^(?!\/api\/).*/, (req, res) => {
    // A pre-rendered page if there is one, otherwise the plain shell.
    const page = path.join(distPath, path.normalize(req.path), 'index.html')
    res.sendFile(page.startsWith(distPath) && fs.existsSync(page) ? page : path.join(distPath, 'app.html'))
  })
}

app.use((err, req, res, next) => {
  console.error(err)
  if (res.headersSent) return next(err)
  res.status(500).json({ success: false, message: 'Internal server error.' })
})

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})
