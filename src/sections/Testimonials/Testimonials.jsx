import { Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import './Testimonials.css'
export default function Testimonials() {
 return <section className="section section-soft"><div className="container"><div className="section-heading center"><span className="eyebrow">Testimonials</span><h2>What future partners may say</h2><p>Example testimonial content shown only as a design placeholder.</p></div><div className="testimonials-grid">{testimonials.map((t,i)=><article key={i}><Quote/><p>“{t.quote}”</p><small>{t.label}</small></article>)}</div></div></section>
}
