import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import mongoose from 'mongoose'
import nodemailer from 'nodemailer'
import ContactMessage from './models/ContactMessage.js'
import { validateContactPayload } from './contactValidation.js'

const app = express()
const port = Number(process.env.PORT) || 3001
const allowedOrigins = new Set([process.env.CLIENT_URL].filter(Boolean))

if (process.env.NODE_ENV !== 'production') {
  allowedOrigins.add('http://localhost:5173')
  allowedOrigins.add('http://127.0.0.1:5173')
}

app.disable('x-powered-by')
app.use(helmet())
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      callback(null, true)
      return
    }
    callback(new Error('Origin not allowed by CORS'))
  },
  methods: ['POST'],
  allowedHeaders: ['Content-Type'],
}))
app.use(express.json({ limit: '10kb' }))

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages were submitted. Please try again later.' },
})

const emailSettings = [
  process.env.EMAIL_HOST,
  process.env.EMAIL_PORT,
  process.env.EMAIL_USER,
  process.env.EMAIL_PASSWORD,
  process.env.EMAIL_FROM,
  process.env.CONTACT_RECEIVER_EMAIL,
]
const emailConfigured = emailSettings.every((value) => Boolean(value?.trim()))
const emailTransporter = emailConfigured
  ? nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: Number(process.env.EMAIL_PORT) === 465,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  })
  : null
const resendApiKey = process.env.RESEND_API_KEY
const resendSender = process.env.CONTACT_FROM_EMAIL || process.env.EMAIL_FROM
const resendReceiver = process.env.CONTACT_TO_EMAIL || process.env.CONTACT_RECEIVER_EMAIL

async function sendWithResend({ to, replyTo, subject, text, html }) {
  if (!resendApiKey || !resendSender || !resendReceiver) {
    return false
  }
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: resendSender,
      to: [to],
      reply_to: replyTo,
      subject,
      text,
      html,
    }),
  })
  if (!response.ok) {
    const result = await response.json().catch(() => ({}))
    throw new Error(result.message || 'Resend rejected the email.')
  }
  return true
}

let databaseReady = false
mongoose.connection.on('connected', () => { databaseReady = true })
mongoose.connection.on('disconnected', () => { databaseReady = false })

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
      databaseReady = true
      console.info('Contact database connected.')
    })
    .catch((error) => {
      databaseReady = false
      console.error('Contact database connection failed:', error.message)
    })
} else {
  console.warn('Contact API is running without a database. Set MONGODB_URI to accept messages.')
}

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
    database: databaseReady ? 'connected' : 'unavailable',
    email: emailConfigured ? 'configured' : 'not_configured',
  })
})

app.post('/api/contact', contactLimiter, async (request, response) => {
  if (typeof request.body?.website === 'string' && request.body.website.trim()) {
    response.status(400).json({ error: 'Invalid submission.' })
    return
  }

  const validation = validateContactPayload(request.body)
  if (!validation.valid) {
    response.status(400).json({ error: validation.error })
    return
  }

  if (!databaseReady || mongoose.connection.readyState !== 1) {
    response.status(503).json({
      error: 'The message service is temporarily unavailable. Please try again later.',
    })
    return
  }

  let savedMessage
  try {
    savedMessage = await ContactMessage.create({
      ...validation.data,
      notificationStatus: emailConfigured ? 'pending' : 'not_configured',
    })
  } catch (error) {
    console.error('Contact message could not be stored:', error.message)
    response.status(503).json({
      error: 'Your message could not be saved. Please try again later.',
    })
    return
  }

  if (!emailTransporter && !(resendApiKey && resendSender && resendReceiver)) {
    response.status(202).json({
      status: 'saved',
      deliveryStatus: 'not_configured',
      message: 'Your message was saved, but email notifications are not configured.',
    })
    return
  }

  try {
    const notificationText = [
        `Name: ${validation.data.name}`,
        `Email: ${validation.data.email}`,
        `Subject: ${validation.data.subject}`,
        '',
        validation.data.message,
        '',
        `Submitted: ${savedMessage.createdAt.toISOString()}`,
      ].join('\n')

    if (resendApiKey && resendSender && resendReceiver) {
      await sendWithResend({
        to: resendReceiver,
        replyTo: validation.data.email,
        subject: `[Portfolio contact] ${validation.data.subject}`,
        text: notificationText,
      })
      await sendWithResend({
        to: validation.data.email,
        replyTo: resendReceiver,
        subject: 'Thanks for contacting Shivam Maurya',
        text: `Hi ${validation.data.name},\n\nThanks for reaching out. Your message was received successfully, and I will get back to you soon.\n\nBest,\nShivam Maurya`,
      })
    } else {
      await emailTransporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: process.env.CONTACT_RECEIVER_EMAIL,
        replyTo: validation.data.email,
        subject: `[Portfolio contact] ${validation.data.subject}`,
        text: notificationText,
      })
    }
  } catch (error) {
    console.error('Contact notification email failed:', error.message)
    savedMessage.notificationStatus = 'failed'
    try {
      await savedMessage.save()
    } catch (saveError) {
      console.error('Failed to update contact notification status:', saveError.message)
    }
    response.status(202).json({
      status: 'saved',
      deliveryStatus: 'failed',
      message: 'Your message was saved, but its email notification could not be sent.',
    })
    return
  }

  savedMessage.notificationStatus = 'sent'
  try {
    await savedMessage.save()
  } catch (error) {
    console.error('Failed to update sent contact notification status:', error.message)
  }

  response.status(201).json({
    status: 'sent',
    deliveryStatus: 'sent',
    message: 'Your message was saved and email notification was sent.',
  })
})

app.use((error, _request, response, next) => {
  if (response.headersSent) {
    next(error)
    return
  }

  if (error?.type === 'entity.too.large') {
    response.status(413).json({ error: 'The submitted form is too large.' })
    return
  }
  if (error instanceof SyntaxError && 'body' in error) {
    response.status(400).json({ error: 'Please submit valid JSON.' })
    return
  }
  if (error.message === 'Origin not allowed by CORS') {
    response.status(403).json({ error: 'This origin is not allowed.' })
    return
  }

  console.error('Unhandled contact API error:', error.message)
  response.status(500).json({ error: 'An unexpected server error occurred.' })
})

app.listen(port, () => {
  console.info(`Contact API listening on port ${port}.`)
})
