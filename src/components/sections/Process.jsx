import { process } from '../../data/content.js'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import './Process.css'

export default function Process() {
  return (
    <section className="section process" id="proceso">
      <div className="container">
        <SectionHeader align="center" eyebrow={process.eyebrow} title={process.title} />
        <ol className="process__steps">
          {process.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="step">
              <span className="step__icon"><Icon name={s.icon} /><b>{i + 1}</b></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
