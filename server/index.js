import 'dotenv/config'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import nodemailer from 'nodemailer'

const app = express()
const port = Number(process.env.PORT || 3001)
const recipient = process.env.CONTACT_EMAIL || 'rynovex.ai@gmail.com'

app.disable('x-powered-by')
app.use(express.json({ limit: '20kb' }))

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.post(
  '/api/inquiries',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many inquiries. Please try again later.' },
  }),
  async (request, response) => {
    const { name, email, phone = '', service = '', budget = '', description = '', website = '' } = request.body ?? {}

    if (website) {
      return response.status(400).json({ error: 'Invalid form submission.' })
    }

    const clean = (value, maxLength) =>
      typeof value === 'string' ? value.trim().replace(/\r/g, '').slice(0, maxLength) : ''
    const inquiry = {
      name: clean(name, 120),
      email: clean(email, 254),
      phone: clean(phone, 50),
      service: clean(service, 100),
      budget: clean(budget, 100),
      description: clean(description, 5000),
    }

    if (!inquiry.name || !inquiry.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) {
      return response.status(400).json({ error: 'Enter your name and a valid email address.' })
    }

    const gmailUser = process.env.GMAIL_USER
    const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
    if (!gmailUser || !appPassword) {
      console.error('Email delivery is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD.')
      return response.status(503).json({ error: 'Email is not configured yet. Please contact us directly.' })
    }

    const escapeHtml = (value) =>
      value.replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character])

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
      return response.status(502).json({ error: 'We could not send your inquiry right now. Please try again later.' })
    }

    return response.status(200).json({ message: 'Your inquiry has been sent successfully.' })
  },
)

app.use((error, _request, response, _next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'Request must contain valid JSON.' })
  }
  if (error.type === 'entity.too.large') {
    return response.status(413).json({ error: 'Inquiry is too large.' })
  }

  console.error('Inquiry request failed:', error.message)
  return response.status(500).json({ error: 'Unable to process the inquiry right now.' })
})

app.listen(port, () => {
  console.log(`Rynovex inquiry backend listening on http://localhost:${port}`)
})
