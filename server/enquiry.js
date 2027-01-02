// A website contact-form enquiry. It is saved as a Lead first and then emailed, so a mail failure
// (or missing SMTP settings) does not lose it.
const clean = (value) => String(value ?? '').trim()

// The form has one "phone or email" box; file it under whichever it is.
export function splitContact(contact) {
  const value = clean(contact)
  if (!value) return { email: null, phone: null }
  return value.includes('@') ? { email: value, phone: null } : { email: null, phone: value }
}

export async function handleEnquiry(body, { saveLead, notify }) {
  const name = clean(body?.name)
  const company = clean(body?.company)
  const city = clean(body?.city)
  const message = clean(body?.message)

  if (!name || !message) {
    return { status: 400, body: { success: false, message: 'Name and message are required.' } }
  }

  let lead = null
  try {
    lead = await saveLead({
      name,
      company: company || null,
      ...splitContact(body?.contact),
      source: 'Website Enquiry',
      notes: [city && `City: ${city}`, message].filter(Boolean).join('\n'),
    })
  } catch (error) {
    console.error('Enquiry could not be saved:', error)
  }

  let sent = false
  try {
    sent = await notify({ name, company: company || '-', city: city || '-', message }, lead)
  } catch (error) {
    console.error('Enquiry email send failed:', error)
  }

  if (!lead && !sent) {
    return { status: 500, body: { success: false, message: 'Failed to send enquiry.' } }
  }
  return { status: 200, body: { success: true, message: 'Enquiry sent successfully.' } }
}
