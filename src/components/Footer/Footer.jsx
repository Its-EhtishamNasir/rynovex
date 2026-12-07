import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react'
import './Footer.css'

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/rynovexofficial/', Icon: Instagram },
  { name: 'Facebook', href: 'https://www.facebook.com/rynovex', Icon: Facebook },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/rynovexofficial/', Icon: Linkedin },
  { name: 'YouTube', href: 'https://www.youtube.com/@rynovexofficial', Icon: Youtube },
  { name: 'X', href: 'https://x.com/rynovexofficial' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#home" className="brand footer-brand"><img src="/logo.png" alt="Rynovex logo" /><span>RYNOVEX</span></a>
          <p>Building modern digital experiences for ambitious businesses around the world.</p>
          <nav className="footer-socials" aria-label="Social media">
            {socialLinks.map(({ name, href, Icon }) => (
              <a key={name} href={href} aria-label={name} title={name} target="_blank" rel="noopener noreferrer">
                {Icon ? <Icon size={17} aria-hidden="true" /> : <span aria-hidden="true">X</span>}
              </a>
            ))}
          </nav>
        </div>
        <div><h3>Company</h3><a href="#about">About Us</a><a href="#portfolio">Industries</a><a href="#process">Our Process</a><a href="#contact">Contact</a></div>
        <div><h3>Services</h3><a href="#services">Web Development</a><a href="#services">UI/UX Design</a><a href="#services">E-Commerce</a><a href="#services">Maintenance &amp; Support</a><a href="#services">CMS Development</a><a href="#services">Python Automation &amp; AI</a></div>
        <div><h3>Contact</h3><p><MapPin size={16} /> Pakistan, Rahim Yar Khan</p><p><Mail size={16} /> rynovex.ai@gmail.com</p><p><Phone size={16} /> +92 3360716389</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Rynovex. All rights reserved.</span><div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms & Conditions</a></div></div>
    </footer>
  )
}
