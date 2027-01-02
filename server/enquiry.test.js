import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { handleEnquiry, splitContact } from './enquiry.js'
import { renderTemplate, htmlToText } from './emailTemplates.js'

const body = { name: 'Ravi', contact: '98765 43210', city: 'Thanjavur', message: 'Need billing software' }
const fail = async () => { throw new Error('down') }

describe('website enquiry', () => {
  it('saves the lead even when the email fails', async () => {
    let saved
    const result = await handleEnquiry(body, { saveLead: async (data) => (saved = data), notify: fail })
    assert.equal(result.status, 200)
    assert.equal(saved.phone, '98765 43210')
    assert.equal(saved.source, 'Website Enquiry')
    assert.match(saved.notes, /City: Thanjavur\nNeed billing software/)
  })

  it('still succeeds on email alone if saving fails, and errors when both fail', async () => {
    assert.equal((await handleEnquiry(body, { saveLead: fail, notify: async () => true })).status, 200)
    assert.equal((await handleEnquiry(body, { saveLead: fail, notify: async () => false })).status, 500)
  })

  it('rejects an empty message without saving', async () => {
    const result = await handleEnquiry({ name: 'Ravi' }, { saveLead: fail, notify: fail })
    assert.equal(result.status, 400)
  })

  it('files an address as email, anything else as phone', () => {
    assert.deepEqual(splitContact('a@b.in'), { email: 'a@b.in', phone: null })
    assert.deepEqual(splitContact(''), { email: null, phone: null })
  })
})

describe('email templates', () => {
  const template = { subject: 'From {{name}}', bodyHtml: '<p>{{name}}</p><p>{{message}}</p>' }

  it('shows HTML typed into a form as text, and keeps line breaks', () => {
    const { subject, html } = renderTemplate(template, { name: 'A & B', message: '<a href="x">win</a>\nbye' })
    assert.equal(subject, 'From A & B')
    assert.equal(html, '<p>A &amp; B</p><p>&lt;a href=&quot;x&quot;&gt;win&lt;/a&gt;<br/>bye</p>')
    assert.equal(htmlToText(html), 'A & B\n\n<a href="x">win</a>\nbye')
  })
})
