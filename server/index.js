import 'dotenv/config'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import { InquiryError, sendInquiry } from './inquiry-service.js'

const app = express()
const port = Number(process.env.PORT || 3001)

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
    try {
      const result = await sendInquiry(request.body)
      return response.status(200).json(result)
    } catch (error) {
      if (error instanceof InquiryError) {
        return response.status(error.status).json({ error: error.message })
      }
      console.error('Inquiry request failed:', error.message)
      return response.status(500).json({ error: 'Unable to process the inquiry right now.' })
    }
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
