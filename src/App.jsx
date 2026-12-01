import { useEffect, useState } from 'react'
import Navbar from './components/sections/Navbar.jsx'
import Hero from './components/sections/Hero.jsx'
import Problems from './components/sections/Problems.jsx'
import Benefits from './components/sections/Benefits.jsx'
import Process from './components/sections/Process.jsx'
import Services from './components/sections/Services.jsx'
import Coverage from './components/sections/Coverage.jsx'
import Profiles from './components/sections/Profiles.jsx'
import Testimonials from './components/sections/Testimonials.jsx'
import Faq from './components/sections/Faq.jsx'
import Contact from './components/sections/Contact.jsx'
import Footer from './components/sections/Footer.jsx'
import StickyBar from './components/sections/StickyBar.jsx'
import LegalPage from './components/sections/LegalPage.jsx'

// Rutas legales por hash: #/privacidad, #/aviso-legal, #/cookies
const legalSlug = () => (window.location.hash.startsWith('#/') ? window.location.hash.slice(2) : null)

export default function App() {
  const [slug, setSlug] = useState(legalSlug)

  useEffect(() => {
    const onHash = () => {
      const next = legalSlug()
      setSlug(next)
      if (next) window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (slug) return <LegalPage slug={slug} />

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Problems />
        <Process />
        <Profiles />
        <Benefits />
        <Coverage />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyBar />
    </>
  )
}
