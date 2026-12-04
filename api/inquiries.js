import { InquiryError, sendInquiry } from '../server/inquiry-service.js'

const requests = new Map()
const windowMs = 15 * 60 * 1000
const requestLimit = 5

function isRateLimited(request) {
  const forwardedFor = request.headers['x-forwarded-for']
  const ip = (Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor)?.split(',')[0]?.trim()
    || request.socket?.remoteAddress
    || 'unknown'
  const now = Date.now()

  for (const [key, record] of requests) {
    if (record.expiresAt <= now) requests.delete(key)
  }

  const current = requests.get(ip)
  if (current && current.expiresAt > now && current.count >= requestLimit) return true

  requests.set(ip, {
    count: current && current.expiresAt > now ? current.count + 1 : 1,
    expiresAt: current && current.expiresAt > now ? current.expiresAt : now + windowMs,
  })
  return false
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return response.status(405).json({ error: 'Method not allowed.' })
  }

  if (isRateLimited(request)) {
    return response.status(429).json({ error: 'Too many inquiries. Please try again later.' })
  }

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
}
