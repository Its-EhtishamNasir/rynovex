import ServiceCard from '../../components/ServiceCard/ServiceCard'
import { services } from '../../data/services'
import './Services.css'
export default function Services() {
  return <section className="section section-soft" id="services"><div className="container"><div className="section-heading"><span className="eyebrow">Our Services</span><h2>Everything you need to grow with confidence</h2><p>Strategy, creative, technology, and marketing brought together under one team.</p></div><div className="services-grid">{services.map(service=><ServiceCard key={service.title} service={service}/>)}</div></div></section>
}
