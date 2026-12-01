import { footer, site, nav } from '../../data/content.js'
import { Clock, MapPin, Phone, Mail } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import InstagramIcon from '../ui/InstagramIcon.jsx'
import FacebookIcon from '../ui/FacebookIcon.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>{footer.tagline}</p>
          <ul className="footer__contact">
            <li><Phone size={16} /> <a href={site.phoneHref}>{site.phone}</a></li>
            <li><Mail size={16} /> <a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><InstagramIcon size={16} /> <a href={`https://instagram.com/${site.instagramHandle}`} target="_blank" rel="noreferrer">@{site.instagramHandle}</a></li>
            <li><FacebookIcon size={16} /> <a href={site.facebookUrl} target="_blank" rel="noreferrer">Facebook</a></li>
          </ul>
        </div>

        <div>
          <h4><Clock size={16} /> Horarios</h4>
          <ul className="footer__hours">
            {footer.hours.map((h) => <li key={h.days}><span>{h.days}</span><span>{h.time}</span></li>)}
          </ul>
        </div>

        <div>
          <h4><MapPin size={16} /> Tienda</h4>
          <address>{footer.address.street}<br />{footer.address.city}</address>
          <h4 className="footer__sub">Recogida a domicilio en</h4>
          <ul className="footer__tags">
            {footer.coverage.map((z) => <li key={z}>{z}</li>)}
          </ul>
        </div>

        <div>
          <h4>Navegación</h4>
          <ul className="footer__links">
            {nav.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</span>
        <ul>
          {footer.legal.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </div>
    </footer>
  )
}
