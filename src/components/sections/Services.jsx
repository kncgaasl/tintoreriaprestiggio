import { ArrowRight, Check } from 'lucide-react'
import { services } from '../../data/content.js'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import Estimator from './Estimator.jsx'
import './Services.css'

export default function Services() {
  return (
    <section className="section section--alt services" id="servicios">
      <div className="container">
        <SectionHeader eyebrow={services.eyebrow} title={services.title} intro={services.intro} />
        <div className="services__grid">
          {services.groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 100} className={`price-card ${g.featured ? 'price-card--featured' : ''}`}>
              <span className="price-card__icon"><Icon name={g.icon} /></span>
              <h3>{g.title}</h3>
              <p className="price-card__text">{g.text}</p>
              <ul>
                {g.prices.map((p) => (
                  <li key={p.name}><span>{p.name}</span><i /><strong>{p.price}</strong></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <details className="est-toggle">
          <summary>Calcula el precio de tu pedido</summary>
          <Estimator />
        </details>

        <Reveal className="delivery">
          <div>
            <h3><Check size={20} strokeWidth={2.5} /> {services.delivery.title}</h3>
            <p>{services.delivery.text}</p>
          </div>
          <Button href={services.delivery.cta.href} variant="light" size="lg" icon={<ArrowRight size={18} />}>{services.delivery.cta.label}</Button>
        </Reveal>
      </div>
    </section>
  )
}
