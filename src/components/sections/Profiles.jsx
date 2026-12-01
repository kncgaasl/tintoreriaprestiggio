import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { profiles } from '../../data/content.js'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import './Profiles.css'

export default function Profiles() {
  const [active, setActive] = useState(profiles.items[0].id)
  const current = profiles.items.find((p) => p.id === active)

  return (
    <section className="section profiles" id="perfiles">
      <div className="container">
        <SectionHeader eyebrow={profiles.eyebrow} title={profiles.title} />

        <div className="profiles__tabs" role="tablist" aria-label="Perfil de cliente">
          {profiles.items.map((p) => (
            <button
              key={p.id} role="tab" id={`tab-${p.id}`} aria-selected={p.id === active} aria-controls={`panel-${p.id}`}
              className={`ptab ${p.id === active ? 'is-active' : ''}`} onClick={() => setActive(p.id)}
            >
              <Icon name={p.icon} size={20} /> {p.label}
            </button>
          ))}
        </div>

        <div key={current.id} className="ppanel" role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`}>
          <div className="ppanel__copy">
            <h3>{current.title}</h3>
            <p>{current.text}</p>
            <Button href="#contacto" icon={<ArrowRight size={18} />}>{current.cta}</Button>
          </div>
          <ul className="ppanel__points">
            {current.points.map((pt) => (
              <li key={pt}><span><Check size={16} strokeWidth={2.5} /></span>{pt}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
