import Reveal from './Reveal.jsx'
import './SectionHeader.css'

export default function SectionHeader({ eyebrow, title, intro, align = 'left', dark = false }) {
  return (
    <Reveal className={`sh sh--${align} ${dark ? 'sh--dark' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {intro && <p className="sh__intro">{intro}</p>}
    </Reveal>
  )
}
