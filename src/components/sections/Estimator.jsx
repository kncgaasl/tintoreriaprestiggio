import { useState } from 'react'
import { Minus, Plus, Truck } from 'lucide-react'
import { estimator } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import './Estimator.css'

const eur = (n) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })

/** Calculadora orientativa de pedido (sin backend). */
export default function Estimator() {
  const [qty, setQty] = useState(() => Object.fromEntries(estimator.items.map((i) => [i.id, i.qty])))
  const [first, setFirst] = useState(true)

  const change = (id, d) => setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(99, q[id] + d)) }))
  const subtotal = estimator.items.reduce((sum, i) => sum + i.price * qty[i.id], 0)
  const hasItems = subtotal > 0
  const delivery = !hasItems || first || subtotal >= estimator.freeFrom ? 0 : estimator.deliveryFee
  const total = subtotal + delivery

  return (
    <Reveal className="est">
      <div className="est__head">
        <span className="eyebrow">{estimator.eyebrow}</span>
        <h3>{estimator.title}</h3>
        <p>{estimator.intro}</p>
      </div>

      <div className="est__body">
        <ul className="est__items">
          {estimator.items.map((i) => (
            <li key={i.id}>
              <span className="est__name">{i.name}<small>{eur(i.price)}</small></span>
              <div className="stepper">
                <button type="button" onClick={() => change(i.id, -1)} aria-label={`Quitar ${i.name}`} disabled={qty[i.id] === 0}><Minus size={16} /></button>
                <output aria-live="polite">{qty[i.id]}</output>
                <button type="button" onClick={() => change(i.id, 1)} aria-label={`Añadir ${i.name}`}><Plus size={16} /></button>
              </div>
            </li>
          ))}
        </ul>

        <div className="est__total">
          <div className="est__line"><span>Prendas</span><span>{eur(subtotal)}</span></div>
          <div className="est__line"><span><Truck size={15} /> Recogida y entrega</span><span>{delivery === 0 && hasItems ? 'Gratis' : eur(delivery)}</span></div>
          <label className="est__first"><input type="checkbox" checked={first} onChange={(e) => setFirst(e.target.checked)} /> Es mi primer pedido</label>
          <div className="est__sum"><span>Total estimado</span><strong>{eur(total)}</strong></div>
          {hasItems && !first && subtotal < estimator.freeFrom && (
            <p className="est__hint">Te faltan {eur(estimator.freeFrom - subtotal)} para tener la recogida gratis.</p>
          )}
          <Button href="#contacto" size="lg">Solicitar recogida</Button>
        </div>
      </div>
    </Reveal>
  )
}
