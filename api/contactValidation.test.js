import test from 'node:test'
import assert from 'node:assert/strict'
import { validateContactPayload } from './contactValidation.js'

test('trims and normalizes valid contact data', () => {
  const result = validateContactPayload({
    name: '  Ada Lovelace ',
    email: ' ADA@example.com ',
    subject: ' Project inquiry ',
    message: ' Hello there ',
  })

  assert.deepEqual(result, {
    valid: true,
    data: {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      subject: 'Project inquiry',
      message: 'Hello there',
    },
  })
})

test('rejects invalid emails and missing required fields', () => {
  assert.equal(validateContactPayload({
    name: 'Ada',
    email: 'not-an-email',
    subject: 'Question',
    message: 'Hello',
  }).valid, false)

  assert.equal(validateContactPayload({
    name: 'Ada',
    email: 'ada@example.com',
    subject: '',
    message: 'Hello',
  }).valid, false)
})

test('rejects oversized content and non-object payloads', () => {
  assert.equal(validateContactPayload({
    name: 'Ada',
    email: 'ada@example.com',
    subject: 'Question',
    message: 'x'.repeat(5001),
  }).valid, false)
  assert.equal(validateContactPayload(null).valid, false)
})
