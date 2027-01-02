import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { buildCrmLead, sendToCrm, toCrmPhone } from './crm.js'

const lead = { id: 'abc', name: 'Ravi', company: null, phone: '98765 43210', email: null, source: 'Website Enquiry', notes: 'Need billing' }
const env = { CRM_API_KEY: 'test-key' }
const reply = (status, body = {}) => ({ ok: status < 300, status, json: async () => body })

describe('CRM lead forwarding', () => {
  it('writes Indian and international numbers in full', () => {
    assert.equal(toCrmPhone('98765 43210'), '+919876543210')
    assert.equal(toCrmPhone('098765-43210'), '+919876543210')
    assert.equal(toCrmPhone('+65 9035 6479'), '+6590356479')
    assert.equal(toCrmPhone('12345'), null)
  })

  it('builds a website lead', () => {
    const payload = buildCrmLead(lead, { city: 'Thanjavur' })
    assert.equal(payload.phone, '+919876543210')
    assert.equal(payload.lead_source, 'website')
    assert.equal(payload.city, 'Thanjavur')
    assert.match(payload.notes, /Website Enquiry\nNeed billing/)
  })

  it('adds a note to the existing lead when the CRM already has the person', async () => {
    const calls = []
    const fetchImpl = async (url, options) => {
      calls.push([url, options])
      return calls.length === 1 ? reply(409, { existing_lead_id: 'L1' }) : reply(201)
    }
    assert.equal(await sendToCrm(lead, {}, { fetchImpl, env }), true)
    assert.match(calls[1][0], /\/leads\/L1\/activities$/)
    assert.equal(calls[0][1].headers.Authorization, 'Bearer test-key')
    assert.equal(calls[0][1].headers['Idempotency-Key'], 'website-abc')
  })

  it('never throws, and sends nothing without a key or a phone', async () => {
    const never = async () => assert.fail('should not be called')
    assert.equal(await sendToCrm(lead, {}, { fetchImpl: never, env: {} }), false)
    assert.equal(await sendToCrm({ ...lead, phone: null }, {}, { fetchImpl: never, env }), false)
    assert.equal(await sendToCrm(lead, {}, { fetchImpl: async () => { throw new Error('offline') }, env }), false)
  })
})
