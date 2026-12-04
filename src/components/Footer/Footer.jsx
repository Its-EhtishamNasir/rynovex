import { Mail, MapPin, Phone } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#home" className="brand footer-brand"><img src="/logo.png" alt="Rynovex logo" /><span>RYNOVEX</span></a>
          <p>Building modern digital experiences for ambitious businesses around the world.</p>
        </div>
        <div><h3>Company</h3><a href="#about">About Us</a><a href="#portfolio">Portfolio</a><a href="#process">Our Process</a><a href="#contact">Contact</a></div>
        <div><h3>Services</h3><a href="#services">Digital Marketing</a><a href="#services">SEO</a><a href="#services">Web Development</a><a href="#services">UI/UX Design</a><a href="#services">E-Commerce</a></div>
        <div><h3>Contact</h3><p><MapPin size={16} /> Pakistan, Rahim Yar Khan</p><p><Mail size={16} /> rynovex.ai@gmail.com</p><p><Phone size={16} /> +92 3360716389</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Rynovex. All rights reserved.</span><div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms & Conditions</a></div></div>
    </footer>
  )
}
