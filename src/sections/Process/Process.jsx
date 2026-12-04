import './Process.css'
export default function Process() {
 const steps=[['01','Discovery','Understanding your goals, audience, and project requirements.'],['02','Planning & Strategy','Creating a clear roadmap, scope, and success criteria.'],['03','Design & Development','Turning approved ideas into polished digital solutions.'],['04','Launch & Support','Releasing the project and supporting what comes next.']]
 return <section className="section" id="process"><div className="container"><div className="section-heading center"><span className="eyebrow">Our Process</span><h2>From first conversation to launch</h2><p>A focused, transparent process that keeps decisions clear and progress visible.</p></div><div className="process-grid">{steps.map(([num,title,text])=><article key={num}><span>{num}</span><div className="process-dot"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
}
