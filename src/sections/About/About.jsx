import { Award, Eye, Target } from 'lucide-react'
import './About.css'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div
            className="about-frame"
            role="img"
            aria-label="The Rynovex logo at the center of an abstract illustration of ideas coming together."
          >
            <div className="about-message">
              <small>Our approach</small>
              <strong>Think clearly.<br />Build confidently.</strong>
            </div>
            <div className="clarity-scene" aria-hidden="true">
              <div className="clarity-grid" />
              <svg className="clarity-paths" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet">
                <g className="clarity-orbit clarity-orbit-one">
                  <path className="clarity-path" d="M28 34 C108 34 150 88 224 139" />
                  <path className="clarity-sweep" d="M28 34 C108 34 150 88 224 139" />
                  <path className="clarity-flow" d="M28 34 C108 34 150 88 224 139" />
                  <circle className="clarity-node clarity-node-one" cx="28" cy="34" r="4" />
                </g>
                <g className="clarity-orbit clarity-orbit-two">
                  <path className="clarity-path clarity-path-two" d="M452 30 C372 34 326 87 256 139" />
                  <path className="clarity-sweep clarity-sweep-two" d="M452 30 C372 34 326 87 256 139" />
                  <path className="clarity-flow clarity-flow-two" d="M452 30 C372 34 326 87 256 139" />
                  <circle className="clarity-node clarity-node-two" cx="452" cy="30" r="4" />
                </g>
                <g className="clarity-orbit clarity-orbit-three">
                  <path className="clarity-path clarity-path-three" d="M35 271 C115 257 163 212 224 163" />
                  <path className="clarity-sweep clarity-sweep-three" d="M35 271 C115 257 163 212 224 163" />
                  <path className="clarity-flow clarity-flow-three" d="M35 271 C115 257 163 212 224 163" />
                  <circle className="clarity-node clarity-node-three" cx="35" cy="271" r="4" />
                </g>
                <g className="clarity-orbit clarity-orbit-four">
                  <path className="clarity-path clarity-path-four" d="M445 268 C365 254 317 209 256 163" />
                  <path className="clarity-sweep clarity-sweep-four" d="M445 268 C365 254 317 209 256 163" />
                  <path className="clarity-flow clarity-flow-four" d="M445 268 C365 254 317 209 256 163" />
                  <circle className="clarity-node clarity-node-four" cx="445" cy="268" r="4" />
                </g>
              </svg>
              <div className="clarity-core">
                <div className="clarity-logo-shell">
                  <img src="/logo.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">About Rynovex</span>
          <h2>Your partner in digital growth</h2>
          <p>We help businesses establish a stronger digital presence through technology, creativity, and marketing. Our approach combines practical strategy with thoughtful execution.</p>
          <div className="about-values">
            <div><Target /><h3>Our mission</h3><p>Turn ambitious ideas into useful, effective digital experiences.</p></div>
            <div><Eye /><h3>Our vision</h3><p>Create lasting partnerships built on clarity and measurable progress.</p></div>
          </div>
          <div className="why-line">
            <Award />
            <span><strong>Quality-first delivery</strong><small>Clean communication. Modern technology. Long-term thinking.</small></span>
          </div>
        </div>
      </div>
    </section>
  )
}
