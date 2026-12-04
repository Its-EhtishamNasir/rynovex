import { Target, Eye, Award } from 'lucide-react'
import './About.css'
export default function About() {
  return (
    <section className="section about" id="about"><div className="container about-grid">
      <div className="about-visual"><div className="about-frame"><div className="about-pattern"><span /><span /><span /><span /></div><div className="about-message"><small>Our approach</small><strong>Think clearly.<br/>Build confidently.</strong></div></div></div>
      <div className="about-copy"><span className="eyebrow">About Rynovex</span><h2>Your partner in digital growth</h2><p>We help businesses establish a stronger digital presence through technology, creativity, and marketing. Our approach combines practical strategy with thoughtful execution.</p>
      <div className="about-values"><div><Target /><h3>Our mission</h3><p>Turn ambitious ideas into useful, effective digital experiences.</p></div><div><Eye /><h3>Our vision</h3><p>Create lasting partnerships built on clarity and measurable progress.</p></div></div>
      <div className="why-line"><Award /><span><strong>Quality-first delivery</strong><small>Clean communication. Modern technology. Long-term thinking.</small></span></div></div>
    </div></section>
  )
}
