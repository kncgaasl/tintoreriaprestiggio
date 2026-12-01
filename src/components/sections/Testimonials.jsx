import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { testimonials } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import './Testimonials.css'

const ALL = 'Todos'
const filters = [ALL, ...testimonials.groups.map((g) => g.label)]
const allItems = testimonials.groups.flatMap((g) => g.items.map((t) => ({ ...t, group: g.label })))

/** Carrusel con scroll-snap: se desliza con el dedo en móvil y con flechas en escritorio. */
export default function Testimonials() {
  const [filter, setFilter] = useState(ALL)
  const [edge, setEdge] = useState({ start: true, end: false })
  const track = useRef(null)
  const items = filter === ALL ? allItems : allItems.filter((t) => t.group === filter)

  const update = () => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }

  useEffect(() => {
    if (track.current) track.current.scrollTo({ left: 0 })
    update()
  }, [filter])

  const go = (dir) => {
    const el = track.current
    const card = el.querySelector('.tcard')
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' })
  }

  return (
    <section className="section section--alt testimonials" id="opiniones">
      <div className="container">
        <SectionHeader eyebrow={testimonials.eyebrow} title={testimonials.title} />

        <Reveal className="tbar">
          <div className="tfilters" role="group" aria-label="Filtrar opiniones">
            {filters.map((f) => (
              <button key={f} className={`tfilter ${f === filter ? 'is-active' : ''}`} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="tarrows">
            <button onClick={() => go(-1)} disabled={edge.start} aria-label="Opiniones anteriores"><ChevronLeft size={20} /></button>
            <button onClick={() => go(1)} disabled={edge.end} aria-label="Más opiniones"><ChevronRight size={20} /></button>
          </div>
        </Reveal>

        <div className="tcarousel" ref={track} onScroll={update} tabIndex={0} aria-label="Opiniones de clientes">
          {items.map((t) => (
            <figure key={t.name} className="tcard">
              <div className="tcard__top">
                <div className="tcard__stars" aria-label="5 de 5 estrellas">
                  {[...Array(5)].map((_, n) => <Star key={n} size={15} fill="currentColor" strokeWidth={0} />)}
                </div>
                <span className="tcard__tag">{t.group}</span>
              </div>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <span className="tcard__avatar">{t.name[0]}</span>
                <span><strong>{t.name}</strong><small>{t.role}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
