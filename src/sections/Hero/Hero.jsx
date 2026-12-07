import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../../components/Button/Button'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
          <span className="hero-label"><span /> Independent digital agency</span>
          <h1>Building digital experiences that <em>grow your business.</em></h1>
          <p>We build polished websites, create WordPress and Shopify experiences, keep your site running smoothly, and automate work with Python and AI.</p>
          <div className="hero-actions">
            <Button href="#contact">Let's Talk <ArrowRight size={18} /></Button>
            <Button href="#services" variant="secondary">Explore Our Services</Button>
          </div>
          <div className="hero-proof"><CheckCircle2 size={17} /> Strategy-led <CheckCircle2 size={17} /> Built for growth</div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration:.75, delay:.12 }}>
          <div className="visual-glow" />
          <div className="dashboard">
            <div className="dash-top"><div className="dash-dots"><i /><i /><i /></div><span>Growth overview</span></div>
            <div className="dash-body">
              <div className="dash-sidebar"><b>R</b><i /><i /><i /><i /></div>
              <div className="dash-main">
                <div className="metric-row"><div><small>Performance</small><strong>84.6%</strong></div><div><small>Engagement</small><strong>+32%</strong></div></div>
                <div className="chart"><span /><span /><span /><span /><span /><span /><span /></div>
                <div className="dash-cards"><div /><div /><div /></div>
              </div>
            </div>
          </div>
          <div className="floating-card card-top"><span>Conversion</span><strong>+18.4%</strong></div>
          <div className="floating-card card-bottom"><span className="status-dot" /><div><small>Campaign status</small><strong>Growing</strong></div></div>
        </motion.div>
      </div>
    </section>
  )
}
