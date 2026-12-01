import {
  Truck, Sparkles, PackageCheck, Clock, ShieldAlert, Hourglass, Gem, Zap, Wallet,
  Leaf, ShieldCheck, CalendarCheck, Shirt, BedDouble, Users, UtensilsCrossed, Building2,
} from 'lucide-react'

// Para usar un icono nuevo en content.js, impórtalo y añádelo aquí.
const icons = {
  Truck, Sparkles, PackageCheck, Clock, ShieldAlert, Hourglass, Gem, Zap, Wallet,
  Leaf, ShieldCheck, CalendarCheck, Shirt, BedDouble, Users, UtensilsCrossed, Building2,
}

export default function Icon({ name, size = 22, strokeWidth = 1.7, ...rest }) {
  const Cmp = icons[name]
  return Cmp ? <Cmp size={size} strokeWidth={strokeWidth} aria-hidden="true" {...rest} /> : null
}
