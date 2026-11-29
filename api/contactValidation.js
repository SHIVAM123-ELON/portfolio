const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { valid: false, error: 'Please submit a valid contact form.' }
  }

  const { name, email, subject, message } = payload
  if (![name, email, subject, message].every((value) => typeof value === 'string')) {
    return { valid: false, error: 'Please complete all contact form fields.' }
  }

  const data = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: subject.trim(),
    message: message.trim(),
  }

  if (!data.name || data.name.length > 100 || /[\r\n]/.test(data.name)) {
    return { valid: false, error: 'Name must be between 1 and 100 characters.' }
  }
  if (!data.email || data.email.length > 254 || !emailPattern.test(data.email)) {
    return { valid: false, error: 'Enter a valid email address.' }
  }
  if (!data.subject || data.subject.length > 150 || /[\r\n]/.test(data.subject)) {
    return { valid: false, error: 'Subject must be between 1 and 150 characters.' }
  }
  if (!data.message || data.message.length > 5000) {
    return { valid: false, error: 'Message must be between 1 and 5000 characters.' }
  }

  return { valid: true, data }
}
