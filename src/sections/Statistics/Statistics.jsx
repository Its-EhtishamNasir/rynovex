import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import './Statistics.css'

export default function Statistics() {
  const stats = [
    [50, '+', 'Projects Completed'],
    [20, '+', 'Happy Clients'],
    [6, '', 'Services Offered'],
    [4, '+', 'Years of Experience'],
  ]
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    const sectionRef = document.querySelector('.statistics')
    let frame
    let start
    const animate = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / 1200, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCounts(stats.map(([target]) => Math.round(target * eased)))
      if (progress < 1) frame = window.requestAnimationFrame(animate)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCounts(stats.map(() => 0))
        start = undefined
        frame = window.requestAnimationFrame(animate)
      }
    }, { threshold: 0.35 })

    if (sectionRef) observer.observe(sectionRef)
    return () => {
      observer.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="statistics">
      <div className="container">
        <Swiper
          modules={[Autoplay]}
          loop
          speed={900}
          autoplay={{ delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true }}
          slidesPerView={4}
          centeredSlides={false}
          spaceBetween={0}
          grabCursor
          breakpoints={{
            0: { slidesPerView: 1.35, spaceBetween: 10, centeredSlides: true },
            651: { slidesPerView: 4, spaceBetween: 0, centeredSlides: false },
          }}
          className="stats-grid"
        >
          {stats.map(([target, suffix, label], index) => (
            <SwiperSlide className="stat" key={label}>
              <strong>{target === 6 ? String(counts[index]).padStart(2, '0') : `${counts[index]}${suffix}`}</strong>
              <span>{label}</span>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
