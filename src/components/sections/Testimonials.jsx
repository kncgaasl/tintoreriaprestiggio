import { Star } from 'lucide-react'
import { testimonials } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section className="section section--alt testimonials" id="opiniones">
      <div className="container">
        <SectionHeader eyebrow={testimonials.eyebrow} title={testimonials.title} />
        <div className="testimonials__cols">
          {testimonials.groups.map((g, gi) => (
            <div key={g.label} className="tgroup">
              <Reveal as="h3" className="tgroup__label">{g.label}</Reveal>
              {g.items.map((t, i) => (
                <Reveal as="figure" key={t.name} delay={(gi + i) * 80} className="tcard">
                  <div className="tcard__stars" aria-label="5 de 5 estrellas">
                    {[...Array(5)].map((_, n) => <Star key={n} size={15} fill="currentColor" strokeWidth={0} />)}
                  </div>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <span className="tcard__avatar">{t.name[0]}</span>
                    <span><strong>{t.name}</strong><small>{t.role}</small></span>
                  </figcaption>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
