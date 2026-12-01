import { benefits } from '../../data/content.js'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import './Benefits.css'

export default function Benefits() {
  return (
    <section className="section section--dark benefits" id="beneficios">
      <div className="container">
        <SectionHeader dark eyebrow={benefits.eyebrow} title={benefits.title} intro={benefits.intro} />
        <ul className="benefits__grid">
          {benefits.items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={(i % 3) * 90} className="benefit">
              <span className="benefit__icon"><Icon name={it.icon} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
