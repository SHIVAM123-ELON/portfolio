import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react'
import {
  contactConfig,
  EMAIL_ADDRESS,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION,
  WHATSAPP_NUMBER,
} from '../config/contact'

const initialForm = { name: '', email: '', subject: '', message: '', website: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const whatsappMessage = 'Hello Shivam! I visited your portfolio and would like to connect with you.'

function scrollToForm() {
  document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const submissionLock = useRef(false)
  const idempotencyKey = useRef('')

  const updateForm = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    if (status === 'error') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const submit = async (event) => {
    event.preventDefault()
    if (submissionLock.current) return

    const name = form.name.trim()
    const email = form.email.trim()
    const subject = form.subject.trim()
    const message = form.message.trim()

    if (!name || name.length > 100) {
      setStatus('error')
      setFeedback('Enter your name (up to 100 characters).')
      return
    }
    if (!emailPattern.test(email) || email.length > 254) {
      setStatus('error')
      setFeedback('Enter a valid email address.')
      return
    }
    if (!subject || subject.length > 150) {
      setStatus('error')
      setFeedback('Enter a subject (up to 150 characters).')
      return
    }
    if (!message || message.length > 5000) {
      setStatus('error')
      setFeedback('Enter a message (up to 5000 characters).')
      return
    }

    submissionLock.current = true
    if (!idempotencyKey.current) {
      idempotencyKey.current = typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`
    }
    setStatus('loading')
    setFeedback('')

    try {
      const response = await fetch(contactConfig.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Idempotency-Key': idempotencyKey.current,
        },
        body: JSON.stringify({ name, email, subject, message, website: form.website }),
      })
      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        if ([404, 502, 503, 504].includes(response.status) && EMAIL_ADDRESS) {
          const fallbackSubject = `${subject} - Portfolio enquiry`
          const fallbackBody = `Name: ${name}\nEmail: ${email}\n\n${message}`
          setStatus('success')
          setFeedback('Preparing your email. Send it from your email app to complete delivery.')
          setForm(initialForm)
          window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(fallbackSubject)}&body=${encodeURIComponent(fallbackBody)}`
          return
        }
        setStatus('error')
        setFeedback(result.error || 'Your message could not be submitted. Please try again.')
        return
      }

      setForm(initialForm)
      idempotencyKey.current = ''
      if (result.deliveryStatus === 'sent') {
        setStatus('success')
        setFeedback('Message sent successfully. Check your inbox for a confirmation email.')
      } else {
        setStatus('error')
        setFeedback('The email service did not confirm delivery. Please try again.')
      }
    } catch {
      if (EMAIL_ADDRESS) {
        const fallbackSubject = `${subject} - Portfolio enquiry`
        const fallbackBody = `Name: ${name}\nEmail: ${email}\n\n${message}`
        setStatus('success')
        setFeedback('Preparing your email. Send it from your email app to complete delivery.')
        setForm(initialForm)
        window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(fallbackSubject)}&body=${encodeURIComponent(fallbackBody)}`
        return
      }
      setStatus('error')
      setFeedback('The message service could not be reached. Please try again later.')
    } finally {
      submissionLock.current = false
    }
  }

  const emailHref = EMAIL_ADDRESS
    ? `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent('Hello Shivam - portfolio inquiry')}&body=${encodeURIComponent('Hi Shivam,\n\n')}`
    : null
  const whatsappNumber = WHATSAPP_NUMBER.replace(/\D/g, '')
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : null
  const socialLinks = [
    { label: 'GitHub', value: GITHUB_URL, icon: Globe2 },
    { label: 'LinkedIn', value: LINKEDIN_URL, icon: Share2 },
    { label: 'Location', value: LOCATION, icon: MapPin },
  ].filter((item) => item.value)

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-heading contact-heading">
          <span>06 / CONTACT</span>
          <h2>Let&apos;s <em>Connect</em></h2>
          <h3>Have a Project in Mind? Let&apos;s Talk.</h3>
          <p>
            I&apos;m always open to discussing new opportunities, creative ideas, collaborations, and
            interesting projects. Feel free to reach out through your preferred communication channel.
          </p>
        </div>

        <div className="contact-channel-grid">
          <motion.article className="contact-channel-card" whileHover={{ y: -4 }}>
            <div className="contact-channel-icon"><Mail /></div>
            <h3>Email Me</h3>
            <p>Have a question or professional inquiry? Send me an email.</p>
            {emailHref ? (
              <a className="button secondary" href={emailHref}>Send Email <ArrowUpRight size={16} /></a>
            ) : (
              <span className="contact-unconfigured">Email address not configured</span>
            )}
          </motion.article>

          <motion.article className="contact-channel-card" whileHover={{ y: -4 }}>
            <div className="contact-channel-icon whatsapp"><MessageCircle /></div>
            <h3>WhatsApp</h3>
            <p>Want to connect quickly? Send me a message directly on WhatsApp.</p>
            {whatsappHref ? (
              <a className="button secondary" href={whatsappHref} target="_blank" rel="noreferrer">
                Chat on WhatsApp <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="contact-unconfigured">WhatsApp number not configured</span>
            )}
          </motion.article>

          <motion.article className="contact-channel-card" whileHover={{ y: -4 }}>
            <div className="contact-channel-icon message"><Send /></div>
            <h3>Send a Message</h3>
            <p>Share your details and message. I&apos;ll get back to you.</p>
            <button className="button secondary" type="button" onClick={scrollToForm}>
              Go to Contact Form <ArrowDown size={16} />
            </button>
          </motion.article>
        </div>

        <div className="contact-form-layout">
          <motion.form
            id="contact-form"
            className="contact-form-panel"
            onSubmit={submit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="contact-form-title">
              <span>GET IN TOUCH</span>
              <h3>Send a Message</h3>
              <p>Required fields are marked with an asterisk.</p>
            </div>
            <label className="contact-honeypot" aria-hidden="true">
              Website
              <input
                name="website"
                value={form.website}
                onChange={updateForm}
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
            <div className="contact-field-row">
              <label>
                <span>Full Name *</span>
                <input name="name" value={form.name} onChange={updateForm} maxLength={100} autoComplete="name" placeholder="Your full name" required />
              </label>
              <label>
                <span>Email Address *</span>
                <input type="email" name="email" value={form.email} onChange={updateForm} maxLength={254} autoComplete="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label>
              <span>Subject *</span>
              <input name="subject" value={form.subject} onChange={updateForm} maxLength={150} placeholder="Project inquiry" required />
            </label>
            <label>
              <span>Message *</span>
              <textarea name="message" value={form.message} onChange={updateForm} maxLength={5000} rows={6} placeholder="Tell me about your project..." required />
            </label>
            {feedback && (
              <div className={`contact-feedback ${status}`} role={status === 'error' ? 'alert' : 'status'} aria-live="polite">
                {status === 'error' ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
                <span>{feedback}</span>
              </div>
            )}
            <button className="button primary contact-submit" type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? <><LoaderCircle className="contact-spinner" size={17} /> Sending...</> : <>Send Message <Send size={17} /></>}
            </button>
          </motion.form>

          <aside className="contact-details">
            <div>
              <span className="contact-details-kicker">PREFER ANOTHER WAY?</span>
              <h3>Find me here</h3>
            </div>
            {emailHref && (
              <a className="contact-detail-item" href={emailHref}>
                <span><Mail size={18} /></span><div><small>Email Address</small><strong>{EMAIL_ADDRESS}</strong></div>
              </a>
            )}
            {whatsappHref && (
              <a className="contact-detail-item" href={whatsappHref} target="_blank" rel="noreferrer">
                <span><MessageCircle size={18} /></span><div><small>WhatsApp</small><strong>Message Shivam</strong></div>
              </a>
            )}
            {socialLinks.map(({ label, value, icon: Icon }) => {
              const content = <><span><Icon size={18} /></span><div><small>{label}</small><strong>{value}</strong></div></>
              return label === 'Location' ? (
                <div className="contact-detail-item" key={label}>{content}</div>
              ) : (
                <a className="contact-detail-item" href={value} key={label} target="_blank" rel="noreferrer">{content}</a>
              )
            })}
            {!emailHref && !whatsappHref && socialLinks.length === 0 && (
              <p className="contact-details-empty">Add your contact details in <code>src/config/contact.js</code> to display them here.</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
