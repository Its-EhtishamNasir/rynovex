import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqItems } from '../../data/faq'
import './FAQ.css'
export default function FAQ() {
 const [open,setOpen]=useState(0)
 return <section className="section"><div className="container faq-layout"><div className="faq-heading"><span className="eyebrow">FAQ</span><h2>Questions, answered clearly</h2><p>Still have something specific in mind? Send us a note and we will help.</p><a href="#contact">Ask another question →</a></div><div className="accordion">{faqItems.map((item,i)=><div className={`faq-item ${open===i?'open':''}`} key={item.question}><button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}><span>{item.question}</span><ChevronDown/></button><div className="faq-answer"><p>{item.answer}</p></div></div>)}</div></div></section>
}
