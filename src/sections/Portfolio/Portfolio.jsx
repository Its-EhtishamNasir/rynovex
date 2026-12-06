import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe2,
  Megaphone,
  Palette,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import './Portfolio.css'

const capabilities = [
  {
    id: 'websites',
    label: 'Websites',
    Icon: Globe2,
    title: 'A website that makes your value clear.',
    description: 'Thoughtful design and dependable development, shaped around your business and the people you want to reach.',
    points: ['Brand-led design', 'Responsive development', 'Clear user journeys'],
    previewEyebrow: 'A better first impression',
    previewTitle: 'Make your next move online.',
    previewDescription: 'A digital home designed to bring your story into focus.',
  },
  {
    id: 'stores',
    label: 'Online stores',
    Icon: ShoppingBag,
    title: 'A smoother way to shop and sell.',
    description: 'Give customers a considered shopping experience, from discovering your products to completing an order.',
    points: ['Product discovery', 'Simple checkout', 'Storefront design'],
    previewEyebrow: 'Made for the modern shopper',
    previewTitle: 'Good things are easy to find.',
    previewDescription: 'A considered storefront that keeps the focus on what you make.',
  },
  {
    id: 'branding',
    label: 'Brand identity',
    Icon: Palette,
    title: 'A brand that feels unmistakably yours.',
    description: 'Build a consistent visual language that helps your business show up with clarity wherever it meets people.',
    points: ['Visual direction', 'Distinctive identity', 'Consistent assets'],
    previewEyebrow: 'A clear point of view',
    previewTitle: 'Show the world who you are.',
    previewDescription: 'Distinctive details, thoughtfully brought together across every touchpoint.',
  },
  {
    id: 'campaigns',
    label: 'Campaigns',
    Icon: Megaphone,
    title: 'Campaigns with a clear direction.',
    description: 'Connect the right message, creative, and channels to help your next marketing idea find its audience.',
    points: ['Campaign creative', 'Channel planning', 'Audience-first messaging'],
    previewEyebrow: 'Bring your next idea to life',
    previewTitle: 'Make every message count.',
    previewDescription: 'A connected campaign experience, built around a story worth sharing.',
  },
]

export default function Portfolio() {
  const prefersReducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const active = capabilities[activeIndex]
  const Icon = active.Icon

  useEffect(() => {
    if (prefersReducedMotion || isHovered || hasFocus) return undefined

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % capabilities.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [hasFocus, isHovered, prefersReducedMotion])

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
  }

  return (
    <section
      className="section section-soft capabilities-section"
      id="portfolio"
      aria-labelledby="capabilities-title"
    >
      <div className="container">
        <div className="section-heading capability-heading">
          <span className="eyebrow">Ideas into experiences</span>
          <h2 id="capabilities-title">Digital experiences, brought to life</h2>
          <p>
            Websites, online stores, brand identities, and campaigns - thoughtfully
            designed around your goals.
          </p>
        </div>

        <div
          className="capability-showcase"
          data-capability={active.id}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={handleBlur}
        >
          <div className="capability-copy">
            <div className="capability-kicker">
              <span><i /> What we create</span>
              <span className="capability-count">
                0{activeIndex + 1}<b>/</b>0{capabilities.length}
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="capability-message"
                key={active.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
              >
                <div className="capability-icon"><Icon size={22} /></div>
                <h3>{active.title}</h3>
                <p>{active.description}</p>
                <ul className="capability-points">
                  {active.points.map((point) => (
                    <li key={point}><Check size={16} />{point}</li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="capability-options" role="group" aria-label="Choose a capability">
              {capabilities.map((capability, index) => {
                const OptionIcon = capability.Icon
                return (
                  <button
                    type="button"
                    key={capability.id}
                    className={index === activeIndex ? 'active' : ''}
                    aria-pressed={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                  >
                    <OptionIcon size={17} />
                    <span>{capability.label}</span>
                  </button>
                )
              })}
            </div>

            <a className="capability-cta" href="#contact">
              Let&apos;s talk about your idea <ArrowRight size={17} />
            </a>
          </div>

          <div
            className="capability-visual"
            data-capability={active.id}
            aria-hidden="true"
          >
            <div className="preview-label"><span /> Interactive concept preview</div>
            <div className="preview-browser">
              <div className="preview-browser-bar">
                <div className="preview-dots"><i /><i /><i /></div>
                <span>rynovex.studio</span>
                <div className="preview-menu"><i /><i /><i /></div>
              </div>

              <div className="preview-website">
                <div className="preview-nav">
                  <span className="preview-brand"><b>R</b> Rynovex</span>
                  <span className="preview-nav-links">Studio&nbsp;&nbsp;&nbsp; Services&nbsp;&nbsp;&nbsp; About</span>
                  <span className="preview-nav-cta">Let&apos;s talk <ArrowUpRight size={12} /></span>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    className="preview-content"
                    key={active.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                  >
                    <div className="preview-intro">
                      <div className="preview-copy">
                        <span className="preview-eyebrow">{active.previewEyebrow}</span>
                        <h3>{active.previewTitle}</h3>
                        <p>{active.previewDescription}</p>
                        <span className="preview-link">Explore what&apos;s possible <ArrowRight size={12} /></span>
                      </div>
                      <div className="preview-art">
                        <div className="preview-art-orbit" />
                        <div className="preview-art-card">
                          <span className="preview-art-mark"><Icon size={27} /></span>
                          <span className="preview-art-line" />
                          <span className="preview-art-line short" />
                          <span className="preview-art-chip">Thoughtfully made</span>
                        </div>
                        <Sparkles className="preview-art-spark" size={17} />
                      </div>
                    </div>

                    <div className="preview-features">
                      {active.points.map((point, index) => (
                        <div className="preview-feature" key={point}>
                          <span>0{index + 1}</span>
                          <b>{point}</b>
                          <ArrowUpRight size={13} />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="preview-caption">
              <span>01 — 04</span>
              <span>Concept preview - Not a client project</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
