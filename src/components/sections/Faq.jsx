import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faq } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import './Faq.css'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section faq" id="faq">
      <div className="container faq__grid">
        <SectionHeader eyebrow={faq.eyebrow} title={faq.title} />
        <Reveal className="faq__list">
          {faq.items.map((it, i) => {
            const isOpen = open === i
            return (
              <div key={it.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {it.q}
                    <span className="faq-item__icon"><Plus size={18} /></span>
                  </button>
                </h3>
                <div className="faq-item__body" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div><p>{it.a}</p></div>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
