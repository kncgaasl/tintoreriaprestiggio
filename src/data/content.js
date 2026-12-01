/* ==========================================================
   CONTENIDO CENTRALIZADO — edita textos, precios y testimonios aquí.
   Los datos de contacto, direcciones, precios y testimonios son
   EJEMPLOS: sustitúyelos por los reales antes de publicar.
   Los nombres de icono corresponden a lucide-react (ver ui/Icon.jsx).
   ========================================================== */

export const site = {
  name: 'Tintorería Prestiggio',
  phone: '+34 675 742 684',
  phoneHref: 'tel:+34675742684',
  whatsappNumber: '34675742684', // sin + ni espacios
  instagramHandle: 'tintoreriaprestiggio', // PENDIENTE: sustituir por el usuario real de Instagram
  whatsappMessage: 'Hola, me gustaría solicitar una recogida a domicilio.',
  facebookUrl: 'https://www.facebook.com/tintoreriaprestiggio', // PENDIENTE: sustituir por la URL real de Facebook
  email: 'hola@tintoreriaprestiggio.es',
}

export const nav = {
  links: [
    { label: 'Servicios y tarifas', href: '#servicios' },
    { label: 'Cómo funciona', href: '#proceso' },
    { label: 'Para ti', href: '#perfiles' },
    { label: 'Opiniones', href: '#opiniones' },
    { label: 'FAQ', href: '#faq' },
  ],
  cta: { label: 'Solicitar recogida', href: '#contacto' },
}

export const hero = {
  badge: 'Primera recogida y entrega gratis',
  title: 'Su ropa, impecable. Su tiempo, intacto.',
  subtitle:
    'Recogemos en su puerta, limpiamos cada fibra con el método que le corresponde y devolvemos en 24-48 h. Para familias, restaurantes y empresas que no pueden perder una mañana en la tintorería.',
  primaryCta: { label: 'Solicitar recogida a domicilio', href: '#contacto' },
  secondaryCta: { label: 'Ver tarifas y servicios', href: '#servicios' },
  proofs: [
    { value: '24-48 h', label: 'entrega estándar' },
    { value: '0 €', label: 'primera recogida' },
    { value: 'desde 2,90 €', label: 'por camisa' },
  ],
  // Tarjetas flotantes del visual
  cards: {
    pickup: { icon: 'Truck', title: 'Recogida mañana', meta: 'Entre 10:00 y 12:00' },
    status: { icon: 'Sparkles', title: 'Abrigo de piel', meta: 'Tratamiento específico · en curso' },
    delivery: { icon: 'PackageCheck', title: 'Entregado en 36 h', meta: 'Con garantía de prenda' },
  },
}

export const problems = {
  eyebrow: 'Lo que le suena',
  title: 'Lo que nadie quiere de una tintorería',
  items: [
    {
      icon: 'Clock',
      title: 'No hay tiempo para ir',
      text: 'Horarios que chocan con el trabajo, colas y dos viajes por prenda. Una tarea de diez minutos que acaba costando una mañana.',
    },
    {
      icon: 'ShieldAlert',
      title: 'Miedo a que estropeen lo delicado',
      text: 'Un vestido de fiesta, un abrigo de piel o una alfombra no admiten un “ya veremos”. El error no se arregla con un reembolso.',
    },
    {
      icon: 'Hourglass',
      title: 'Entregas que no llegan a tiempo',
      text: 'Mantelería sin lavar un viernes de servicio, uniformes que faltan el lunes. En hostelería, un retraso es un turno improvisado.',
    },
  ],
}

export const benefits = {
  eyebrow: 'Por qué Prestiggio',
  title: 'Oficio artesanal, tecnología de precisión',
  intro:
    'Combinamos el criterio de quien lleva años tratando tejidos con maquinaria de limpieza ecológica que cuida la fibra y el planeta.',
  items: [
    {
      icon: 'Gem',
      title: 'Un tratamiento para cada fibra',
      text: 'Inspeccionamos, etiquetamos y elegimos el proceso según el tejido: seda, lana, piel, ante o algodón. Sin programas genéricos.',
    },
    {
      icon: 'Zap',
      title: 'Entrega en 24-48 h',
      text: 'Plazos reales y confirmados al recoger. Servicio urgente el mismo día para quien lo necesita.',
    },
    {
      icon: 'Wallet',
      title: 'Precios publicados',
      text: 'Tarifas claras, sin sorpresas al recoger. Los presupuestos a medida se envían por escrito antes de empezar.',
    },
    {
      icon: 'Truck',
      title: 'Puerta a puerta',
      text: 'Rutas programadas y recogidas urgentes. Elige franja horaria y le avisamos cuando el repartidor está cerca.',
    },
    {
      icon: 'Leaf',
      title: 'Limpieza ecológica',
      text: 'Disolventes de baja toxicidad y ciclos optimizados que reducen agua y energía, sin renunciar al resultado.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Garantía en prendas delicadas',
      text: 'Piel, ante y alfombras con seguro propio. Si algo no queda como prometimos, lo resolvemos.',
    },
  ],
}

export const process = {
  eyebrow: 'Cómo funciona',
  title: 'Cuatro pasos, cero desplazamientos',
  steps: [
    { icon: 'CalendarCheck', title: 'Pide la recogida', text: 'Formulario de un minuto o WhatsApp. Elige día y franja de dos horas.' },
    { icon: 'Truck', title: 'Recogemos en tu puerta', text: 'Revisamos las prendas contigo y anotamos manchas y particularidades.' },
    { icon: 'Sparkles', title: 'Limpieza a medida', text: 'Cada prenda sigue el proceso de su fibra, con control de calidad final.' },
    { icon: 'PackageCheck', title: 'Entrega en 24-48 h', text: 'Prendas planchadas, en percha o plegadas, listas para usar.' },
  ],
}

export const services = {
  eyebrow: 'Servicios y tarifas',
  title: 'Todo lo textil, con precio claro',
  intro: 'Precios orientativos por unidad, IVA incluido. Para volúmenes, hostelería y empresas, pide presupuesto a medida.',
  groups: [
    {
      icon: 'Shirt',
      title: 'Tintorería y lavandería diaria',
      text: 'Trajes, camisas, vestidos de fiesta y prendas delicadas.',
      prices: [
        { name: 'Camisa', price: '2,90 €' },
        { name: 'Traje (2 piezas)', price: '12,50 €' },
        { name: 'Vestido de fiesta', price: 'desde 14 €' },
        { name: 'Pantalón / falda', price: '5,50 €' },
      ],
    },
    {
      icon: 'BedDouble',
      title: 'Hogar, alfombras y cortinas',
      text: 'Edredones, cortinas y alfombras, con recogida incluida.',
      prices: [
        { name: 'Edredón (cama 90–150)', price: '18 €' },
        { name: 'Cortinas (m²)', price: '6 €' },
        { name: 'Alfombra (m²)', price: '9 €' },
        { name: 'Cojines y fundas', price: '4,50 €' },
      ],
    },
    {
      icon: 'Gem',
      title: 'Piel, ante y cuero',
      text: 'Tratamiento especializado con hidratación y protección.',
      prices: [
        { name: 'Chaqueta de piel', price: '38 €' },
        { name: 'Abrigo de piel / ante', price: '55 €' },
        { name: 'Bolso', price: 'desde 24 €' },
        { name: 'Pantalón de cuero', price: '30 €' },
      ],
      featured: true,
    },
  ],
  delivery: {
    title: 'Recogida y entrega a domicilio',
    text: 'Gratis en tu primer pedido. Después, gratis a partir de 25 € o 3,50 € por servicio. Urgente en el día: +6 €.',
    cta: { label: 'Reservar mi primera recogida', href: '#contacto' },
  },
}

export const profiles = {
  eyebrow: 'Soluciones por perfil',
  title: 'Un servicio, tres formas de usarlo',
  items: [
    {
      id: 'familias',
      icon: 'Users',
      label: 'Familias y particulares',
      title: 'Recuperen sus mañanas de sábado',
      text: 'Programen una ruta semanal o pidan una recogida puntual. Nos ocupamos de la ropa del día a día y de lo que no se puede meter en casa en la lavadora.',
      points: [
        'Ropa diaria, trajes y vestidos de fiesta',
        'Abrigos de piel, ante y cuero',
        'Edredones y alfombras sin salir de casa',
        'Franjas de 2 horas y aviso previo',
      ],
      cta: 'Pedir recogida',
    },
    {
      id: 'hosteleria',
      icon: 'UtensilsCrossed',
      label: 'Restaurantes y hostelería',
      title: 'Mantelería lista antes del servicio',
      text: 'Lavado y planchado industrial con rutas fijas y horarios comprometidos. Capacidad para absorber picos de fin de semana y eventos.',
      points: [
        'Mantelería, servilletas y cubremesas',
        'Uniformes de cocina y sala',
        'Entregas puntuales en ruta fija',
        'Tarifa plana de recogida y entrega',
      ],
      cta: 'Pedir presupuesto',
    },
    {
      id: 'empresas',
      icon: 'Building2',
      label: 'Empresas de servicios',
      title: 'Uniformidad impecable, factura única',
      text: 'Mantenimiento de uniformes corporativos y textiles de oficina para despachos, clínicas y empresas, con facturación mensual.',
      points: [
        'Uniformes corporativos y batas sanitarias',
        'Textiles de oficina y recepción',
        'Facturación mensual unificada',
        'Persona de contacto asignada',
      ],
      cta: 'Pedir presupuesto',
    },
  ],
}

export const testimonials = {
  eyebrow: 'Opiniones',
  title: 'Lo que dicen quienes ya nos confían su ropa',
  groups: [
    {
      label: 'Particulares',
      items: [
        { quote: 'Mandé un abrigo de ante con una mancha de vino que ya daba por perdida. Volvió en dos días sin rastro de ella y con el tacto intacto.', name: 'Marta S.', role: 'Clienta particular · Villanueva de la Cañada' },
        { quote: 'Tengo dos niños y turnos cambiantes. La recogida en la puerta me ha devuelto un par de horas cada semana. Y avisan antes de llegar.', name: 'Daniel R.', role: 'Cliente particular · Villanueva del Pardillo' },
              ],
    },
    {
      label: 'Hostelería y empresas',
      items: [
        { quote: 'Hace un año que nos entregan la mantelería cada martes y viernes a las 8:00. No hemos fallado un servicio por falta de textil.', name: 'Andrés M.', role: 'Gerente · Restaurante La Brasería' },
        { quote: 'Teníamos tres proveedores para uniformes y facturas distintas. Ahora una ruta, una factura mensual y una persona a la que llamar.', name: 'Elena V.', role: 'Directora · Clínica Dental Almagro' },
              ],
    },
  ],
}

export const faq = {
  eyebrow: 'Preguntas frecuentes',
  title: 'Lo que suelen preguntarnos',
  items: [
    {
      q: '¿Cuánto tardan en devolver mis prendas?',
      a: 'El plazo estándar es de 24 a 48 horas desde la recogida. Para piel, ante, alfombras y edredones puede ser de 3 a 5 días hábiles, y se lo confirmamos al recoger. Con el servicio urgente, las prendas de uso diario pueden estar listas el mismo día si se recogen antes de las 11:00.',
    },
    {
      q: '¿En qué zonas reparten?',
      a: 'Cubrimos Villanueva de la Cañada y los municipios cercanos indicados en el pie de página. Escriba su código postal en el formulario y le confirmamos cobertura y franja disponible. Si está fuera de zona, estudiamos rutas para empresas y hostelería.',
    },
    {
      q: '¿Qué pasa con las manchas difíciles?',
      a: 'Revisamos cada prenda a la recogida y pretratamos la mancha según su origen (vino, grasa, tinta, sudor) y la fibra. Si una mancha tiene pocas probabilidades de salir por completo, se lo comunicamos antes de seguir, nunca después.',
    },
    {
      q: '¿Cómo tratan las prendas de piel y las alfombras?',
      a: 'Piel y ante pasan por un proceso específico de limpieza, hidratación y protección, sin agua en exceso. Las alfombras se limpian según su material y se secan en cámara. Estas prendas cuentan con seguro propio incluido en el precio.',
    },
    {
      q: '¿Cuánto cuesta la recogida y la entrega?',
      a: 'Es gratis en su primer pedido. Después, es gratuita a partir de 25 € de pedido, o 3,50 € por servicio. Empresas y restaurantes tienen una tarifa plana según ruta y frecuencia.',
    },
    {
      q: '¿Puedo pedir presupuesto para grandes volúmenes?',
      a: 'Sí. Cuéntenos tipo de textil, volumen semanal y horarios, y le enviamos una propuesta por escrito en 24 horas laborables, con precio por unidad y condiciones de ruta.',
    },
  ],
}

export const contact = {
  eyebrow: 'Solicitar recogida o presupuesto',
  title: 'Reserve su primera recogida gratuita',
  text: 'Cuéntenos qué necesita. Le respondemos en menos de 2 horas laborables para confirmar día y franja.',
  perks: ['Primera recogida y entrega gratis', 'Respuesta en menos de 2 h laborables', 'Sin compromiso ni permanencia'],
  form: {
    serviceTypes: [
      { value: 'recogida', label: 'Recogida a domicilio (particular)' },
      { value: 'hosteleria', label: 'Presupuesto para restaurante / hostelería' },
      { value: 'empresa', label: 'Presupuesto para empresa' },
    ],
    timeSlots: ['Mañana (9:00–13:00)', 'Tarde (16:00–20:00)', 'Urgente (hoy)'],
    submit: 'Solicitar recogida',
    consent: 'He leído y acepto la',
    consentLink: 'política de privacidad',
    success: {
      title: '¡Solicitud recibida!',
      text: 'Le contactaremos en menos de 2 horas laborables para confirmar la recogida.',
      whatsapp: 'Confirmar por WhatsApp',
    },
  },
  direct: {
    title: '¿Prefiere hablar ya?',
    whatsapp: 'Escribir por WhatsApp',
    call: 'Llamar ahora',
  },
}

export const footer = {
  tagline: 'Cuidado textil profesional con recogida y entrega a domicilio.',
  hours: [
    { days: 'Lunes a viernes', time: '8:00 – 20:00' },
    { days: 'Sábados', time: '9:00 – 14:00' },
    { days: 'Domingos', time: 'Cerrado' },
  ],
  address: { street: 'Calle Olivar 1, local 4', city: '28691 Villanueva de la Cañada, Madrid' },
  coverage: ['Villanueva de la Cañada', 'Villanueva del Pardillo', 'Brunete', 'Quijorna', 'Villaviciosa de Odón', 'Boadilla del Monte', 'Valdemorillo'],
  legal: [
    { label: 'Aviso legal', href: '#/aviso-legal' },
    { label: 'Política de privacidad', href: '#/privacidad' },
    { label: 'Cookies', href: '#/cookies' },
  ],
}

/* Comprobador de cobertura. PENDIENTE: confirmar los códigos postales reales de reparto. */
export const coverage = {
  eyebrow: 'Cobertura y ubicación',
  title: '¿Llegamos a tu casa?',
  intro: 'Escribe tu código postal y te decimos al instante si hay ruta de recogida en tu zona.',
  zones: [
    { zip: '28691', name: 'Villanueva de la Cañada' },
    { zip: '28229', name: 'Villanueva del Pardillo' },
    { zip: '28690', name: 'Brunete' },
    { zip: '28692', name: 'Quijorna' },
    { zip: '28670', name: 'Villaviciosa de Odón' },
    { zip: '28660', name: 'Boadilla del Monte' },
    { zip: '28210', name: 'Valdemorillo' },
  ],
  mapLabel: 'Ver mapa de la tienda',
}

/* Calculadora orientativa. Los precios son numéricos para poder sumar. */
export const estimator = {
  eyebrow: 'Calcula tu pedido',
  title: 'Tu pedido, con precio antes de empezar',
  intro: 'Estimación orientativa con las tarifas de arriba. El precio final se confirma al recoger las prendas.',
  freeFrom: 25,
  deliveryFee: 3.5,
  items: [
    { id: 'camisa', name: 'Camisa', price: 2.9, qty: 4 },
    { id: 'traje', name: 'Traje (2 piezas)', price: 12.5, qty: 2 },
    { id: 'pantalon', name: 'Pantalón / falda', price: 5.5, qty: 0 },
    { id: 'vestido', name: 'Vestido de fiesta', price: 14, qty: 0 },
    { id: 'edredon', name: 'Edredón', price: 18, qty: 0 },
    { id: 'piel', name: 'Chaqueta de piel', price: 38, qty: 0 },
  ],
}

/* Textos legales. BORRADOR: sustituir los [corchetes] y revisar con un profesional antes de publicar. */
export const legal = {
  'aviso-legal': {
    title: 'Aviso legal',
    sections: [
      { h: 'Titular del sitio web', p: 'Denominación: [razón social o nombre del titular]. NIF/CIF: [NIF]. Domicilio: Calle Olivar 1, local 4, 28691 Villanueva de la Cañada, Madrid. Teléfono: +34 675 742 684. Email: [email de contacto].' },
      { h: 'Objeto', p: 'Este sitio web ofrece información sobre los servicios de Tintorería Prestiggio y permite solicitar recogidas y presupuestos. Las tarifas mostradas son orientativas y se confirman al recoger las prendas.' },
      { h: 'Propiedad intelectual', p: 'Los contenidos, el logotipo y el diseño de esta web pertenecen al titular. Queda prohibida su reproducción sin autorización.' },
    ],
  },
  privacidad: {
    title: 'Política de privacidad',
    sections: [
      { h: 'Responsable del tratamiento', p: '[Razón social], NIF [NIF], Calle Olivar 1, local 4, 28691 Villanueva de la Cañada, Madrid. Contacto: [email de contacto].' },
      { h: 'Finalidad', p: 'Utilizamos los datos que nos facilita en el formulario (nombre, teléfono, código postal y detalles del pedido) únicamente para gestionar su solicitud de recogida o presupuesto y contactar con usted.' },
      { h: 'Base legal y conservación', p: 'La base legal es su consentimiento y la aplicación de medidas precontractuales a su petición. Conservamos los datos el tiempo necesario para atender la solicitud y cumplir obligaciones legales.' },
      { h: 'Destinatarios', p: 'Los datos del formulario se envían a nuestro correo mediante el proveedor Web3Forms. No se ceden a terceros salvo obligación legal.' },
      { h: 'Sus derechos', p: 'Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a [email de contacto]. También puede reclamar ante la Agencia Española de Protección de Datos (aepd.es).' },
    ],
  },
  cookies: {
    title: 'Política de cookies',
    sections: [
      { h: 'Uso de cookies', p: 'Esta web no utiliza cookies propias ni de analítica. El mapa de Google Maps solo se carga si usted pulsa «Ver mapa de la tienda»; en ese momento Google puede instalar sus propias cookies.' },
      { h: 'Cómo gestionarlas', p: 'Puede borrar o bloquear las cookies desde la configuración de su navegador.' },
    ],
  },
}
