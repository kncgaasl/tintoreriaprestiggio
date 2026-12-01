import Navbar from './components/sections/Navbar.jsx'
import Hero from './components/sections/Hero.jsx'
import Problems from './components/sections/Problems.jsx'
import Benefits from './components/sections/Benefits.jsx'
import Process from './components/sections/Process.jsx'
import Services from './components/sections/Services.jsx'
import Profiles from './components/sections/Profiles.jsx'
import Testimonials from './components/sections/Testimonials.jsx'
import Faq from './components/sections/Faq.jsx'
import Contact from './components/sections/Contact.jsx'
import Footer from './components/sections/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Benefits />
        <Process />
        <Services />
        <Profiles />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
