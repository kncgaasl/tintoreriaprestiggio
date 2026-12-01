import { useId } from 'react'

/**
 * Marca de Tintorería Prestiggio: dos gotas (índigo / azul acero) y dos hojas verdes.
 * variant="light" usa tonos claros para fondos oscuros.
 * Para usar el logo original, sustituye este SVG por <img src="/logo.png" />.
 */
const DROP = 'M432 272C500 255 600 255 690 320C770 375 810 470 770 510C730 550 650 520 600 470C550 420 540 330 432 272Z'
const LEAF = 'M280 400C290 340 380 290 470 302C430 340 350 405 280 400Z'
const FLIP = 'rotate(180 523 473)'

export default function LogoMark({ size = 40, variant = 'dark', className = '', ...rest }) {
  const id = useId().replace(/:/g, '')
  const stops = variant === 'light'
    ? { a: '#9db4ff', b: '#6fb3d8', leaf1: '#b5e07c', leaf2: '#7fbf4a' }
    : { a: '#2e3a78', b: '#3f7ea0', leaf1: '#79b248', leaf2: '#3f7f24' }

  return (
    <svg width={size} height={size * 0.78} viewBox="245 250 560 440" className={className} aria-hidden="true" {...rest}>
      <defs>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={stops.a} />
          <stop offset="1" stopColor={stops.b} />
        </linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={stops.leaf1} />
          <stop offset="1" stopColor={stops.leaf2} />
        </linearGradient>
      </defs>
      <path d={DROP} fill={`url(#${id}d)`} />
      <path d={DROP} fill={`url(#${id}d)`} transform={FLIP} />
      <path d={LEAF} fill={`url(#${id}l)`} />
      <path d={LEAF} fill={`url(#${id}l)`} transform={FLIP} />
    </svg>
  )
}
