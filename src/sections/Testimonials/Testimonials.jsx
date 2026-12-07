import { ArrowRight } from 'lucide-react'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section className="experience-banner" aria-labelledby="partner-experience-title">
      <img
        className="experience-banner-image"
        src="/team-collaboration.jpg"
        alt="A team discussing a project together around a table"
        loading="lazy"
        decoding="async"
      />
      <div className="experience-banner-overlay" />
      <div className="experience-banner-content">
        <span className="experience-banner-eyebrow">The Rynovex experience</span>
        <h2 id="partner-experience-title">Good work starts with a good conversation.</h2>
        <p>Tell us what you’re building. We’ll help you find the right digital solution.</p>
        <a className="experience-banner-cta" href="#contact">
          Let’s talk <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
