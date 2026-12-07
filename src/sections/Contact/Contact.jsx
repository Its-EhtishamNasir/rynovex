import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import './Contact.css'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    setMessage('')

    const form = event.currentTarget
    const formData = new FormData(form)
    const inquiry = Object.fromEntries(formData.entries())

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
      })
      const responseText = await response.text()
      let result = {}

      if (responseText) {
        try {
          result = JSON.parse(responseText)
        } catch {
          if (!response.ok) {
            throw new Error('The inquiry server is unavailable. Restart the app with `npm run dev` and try again.')
          }
          throw new Error('The inquiry server returned an invalid response. Please try again.')
        }
      }

      if (!response.ok) {
        throw new Error(result.error || `Unable to send your inquiry (server error ${response.status}). Please try again.`)
      }
      if (typeof result.message !== 'string') {
        throw new Error('The inquiry server returned an invalid response. Please try again.')
      }

      setStatus('success')
      setMessage(result.message)
      form.reset()
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof TypeError
        ? 'Could not reach the inquiry server. Start the app with `npm run dev`, then try again.'
        : error instanceof Error ? error.message : 'Unable to send your inquiry. Please try again.')
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-wrap">
        <div className="contact-copy">
          <span className="eyebrow">Get A Quote</span>
          <h2>Have a project in mind?</h2>
          <p>Tell us where you want to go. We’ll help you define the best next step.</p>
          <div className="contact-details">
            <div><MapPin /><span><small>Address</small><strong>Pakistan, Rahim Yar Khan</strong></span></div>
            <div><Mail /><span><small>Email</small><strong>rynovex.ai@gmail.com</strong></span></div>
            <div><Phone /><span><small>Phone</small><strong>+92 3360716389</strong></span></div>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-grid">
            <label>Full Name<input name="name" required maxLength="120" placeholder="Your name" /></label>
            <label>Email Address<input name="email" type="email" required maxLength="254" placeholder="you@company.com" /></label>
            <label>Phone Number<input name="phone" type="tel" maxLength="50" placeholder="+92 3360716389" /></label>
            <label>Select Service
              <select name="service" defaultValue="">
                <option value="" disabled>Choose a service</option>
                <option>Web Development</option><option>UI/UX Design</option><option>E-Commerce</option>
                <option>Maintenance &amp; Support</option><option>CMS Development</option><option>Python Automation &amp; AI</option>
              </select>
            </label>
          </div>
          <label>Project Budget
            <select name="budget" defaultValue="">
              <option value="" disabled>Select a range</option>
              <option>Under $1,000</option><option>$1,000–$5,000</option>
              <option>$5,000–$10,000</option><option>$10,000+</option>
            </select>
          </label>
          <label>Project Description<textarea name="description" rows="5" maxLength="5000" placeholder="Tell us about your goals, scope, and timeline" /></label>
          <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex="-1" autoComplete="off" /></label>
          {message && <p className={`form-note ${status === 'error' ? 'form-error' : ''}`} role="status">{message}</p>}
          <button className="submit-btn" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Submit Inquiry'} <Send size={17} />
          </button>
        </form>
      </div>
    </section>
  )
}
