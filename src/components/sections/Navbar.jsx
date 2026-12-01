import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { nav, site } from '../../data/content.js'
import Button from '../ui/Button.jsx'
import Logo from '../ui/Logo.jsx'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" onClick={close} aria-label={`${site.name}, inicio`}>
          <Logo />
        </a>

        <nav className="nav__links" aria-label="Principal">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__phone" href={site.phoneHref}><Phone size={16} /> {site.phone}</a>
          <Button href={nav.cta.href} size="md" onClick={close}>{nav.cta.label}</Button>
          <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}
