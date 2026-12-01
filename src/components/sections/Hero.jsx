import { ArrowRight, Check } from 'lucide-react'
import { hero } from '../../data/content.js'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import LogoMark from '../ui/LogoMark.jsx'
import Reveal from '../ui/Reveal.jsx'
import './Hero.css'

function FloatCard({ data, className }) {
  return (
    <div className={`float-card ${className}`}>
      <span className="float-card__icon"><Icon name={data.icon} size={18} /></span>
      <div>
        <strong>{data.title}</strong>
        <span>{data.meta}</span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <Reveal className="hero__badge"><Check size={14} strokeWidth={2.5} /> {hero.badge}</Reveal>
          <Reveal as="h1" delay={80}>{hero.title}</Reveal>
          <Reveal as="p" delay={160} className="hero__sub">{hero.subtitle}</Reveal>
          <Reveal delay={240} className="hero__ctas">
            <Button href={hero.primaryCta.href} size="lg" icon={<ArrowRight size={18} />}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} size="lg" variant="secondary">{hero.secondaryCta.label}</Button>
          </Reveal>
          <Reveal delay={320} as="ul" className="hero__proofs">
            {hero.proofs.map((p) => (
              <li key={p.label}><strong>{p.value}</strong><span>{p.label}</span></li>
            ))}
          </Reveal>
        </div>

        <Reveal delay={200} className="hero__visual" aria-hidden="true">
          <div className="hero__panel">
            <LogoMark className="hero__mark" size={300} variant="light" />
            <span className="hero__tag">Nº 0428 · Seda · 24 h</span>
          </div>
          <FloatCard data={hero.cards.pickup} className="float-card--a" />
          <FloatCard data={hero.cards.status} className="float-card--b" />
          <FloatCard data={hero.cards.delivery} className="float-card--c" />
        </Reveal>
      </div>
    </section>
  )
}
