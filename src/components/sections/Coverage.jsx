import { useState } from 'react'
import { MapPin, CheckCircle2, XCircle, MessageCircle, Navigation } from 'lucide-react'
import { coverage, footer, site } from '../../data/content.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import './Coverage.css'

const query = encodeURIComponent(`${footer.address.street}, ${footer.address.city}`)

export default function Coverage() {
  const [zip, setZip] = useState('')
  const [showMap, setShowMap] = useState(false)

  const clean = zip.trim()
  const zone = coverage.zones.find((z) => z.zip === clean)
  const status = clean.length < 5 ? 'idle' : zone ? 'yes' : 'no'
  const wa = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(`Hola, mi código postal es ${clean}. ¿Podéis hacer recogida a domicilio?`)}`

  return (
    <section className="section coverage" id="cobertura">
      <div className="container coverage__grid">
        <div>
          <SectionHeader eyebrow={coverage.eyebrow} title={coverage.title} intro={coverage.intro} />
          <Reveal className="zip-check">
            <label htmlFor="zip-check"><MapPin size={18} /> Código postal</label>
            <input id="zip-check" type="text" inputMode="numeric" maxLength={5} value={zip} placeholder="28691"
              onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))} />
            <div className={`zip-check__result zip-check__result--${status}`} role="status" aria-live="polite">
              {status === 'yes' && <><CheckCircle2 size={20} /> <span><strong>¡Llegamos a {zone.name}!</strong> Puedes pedir tu recogida ahora.</span></>}
              {status === 'no' && <><XCircle size={20} /> <span><strong>Aún no tenemos ruta fija en {clean}.</strong> Escríbenos y lo estudiamos.</span></>}
            </div>
            {status === 'yes' && <Button href="#contacto" icon={<CheckCircle2 size={18} />}>Solicitar recogida</Button>}
            {status === 'no' && <Button href={wa} target="_blank" rel="noreferrer" variant="ghost" icon={<MessageCircle size={18} />}>Consultar por WhatsApp</Button>}
          </Reveal>
          <ul className="coverage__tags">
            {coverage.zones.map((z) => <li key={z.zip}>{z.name}</li>)}
          </ul>
        </div>

        <Reveal delay={120} className="map-card">
          {showMap ? (
            <iframe title="Mapa de Tintorería Prestiggio" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${query}&output=embed`} />
          ) : (
            <div className="map-card__placeholder">
              <MapPin size={34} />
              <strong>{footer.address.street}</strong>
              <span>{footer.address.city}</span>
              <Button variant="ghost" onClick={() => setShowMap(true)}>{coverage.mapLabel}</Button>
            </div>
          )}
          <a className="map-card__link" href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noreferrer">
            <Navigation size={16} /> Cómo llegar
          </a>
        </Reveal>
      </div>
    </section>
  )
}
