import { Phone, MessageCircle, CalendarCheck } from 'lucide-react'
import { site } from '../../data/content.js'
import './StickyBar.css'

/** Barra fija inferior solo en móvil: llamar, WhatsApp y solicitar recogida. */
export default function StickyBar() {
  const wa = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`
  return (
    <div className="sticky-bar" role="navigation" aria-label="Contacto rápido">
      <a href={site.phoneHref}><Phone size={18} /> Llamar</a>
      <a href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
      <a href="#contacto" className="sticky-bar__main"><CalendarCheck size={18} /> Recogida</a>
    </div>
  )
}
