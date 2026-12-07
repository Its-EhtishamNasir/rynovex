import { useEffect, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import Button from '../Button/Button'
import './Header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])
  const close = () => {
    setOpen(false)
    setServicesOpen(false)
  }
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#home" className="brand" onClick={close} aria-label="Rynovex home">
          <img src="/logo.png" alt="Rynovex logo" />
          <span>RYNOVEX</span>
        </a>
        <button className="menu-toggle" onClick={() => {
          setOpen(!open)
          if (open) setServicesOpen(false)
        }} aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#home" onClick={close}>Home</a>
          <a href="#about" onClick={close}>About</a>
          <div className={`nav-dropdown ${servicesOpen ? 'nav-dropdown-open' : ''}`}>
            <a className="services-link" href="#services" onClick={close}>Services <ChevronDown size={15} /></a>
            <button
              className="services-toggle"
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Services <ChevronDown size={15} />
            </button>
            <div className="dropdown-menu" id="services-menu">
              <a href="#services" onClick={close}>Web Development</a>
              <a href="#services" onClick={close}>UI/UX Design</a>
              <a href="#services" onClick={close}>E-Commerce</a>
              <a href="#services" onClick={close}>Maintenance &amp; Support</a>
              <a href="#services" onClick={close}>CMS Development</a>
              <a href="#services" onClick={close}>Python Automation &amp; AI</a>
            </div>
          </div>
          <a href="#portfolio" onClick={close}>Industries</a>
          <a href="#process" onClick={close}>Our Process</a>
          <a href="#contact" onClick={close}>Contact</a>
          <Button href="#contact" className="nav-cta" onClick={close}>Get a Quote</Button>
        </nav>
      </div>
    </header>
  )
}
