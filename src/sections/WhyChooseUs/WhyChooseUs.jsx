import { UserRoundCheck, Lightbulb, BadgeCheck, MessagesSquare, Blocks, HeartHandshake } from 'lucide-react'
import './WhyChooseUs.css'
export default function WhyChooseUs() {
  const items=[['Client-first solutions','Every decision starts with your goals.',UserRoundCheck],['Creative innovation','Fresh ideas with purpose and polish.',Lightbulb],['Quality-driven','Built with care, clarity, and performance.',BadgeCheck],['Transparent communication','Clear updates at every project stage.',MessagesSquare],['Modern technology','Reliable tools selected for the right job.',Blocks],['Long-term support','Partnership that continues beyond launch.',HeartHandshake]]
  return <section className="section"><div className="container"><div className="section-heading center"><span className="eyebrow">Why Rynovex</span><h2>A better way to build and grow</h2><p>We combine focused strategy with dependable execution to deliver work that is practical, polished, and built to last.</p></div><div className="benefits-grid">{items.map(([title,text,Icon])=>{const I=Icon;return <div className="benefit" key={title}><I/><h3>{title}</h3><p>{text}</p></div>})}</div></div></section>
}
