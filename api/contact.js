const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const rateLimits = new Map()
const processedIds = new Map()

function setCors(request, response) {
  const allowedOrigin = process.env.CLIENT_URL
  const origin = request.headers.origin
  if (allowedOrigin && origin && origin !== allowedOrigin) {
    return false
  }
  response.setHeader('Access-Control-Allow-Origin', allowedOrigin || '*')
  response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Idempotency-Key')
  response.setHeader('Vary', 'Origin')
  return true
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  })[character])
}

function validate(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { error: 'Please submit a valid contact form.' }
  }
  const fields = ['name', 'email', 'subject', 'message']
  if (!fields.every((field) => typeof payload[field] === 'string')) {
    return { error: 'Please complete all required fields.' }
  }
  const data = {
    name: payload.name.trim(),
    email: payload.email.trim().toLowerCase(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
  }
  if (!data.name || data.name.length > 100 || /[\r\n]/.test(data.name)) {
    return { error: 'Enter a name containing 1 to 100 characters.' }
  }
  if (!data.email || data.email.length > 254 || !emailPattern.test(data.email)) {
    return { error: 'Enter a valid email address.' }
  }
  if (!data.subject || data.subject.length > 150 || /[\r\n]/.test(data.subject)) {
    return { error: 'Enter a subject containing 1 to 150 characters.' }
  }
  if (!data.message || data.message.length > 5000) {
    return { error: 'Enter a message containing 1 to 5000 characters.' }
  }
  if (typeof payload.website === 'string' && payload.website.trim()) {
    return { error: 'Invalid submission.' }
  }
  return { data }
}

async function resendEmail(payload, idempotencyKey) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
    },
    body: JSON.stringify(payload),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    const detail = result.message || result.error || 'Email provider rejected the request.'
    throw new Error(detail)
  }
  return result
}

export default async function handler(request, response) {
  if (request.method === 'GET') {
    if (!setCors(request, response)) {
      response.status(403).json({ error: 'This origin is not allowed.' })
      return
    }
    response.status(200).json({
      status: 'ok',
      emailConfigured: Boolean(
        process.env.RESEND_API_KEY
        && (process.env.CONTACT_TO_EMAIL || process.env.CONTACT_RECEIVER_EMAIL)
        && (process.env.CONTACT_FROM_EMAIL || process.env.EMAIL_FROM)
      ),
    })
    return
  }

  if (request.method === 'OPTIONS') {
    if (!setCors(request, response)) {
      response.status(403).json({ error: 'This origin is not allowed.' })
      return
    }
    response.status(204).end()
    return
  }

  if (!setCors(request, response)) {
    response.status(403).json({ error: 'This origin is not allowed.' })
    return
  }
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST, OPTIONS')
    response.status(405).json({ error: 'Method not allowed.' })
    return
  }

  const forwarded = request.headers['x-forwarded-for']
  const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0] : request.headers['x-real-ip'])?.trim() || 'unknown'
  const now = Date.now()
  const recent = rateLimits.get(ip) || []
  const active = recent.filter((timestamp) => now - timestamp < 15 * 60 * 1000)
  if (active.length >= 5) {
    response.status(429).json({ error: 'Too many messages. Please try again later.' })
    return
  }

  const validation = validate(request.body)
  if (validation.error) {
    response.status(400).json({ error: validation.error })
    return
  }

  const idempotencyKey = typeof request.headers['x-idempotency-key'] === 'string'
    ? request.headers['x-idempotency-key'].trim()
    : ''
  if (idempotencyKey) {
    const previous = processedIds.get(idempotencyKey)
    if (previous && now - previous < 10 * 60 * 1000) {
      response.status(200).json({
        status: 'sent',
        deliveryStatus: 'sent',
        message: 'Your message was sent successfully.',
      })
      return
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const receiver = process.env.CONTACT_TO_EMAIL
    || process.env.CONTACT_RECEIVER_EMAIL
    || 'shivam9794089@gmail.com'
  const sender = process.env.CONTACT_FROM_EMAIL
    || process.env.EMAIL_FROM
  if (!apiKey || !receiver || !sender) {
    response.status(503).json({
      error: 'Email delivery is not configured yet.',
      code: 'EMAIL_NOT_CONFIGURED',
    })
    return
  }

  rateLimits.set(ip, [...active, now])

  const { data } = validation
  const safeName = escapeHtml(data.name)
  const safeEmail = escapeHtml(data.email)
  const safeSubject = escapeHtml(data.subject)
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br>')
  const submittedAt = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date())

  try {
    await resendEmail({
      from: sender,
      to: [receiver],
      reply_to: data.email,
      subject: `[Portfolio] ${data.subject}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\nSubmitted: ${submittedAt}\n\n${data.message}`,
      html: `
        <div style="background:#080a10;padding:32px;font-family:Arial,sans-serif;color:#eef1f7">
          <div style="max-width:620px;margin:auto;background:#10141f;border:1px solid #263248;border-radius:14px;padding:28px">
            <p style="color:#438aff;font-size:12px;font-weight:bold;text-transform:uppercase">Portfolio Contact</p>
            <h1 style="margin:8px 0 20px;font-size:26px">New message from ${safeName}</h1>
            <p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <p><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p>
            <hr style="border:0;border-top:1px solid #263248;margin:20px 0">
            <p style="line-height:1.7">${safeMessage}</p>
          </div>
        </div>
      `,
    }, `notification-${idempotencyKey}`)

    await resendEmail({
      from: sender,
      to: [data.email],
      reply_to: receiver,
      subject: 'Thanks for contacting Shivam Maurya',
      text: `Hi ${data.name},\n\nThanks for reaching out. Your message was received successfully, and I will get back to you soon.\n\nBest,\nShivam Maurya`,
      html: `
        <div style="background:#080a10;padding:32px;font-family:Arial,sans-serif;color:#eef1f7">
          <div style="max-width:620px;margin:auto;background:#10141f;border:1px solid #263248;border-radius:14px;padding:28px">
            <p style="color:#438aff;font-size:12px;font-weight:bold;text-transform:uppercase">Message Received</p>
            <h1 style="margin:8px 0 16px;font-size:24px">Thanks for reaching out, ${safeName}.</h1>
            <p style="line-height:1.7;color:#b7bfd0">Your message was received successfully. I’ll get back to you soon.</p>
            <p style="margin-top:24px">Best,<br><strong>Shivam Maurya</strong></p>
          </div>
        </div>
      `,
    }, `confirmation-${idempotencyKey}`)

    if (idempotencyKey) processedIds.set(idempotencyKey, now)
    response.status(201).json({
      status: 'sent',
      deliveryStatus: 'sent',
      message: 'Your message was sent successfully.',
    })
  } catch (error) {
    console.error('Portfolio contact email failed:', error.message)
    response.status(502).json({
      error: 'Your message could not be delivered. Please try again later.',
    })
  }
}
