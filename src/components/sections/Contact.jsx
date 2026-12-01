import { useState } from 'react'
import { CheckCircle2, MessageCircle, PhoneCall, ArrowRight } from 'lucide-react'
import { contact, site } from '../../data/content.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import InstagramIcon from '../ui/InstagramIcon.jsx'
import FacebookIcon from '../ui/FacebookIcon.jsx'
import './Contact.css'

// Clave pública de Web3Forms (ver .env.example). Es segura en el frontend.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

const empty = { type: contact.form.serviceTypes[0].value, name: '', phone: '', zip: '', slot: contact.form.timeSlots[0], notes: '', consent: false }

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const validate = () => {
    const err = {}
    if (values.name.trim().length < 2) err.name = 'Indique su nombre'
    if (!/^[+\d][\d\s-]{7,}$/.test(values.phone.trim())) err.phone = 'Indique un teléfono válido'
    if (!/^\d{5}$/.test(values.zip.trim())) err.zip = 'Código postal de 5 dígitos'
    if (!values.consent) err.consent = 'Debe aceptar la política de privacidad'
    return err
  }

  const typeLabel = contact.form.serviceTypes.find((t) => t.value === values.type)?.label

  // Mensaje completo con los datos del formulario (para el botón de confirmar por WhatsApp)
  const requestText = [
    'Hola, quiero solicitar un servicio en Tintorería Prestiggio:',
    `• Servicio: ${typeLabel}`,
    `• Nombre: ${values.name}`,
    `• Teléfono: ${values.phone}`,
    `• Código postal: ${values.zip}`,
    `• Franja: ${values.slot}`,
    values.notes && `• Detalles: ${values.notes}`,
  ].filter(Boolean).join('\n')

  const onSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length) return
    setSubmitError('')
    setSending(true)

    // Sin clave configurada (prototipo): se simula el envío para poder enseñar la web.
    if (!WEB3FORMS_KEY) {
      console.warn('[Contact] Falta VITE_WEB3FORMS_KEY: la solicitud NO se ha enviado por email.', values)
      setSending(false)
      setSent(true)
      return
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nueva solicitud web · ${typeLabel}`,
          from_name: 'Web Tintorería Prestiggio',
          servicio: typeLabel,
          nombre: values.name,
          telefono: values.phone,
          codigo_postal: values.zip,
          franja: values.slot,
          detalles: values.notes || '—',
          consentimiento_privacidad: 'Aceptado',
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setSent(true)
    } catch {
      setSubmitError(`No hemos podido enviar la solicitud. Inténtelo de nuevo o llámenos al ${site.phone}.`)
    } finally {
      setSending(false)
    }
  }

  const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`
  const confirmHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(requestText)}`

  return (
    <section className="section section--dark contact" id="contacto">
      <div className="container contact__grid">
        <Reveal className="contact__copy">
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>
          <ul className="contact__perks">
            {contact.perks.map((p) => <li key={p}><CheckCircle2 size={18} /> {p}</li>)}
          </ul>
          <div className="contact__direct">
            <span>{contact.direct.title}</span>
            <div>
              <Button href={whatsappHref} target="_blank" rel="noreferrer" variant="light" icon={<MessageCircle size={18} />}>{contact.direct.whatsapp}</Button>
              <a className="contact__call" href={site.phoneHref}><PhoneCall size={18} /> {contact.direct.call} · {site.phone}</a>
              <a className="contact__call" href={`https://instagram.com/${site.instagramHandle}`} target="_blank" rel="noreferrer"><InstagramIcon /> Instagram</a>
              <a className="contact__call" href={site.facebookUrl} target="_blank" rel="noreferrer"><FacebookIcon /> Facebook</a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="form-card">
          {sent ? (
            <div className="form-success" role="status">
              <CheckCircle2 size={44} />
              <h3>{contact.form.success.title}</h3>
              <p>{contact.form.success.text}</p>
              <Button href={confirmHref} target="_blank" rel="noreferrer" icon={<MessageCircle size={18} />}>{contact.form.success.whatsapp}</Button>
              <button className="form-success__reset" onClick={() => { setValues(empty); setSent(false) }}>Enviar otra solicitud</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <label className="field">
                <span>¿Qué necesita?</span>
                <select value={values.type} onChange={set('type')}>
                  {contact.form.serviceTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </label>

              <div className="field-row">
                <label className={`field ${errors.name ? 'has-error' : ''}`}>
                  <span>Nombre</span>
                  <input type="text" autoComplete="name" value={values.name} onChange={set('name')} placeholder="Su nombre o empresa" />
                  {errors.name && <em>{errors.name}</em>}
                </label>
                <label className={`field ${errors.phone ? 'has-error' : ''}`}>
                  <span>Teléfono</span>
                  <input type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} placeholder="600 000 000" />
                  {errors.phone && <em>{errors.phone}</em>}
                </label>
              </div>

              <label className={`field ${errors.zip ? 'has-error' : ''}`}>
                <span>Código postal</span>
                <input type="text" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={values.zip} onChange={set('zip')} placeholder="28691" />
                {errors.zip && <em>{errors.zip}</em>}
              </label>

              <details className="more">
                <summary>Añadir franja horaria y detalles <small>(opcional)</small></summary>
                <div className="more__body">
                  <label className="field">
                    <span>Franja preferida</span>
                    <select value={values.slot} onChange={set('slot')}>
                      {contact.form.timeSlots.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </label>
                  <label className="field">
                    <span>Detalles</span>
                    <textarea rows={3} value={values.notes} onChange={set('notes')} placeholder="Tipo de prendas, volumen aproximado, manchas…" />
                  </label>
                </div>
              </details>

              <label className={`consent ${errors.consent ? 'has-error' : ''}`}>
                <input type="checkbox" checked={values.consent} onChange={(e) => setValues((v) => ({ ...v, consent: e.target.checked }))} />
                <span>{contact.form.consent} <a href="#/privacidad" target="_blank" rel="noreferrer">{contact.form.consentLink}</a></span>
              </label>
              {errors.consent && <em className="consent__error">{errors.consent}</em>}

              <Button type="submit" size="lg" icon={<ArrowRight size={18} />} className="form-submit" disabled={sending}>{sending ? 'Enviando…' : contact.form.submit}</Button>
              {submitError && <p className="form-error" role="alert">{submitError}</p>}
              <p className="form-note">Sus datos solo se usan para gestionar esta solicitud. Respuesta en menos de 2 h laborables.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
