import { ArrowLeft } from 'lucide-react'
import { legal } from '../../data/content.js'
import Logo from '../ui/Logo.jsx'
import './LegalPage.css'

/** Página legal sencilla. Se muestra cuando la URL es #/aviso-legal, #/privacidad o #/cookies. */
export default function LegalPage({ slug }) {
  const page = legal[slug]
  return (
    <div className="legal">
      <header className="container legal__top">
        <a href="#top" aria-label="Volver al inicio"><Logo /></a>
        <a href="#top" className="legal__back"><ArrowLeft size={16} /> Volver a la web</a>
      </header>
      <main className="container legal__body">
        {page ? (
          <>
            <h1>{page.title}</h1>
            <p className="legal__draft">Borrador: los datos entre [corchetes] deben completarse y el texto revisarse con un profesional antes de publicar.</p>
            {page.sections.map((s) => <section key={s.h}><h2>{s.h}</h2><p>{s.p}</p></section>)}
          </>
        ) : (
          <h1>Página no encontrada</h1>
        )}
      </main>
    </div>
  )
}
