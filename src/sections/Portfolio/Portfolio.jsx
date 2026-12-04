import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import './Portfolio.css'
export default function Portfolio() {
  const filters=['All','Web Development','E-Commerce','UI/UX Design','Graphic Design','Digital Marketing']
  const [active,setActive]=useState('All')
  const visible=active==='All'?portfolio:portfolio.filter(p=>p.category===active)
  return <section className="section section-soft" id="portfolio"><div className="container"><div className="section-heading"><span className="eyebrow">Selected Work</span><h2>Demo projects, clearly labeled</h2><p>A preview of the range and quality we can bring to your brand. These are demonstration concepts, not claimed client work.</p></div><div className="filters">{filters.map(f=><button className={active===f?'active':''} onClick={()=>setActive(f)} key={f}>{f}</button>)}</div><div className="portfolio-grid">{visible.map(project=><article className="project-card" key={project.title}><div className={`project-art ${project.className}`}><div className="project-browser"><i/><i/><i/><span/></div><div className="project-tag">Demo concept</div></div><div className="project-info"><small>{project.category}</small><h3>{project.title}</h3><p>{project.description}</p><button>View Project <ArrowUpRight size={16}/></button></div></article>)}</div></div></section>
}
