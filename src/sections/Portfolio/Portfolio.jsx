import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Building2,
  Briefcase,
  HeartPulse,
  ShoppingBag,
  Utensils,
} from 'lucide-react'
import './Portfolio.css'

const industries = [
  { id: 'retail', label: 'Retail & E-commerce', Icon: ShoppingBag },
  { id: 'healthcare', label: 'Healthcare & Wellness', Icon: HeartPulse },
  { id: 'education', label: 'Education', Icon: BookOpen },
  { id: 'real-estate', label: 'Real Estate', Icon: Building2 },
  { id: 'hospitality', label: 'Hospitality & Food', Icon: Utensils },
  { id: 'professional-services', label: 'Professional Services', Icon: Briefcase },
]

export default function Portfolio() {
  const [activeIndustry, setActiveIndustry] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const visibleIndustries = [-1, 0, 1].map((offset) => {
    const index = (activeIndustry + offset + industries.length) % industries.length
    return { ...industries[index], index }
  })

  useEffect(() => {
    if (isPaused) return undefined

    const interval = window.setInterval(() => {
      setActiveIndustry((current) => (current + 1) % industries.length)
    }, 2800)

    return () => window.clearInterval(interval)
  }, [isPaused])

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false)
  }

  return (
    <section className="section industries-section" id="portfolio" aria-labelledby="industries-title">
      <div className="container industries-layout">
        <div className="industries-copy">
          <span className="eyebrow">Who we support</span>
          <h2 id="industries-title">Industries we serve</h2>
          <p>
            Every industry has its own customers and challenges. We help businesses
            strengthen their digital presence with thoughtful design, technology,
            and marketing.
          </p>

          <div
            className="industry-list"
            role="group"
            aria-label="Select an industry"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={handleBlur}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                className="industry-list-items"
                key={activeIndustry}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeInOut' }}
              >
                {visibleIndustries.map(({ id, label, Icon, index }) => {
                  const isActive = index === activeIndustry
                  return (
                    <button
                      type="button"
                      key={id}
                      className={isActive ? 'active' : ''}
                      aria-pressed={isActive}
                      onClick={() => setActiveIndustry(index)}
                    >
                      <span className="industry-icon">
                        <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="industry-label">{label}</span>
                    </button>
                  )
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <a className="industries-cta" href="#contact">
            Let&apos;s talk <ArrowRight size={17} />
          </a>
        </div>

        <div className="industries-photo">
          <img
            src="/industry-team.jpg"
            alt="A team collaborating around a table with laptops"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
