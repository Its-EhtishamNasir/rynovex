import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import Hero from '../sections/Hero/Hero'
import Statistics from '../sections/Statistics/Statistics'
import About from '../sections/About/About'
import Services from '../sections/Services/Services'
import WhyChooseUs from '../sections/WhyChooseUs/WhyChooseUs'
import Portfolio from '../sections/Portfolio/Portfolio'
import Process from '../sections/Process/Process'
import Testimonials from '../sections/Testimonials/Testimonials'
import FAQ from '../sections/FAQ/FAQ'
import Contact from '../sections/Contact/Contact'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero /><Statistics /><About /><Services /><WhyChooseUs /><Portfolio /><Process /><Testimonials /><FAQ /><Contact />
      </main>
      <Footer />
    </>
  )
}
