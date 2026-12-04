import nodemailer from 'nodemailer'

export class InquiryError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

const clean = (value, maxLength) =>
  typeof value === 'string' ? value.trim().replace(/\r/g, '').slice(0, maxLength) : ''

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])

export async function sendInquiry(body) {
  const { name, email, phone = '', service = '', budget = '', description = '', website = '' } = body ?? {}

  if (website) {
    throw new InquiryError(400, 'Invalid form submission.')
  }

  const inquiry = {
    name: clean(name, 120),
    email: clean(email, 254),
    phone: clean(phone, 50),
    service: clean(service, 100),
    budget: clean(budget, 100),
    description: clean(description, 5000),
  }

  if (!inquiry.name || !inquiry.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) {
    throw new InquiryError(400, 'Enter your name and a valid email address.')
  }

  const gmailUser = process.env.GMAIL_USER
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  const recipient = process.env.CONTACT_EMAIL || 'rynovex.ai@gmail.com'
  if (!gmailUser || !appPassword) {
    console.error('Email delivery is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD.')
    throw new InquiryError(503, 'Email is not configured yet. Please contact us directly.')
  }

  const lines = [
    ['Name', inquiry.name],
    ['Email', inquiry.email],
    ['Phone', inquiry.phone || 'Not provided'],
    ['Service', inquiry.service || 'Not selected'],
    ['Budget', inquiry.budget || 'Not provided'],
    ['Project description', inquiry.description || 'Not provided'],
  ]

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: gmailUser, pass: appPassword },
  })

  try {
    await transporter.sendMail({
      from: `"Rynovex Website" <${gmailUser}>`,
      to: recipient,
      replyTo: inquiry.email,
      subject: 'New website inquiry from Rynovex website',
      text: lines.map(([label, value]) => `${label}:\n${value}`).join('\n\n'),
      html: `<h2>New website inquiry</h2>${lines.map(([label, value]) =>
        `<p><strong>${escapeHtml(label)}:</strong><br>${escapeHtml(value).replace(/\n/g, '<br>')}</p>`,
      ).join('')}`,
    })
  } catch (error) {
    console.error('Unable to deliver website inquiry email:', error.message)
    throw new InquiryError(502, 'We could not send your inquiry right now. Please try again later.')
  } finally {
    transporter.close()
  }

  return { message: 'Your inquiry has been sent successfully.' }
}
