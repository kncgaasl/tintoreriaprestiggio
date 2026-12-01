import { problems } from '../../data/content.js'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import './Problems.css'

export default function Problems() {
  return (
    <section className="section problems" id="problemas">
      <div className="container">
        <SectionHeader eyebrow={problems.eyebrow} title={problems.title} />
        <ul className="problems__grid">
          {problems.items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 90} className="problem">
              <span className="problem__num">0{i + 1}</span>
              <Icon name={it.icon} size={26} />
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
