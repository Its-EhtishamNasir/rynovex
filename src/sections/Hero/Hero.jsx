import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../../components/Button/Button'
import './Hero.css'

const destinations = [
  { name: 'Los Angeles', x: 48, y: 178, labelX: 24, labelY: 154, width: 108, route: 'M 450 210 Q 238 38 48 178' },
  { name: 'Toronto', x: 190, y: 128, labelX: 144, labelY: 96, width: 82, route: 'M 450 210 Q 300 58 190 128' },
  { name: 'New York', x: 255, y: 150, labelX: 226, labelY: 158, width: 90, route: 'M 450 210 Q 304 120 255 150' },
  { name: 'London', x: 348, y: 102, labelX: 307, labelY: 72, width: 78, route: 'M 450 210 Q 360 44 348 102' },
  { name: 'Berlin', x: 407, y: 116, labelX: 397, labelY: 86, width: 72, route: 'M 450 210 Q 412 56 407 116' },
  { name: 'Dubai', x: 432, y: 202, labelX: 366, labelY: 216, width: 74, route: 'M 450 210 Q 369 166 432 202' },
  { name: 'Tokyo', x: 650, y: 174, labelX: 620, labelY: 144, width: 78, route: 'M 450 210 Q 556 95 650 174' },
  { name: 'Singapore', x: 526, y: 270, labelX: 510, labelY: 278, width: 104, route: 'M 450 210 Q 492 222 526 270' },
  { name: 'Sydney', x: 590, y: 356, labelX: 553, labelY: 368, width: 82, route: 'M 450 210 Q 545 292 590 356' },
  { name: 'São Paulo', x: 255, y: 350, labelX: 259, labelY: 364, width: 88, route: 'M 450 210 Q 304 271 255 350' },
  { name: 'Johannesburg', x: 408, y: 349, labelX: 408, labelY: 367, width: 124, route: 'M 450 210 Q 390 284 408 349' },
]

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
          <span className="hero-label"><span /> Powering Intelligent Futures</span>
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
          <div className="route-map">
            <svg className="route-map-art" viewBox="0 0 720 480" role="img" aria-labelledby="route-map-title route-map-description">
              <title id="route-map-title">Rynovex global connections</title>
              <desc id="route-map-description">A dotted world map with animated routes connecting cities around the world to the Rahim Yar Khan headquarters.</desc>
              <defs>
                <pattern id="world-map-dots" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="3" cy="3" r="2.1" fill="#c2ccd9" />
                </pattern>
                <clipPath id="world-map-land">
                  <path d="M37 74 66 40 112 31 143 43 171 37 199 58 235 62 254 80 239 99 219 106 209 126 186 129 177 149 155 158 145 179 125 177 113 158 94 156 85 135 66 130 60 111 42 104Z" />
                  <path d="m187 172 29 8 22 22-4 26 17 26-9 29-8 39-16 31-13 39-15-17-2-36-17-28 2-28-14-26 8-24-9-24Z" />
                  <path d="m315 91 19-16 27 3 12 16-9 18-21 7-11-9-17 1Z" />
                  <path d="m342 139 27-16 35 6 22 21 3 26-16 28-5 32-19 31-15 38-20 23-13-24 2-34-12-29 10-26-12-26 9-24-15-21Z" />
                  <path d="m365 52 38-18 46 8 26-13 48 14 35-2 37 24 40 1 36 23-15 23-32-3-20 16-28-8-24 15-26-1-17 21-24-9-11-18-28 5-12-17-32 6-14-20-29 5-18-19-24 5-18-18Z" />
                  <path d="m566 312 28-12 30 9 19 24-12 22-30 6-24-13Z" />
                </clipPath>
              </defs>
              <rect className="map-background" width="720" height="480" />
              <rect className="map-land-dots" width="720" height="480" clipPath="url(#world-map-land)" />
              <g className="map-grid-lines">
                <path d="M18 238h684M360 28v424" />
                <path d="M43 83 680 400M63 401 675 67" />
              </g>
              <g className="route-lines">
                {destinations.map((destination, index) => (
                  <g key={destination.name}>
                    <path className="route-line" d={destination.route} />
                    <path className="route-flow" d={destination.route} style={{ animationDelay: `${index * -0.55}s` }} />
                  </g>
                ))}
              </g>
              <g className="city-points">
                {destinations.map(({ name, x, y }) => (
                  <circle key={name} cx={x} cy={y} r="4.3" />
                ))}
              </g>
              <g className="city-labels">
                {destinations.map(({ name, x, y, labelX, labelY, width }) => (
                  <g key={name} transform={`translate(${labelX} ${labelY})`}>
                    <rect className="city-label-card" width={width} height="27" rx="8" />
                    <circle className="city-label-dot" cx="11" cy="13.5" r="3" />
                    <text x="19" y="17.5">{name}</text>
                  </g>
                ))}
              </g>
              <g className="hq-marker">
                <circle className="hq-pulse" cx="450" cy="210" r="20" />
                <circle className="hq-pin" cx="450" cy="210" r="8" />
                <rect className="hq-label-card" x="462" y="187" width="145" height="34" rx="9" />
                <text className="hq-label-title" x="473" y="201">Rahim Yar Khan HQ</text>
                <text className="hq-label-subtitle" x="473" y="213">GLOBAL CONNECTIONS</text>
              </g>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
