import { ArrowUpRight } from 'lucide-react'
import './ServiceCard.css'

export default function ServiceCard({ service }) {
  const Icon = service.icon
  return (
    <article className="service-card">
      <div className="service-icon"><Icon size={26} /></div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <ul>{service.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
      <a href="#contact" className="service-link">Learn more <ArrowUpRight size={17} /></a>
    </article>
  )
}
