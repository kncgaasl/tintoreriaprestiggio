import LogoMark from './LogoMark.jsx'
import './Logo.css'

export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <LogoMark size={46} variant={light ? 'light' : 'dark'} />
      <span className="logo__text">
        <span>Tintorería</span>
        <strong>Prestiggio</strong>
      </span>
    </span>
  )
}
