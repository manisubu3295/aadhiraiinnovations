// Copies a website lead into the CRM (crm.aadhiraiinnovations.com) through its /api/v1 API. Needs
// CRM_API_KEY in .env, a key with the leads:write and activities:write scopes. The website keeps
// its own copy of every lead, so a CRM problem is logged and never shown to the visitor.
const DEFAULT_URL = 'https://crm.aadhiraiinnovations.com/api/v1'

const cut = (value, max) => String(value ?? '').trim().slice(0, max) || undefined

// The CRM refuses the whole lead if the phone is not a full number, so use its own rules: an
// Indian mobile, or any number written with its country code.
export function toCrmPhone(raw) {
  const digits = String(raw ?? '').replace(/[\s\-().]/g, '')
  if (/^\+[1-9]\d{7,14}$/.test(digits)) return digits
  if (/^00[1-9]\d{7,14}$/.test(digits)) return `+${digits.slice(2)}`
  if (/^0?[6-9]\d{9}$/.test(digits)) return `+91${digits.slice(-10)}`
  if (/^91[6-9]\d{9}$/.test(digits)) return `+${digits}`
  return null
}

export function buildCrmLead(lead, { city, product } = {}) {
  const phone = toCrmPhone(lead.phone)
  const email = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(lead.email ?? '') ? lead.email : undefined
  const notes = [lead.source, !phone && lead.phone && `Phone as typed: ${lead.phone}`, lead.notes]
  return {
    contact_name: cut(lead.name, 200),
    company_name: cut(lead.company, 200),
    phone: phone ?? undefined,
    email: cut(email, 150),
    city: cut(city, 100),
    product_interest: cut(product, 150),
    lead_source: 'website',
    tags: ['website'],
    notes: cut(notes.filter(Boolean).join('\n'), 10000),
  }
}

export async function sendToCrm(lead, extra, { fetchImpl = fetch, env = process.env } = {}) {
  const label = `${lead.source} lead ${lead.id ?? '(not saved)'}`
  try {
    if (!env.CRM_API_KEY) {
      console.warn(`CRM_API_KEY is not set: ${label} was not sent to the CRM.`)
      return false
    }
    const payload = buildCrmLead(lead, extra)
    if (!payload.phone) {
      console.warn(`${label} has no usable phone number, which the CRM requires.`)
      return false
    }

    const base = env.CRM_API_URL || DEFAULT_URL
    const post = (path, body, key) =>
      fetchImpl(`${base}${path}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${env.CRM_API_KEY}`,
          ...(key && { 'Idempotency-Key': key }),
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(8000),
      })

    const res = await post('/leads', payload, lead.id && `website-${lead.id}`)
    if (res.ok) return true

    const error = await res.json().catch(() => ({}))
    // Someone already in the CRM: record the new enquiry on their lead instead.
    if (res.status === 409 && error.existing_lead_id) {
      const note = await post(`/leads/${error.existing_lead_id}/activities`, {
        type: 'note',
        title: cut(`Website: ${lead.source}`, 300),
        description: payload.notes,
      }, lead.id && `website-note-${lead.id}`)
      if (note.ok) return true
      throw new Error(`CRM activity ${note.status}`)
    }
    throw new Error(`CRM ${res.status} ${error.code ?? ''} ${error.message ?? ''}`)
  } catch (error) {
    console.error(`Could not send ${label} to the CRM:`, error.message)
    return false
  }
}
