/**
 * Datos editables del sitio de la IASD El Dorado.
 *
 * Los campos vacíos se omiten en la interfaz: no se muestran datos de ejemplo.
 * La ubicación y los canales de contacto provienen del enlace de Google Maps y
 * de la página de Facebook de la iglesia. Antes de publicar, confirma horarios,
 * datos bancarios y el resto de campos pendientes. Consulta README.md →
 * "Datos confirmados y por confirmar".
 */

export const site = {
  name: 'IASD El Dorado',
  legalName: 'Iglesia Adventista del Séptimo Día El Dorado',
  shortName: 'El Dorado',
  city: 'Quito',
  province: 'Pichincha',
  country: 'Ecuador',
  locale: 'es_EC',
  /**
   * Dominio principal elegido: iasdeldorado.com. Reserva iasdeldorado.org
   * para redirigir con 301 al dominio principal.
   */
  url: 'https://iasdeldorado.com',
  tagline: 'Una familia. Un lugar. Una esperanza.',
  description:
    'Iglesia Adventista del Séptimo Día El Dorado, en Quito. Ven a conocernos: tenemos un lugar para ti y para tu familia. Consulta nuestros programas, planifica tu visita o escríbenos.',

  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'Programas', href: '/programas' },
    { label: 'Visítanos', href: '/visitanos' },
    { label: 'Donar', href: '/donar' },
    { label: 'Contacto', href: '/contacto' }
  ],

  announcement:
    'Sábados de esperanza · Escuela Sabática 9:00 · Culto de adoración 10:30',

  /** Horarios base. La congregación puede ajustarlos según su programación local. */
  services: [
    {
      id: 'escuela-sabatica',
      day: 'Sábado',
      name: 'Escuela Sabática',
      time: '09:00',
      end: '10:15',
      description:
        'Estudiamos la Biblia en grupos pequeños, con espacio para preguntas y conversación.',
      icon: 'book-open' as const,
      highlight: false
    },
    {
      id: 'culto-de-adoracion',
      day: 'Sábado',
      name: 'Culto de adoración',
      time: '10:30',
      end: '12:00',
      description:
        'Alabanza, oración y un mensaje bíblico para renovar tu esperanza.',
      icon: 'sunrise' as const,
      highlight: true
    },
    {
      id: 'grupos-pequenos-y-oracion',
      day: 'Miércoles',
      name: 'Grupos pequeños y oración',
      time: '19:30',
      end: '20:45',
      description:
        'Una pausa a mitad de semana para orar, compartir y crecer juntos.',
      icon: 'heart-handshake' as const,
      highlight: false
    }
  ],

  /** Ritmo semanal que se muestra en Inicio y Programas. */
  weeklyRhythm: [
    {
      day: 'Sábado',
      time: '09:00',
      title: 'Escuela Sabática',
      detail: 'Estudio bíblico para todas las edades',
      category: 'adoracion' as const
    },
    {
      day: 'Sábado',
      time: '10:30',
      title: 'Culto de adoración',
      detail: 'Alabanza, Palabra y comunidad',
      category: 'adoracion' as const
    },
    {
      day: 'Sábado',
      time: '15:00',
      title: 'Clubes infantiles y juveniles',
      detail: 'Aventureros y Conquistadores',
      category: 'familias' as const
    },
    {
      day: 'Sábado',
      time: '17:00',
      title: 'Sociedad de Jóvenes',
      detail: 'Amistad, música y servicio',
      category: 'comunidad' as const
    },
    {
      day: 'Miércoles',
      time: '19:30',
      title: 'Grupos pequeños y oración',
      detail: 'Fe compartida a mitad de semana',
      category: 'comunidad' as const
    }
  ],

  /**
   * Ubicación confirmada con el enlace de Google Maps de la iglesia
   * (maps.app.goo.gl/LWp4U453mAKTDRbC9), su página de Facebook y el punto
   * correspondiente en OpenStreetMap. `reference` queda vacío hasta contar con
   * un punto de referencia confirmado por la iglesia local.
   */
  location: {
    sector: 'Sector El Dorado',
    city: 'Quito',
    province: 'Pichincha',
    country: 'Ecuador',
    exactAddress: 'Fray Vicente Solano y Equinoccio, esquina' as string,
    reference: '' as string,
    lat: -0.2179858,
    lng: -78.4923501,
    mapsUrl: 'https://maps.app.goo.gl/LWp4U453mAKTDRbC9',
    wazeUrl: 'https://waze.com/ul?ll=-0.2179858%2C-78.4923501&navigate=yes',
    osmUrl:
      'https://www.openstreetmap.org/?mlat=-0.2180011&mlon=-78.4923320#map=18/-0.21800/-78.49233'
  },

  /**
   * Canales directos confirmados en la página de Facebook de la iglesia
   * («Iglesia Adventista El Dorado UIO»). Los campos vacíos no se muestran.
   */
  contact: {
    email: 'iglesiaeldoradouio@gmail.com' as string,
    /** Teléfono publicado en Facebook, en formato internacional. */
    phone: '+593 98 492 6693' as string,
    /** Solo dígitos con código de país, sin +. Es el mismo móvil publicado. */
    whatsapp: '593984926693' as string,
    instagram: '' as string,
    facebook:
      'https://www.facebook.com/profile.php?id=100090153173992' as string,
    youtube: '' as string
  },

  donations: {
    /**
     * Cuentas bancarias oficiales. Cada elemento se muestra en /donar y en la
     * confirmación del formulario de compromiso. Déjalo vacío si aún no se
     * confirman; el sitio explicará cómo coordinar la entrega.
     */
    bankAccounts: [] as Array<{
      fund: string;
      bank: string;
      accountType: string;
      accountNumber: string;
      holder: string;
    }>,
    /** Enlace oficial de donación en línea (por ejemplo, Adventist Giving). */
    onlineUrl: '' as string,
    /** Nota breve sobre quién recibe las donaciones. */
    treasurerNote:
      'Un miembro del equipo de tesorería te contactará para coordinar la entrega y resolver tus dudas.',
    funds: [
      {
        id: 'diezmo',
        name: 'Diezmo',
        icon: 'church' as const,
        summary: 'Sostiene la misión de la iglesia y el acompañamiento pastoral.',
        detail:
          'Tu diezmo ayuda a que la predicación del evangelio y el cuidado de las congregaciones lleguen más lejos, en Quito y en el mundo.'
      },
      {
        id: 'ofrenda-local',
        name: 'Ofrenda local',
        icon: 'home' as const,
        summary: 'Fortalece los ministerios y las necesidades de nuestra iglesia.',
        detail:
          'Se destina a los proyectos y actividades de la iglesia local: programas para niños, jóvenes y familias, materiales y apoyo a quienes lo necesitan.'
      },
      {
        id: 'mision',
        name: 'Misión y ayuda social',
        icon: 'hand-heart' as const,
        summary: 'Lleva esperanza a través del servicio y la solidaridad.',
        detail:
          'Apoya iniciativas de evangelismo, ayuda humanitaria y proyectos de servicio en beneficio de la comunidad.'
      }
    ],
    faqs: [
      {
        question: '¿Este sitio cobra mi donación automáticamente?',
        answer:
          'No. Aquí no se procesan pagos ni se piden datos de tarjeta. El formulario registra tu compromiso para que el equipo de tesorería te contacte y coordine contigo la entrega por transferencia, en efectivo durante el culto o por el medio que acuerden.'
      },
      {
        question: '¿Puedo donar en efectivo?',
        answer:
          'Sí. Puedes entregar tu ofrenda o diezmo en persona durante el culto, identificando al equipo de tesorería. Si prefieres, registra tu compromiso y te indicamos cómo hacerlo.'
      },
      {
        question: '¿Puedo elegir el destino de mi donación?',
        answer:
          'Sí. Puedes indicar si deseas apoyar el diezmo, la ofrenda local o los proyectos de misión y ayuda social. Si tienes una carga específica, cuéntanoslo en el mensaje y lo conversamos contigo.'
      },
      {
        question: '¿Recibiré un comprobante?',
        answer:
          'Al coordinar tu entrega, puedes solicitar un comprobante al equipo de tesorería. Guárdalo como respaldo de tu aporte.'
      },
      {
        question: '¿Qué pasa con mis datos personales?',
        answer:
          'Solo los usamos para responder a tu compromiso y coordinar la entrega. No los compartimos con terceros ni los usamos para fines publicitarios. Puedes conocer más en nuestra política de privacidad.'
      },
      {
        question: '¿Puedo donar en especie o como voluntario?',
        answer:
          '¡Gracias por tu disposición! Escríbenos desde la página de contacto, cuéntanos qué te gustaría aportar y te conectaremos con el ministerio o equipo correspondiente.'
      }
    ]
  },

  visitFaqs: [
    {
      question: '¿Tengo que vestirme de una manera especial?',
      answer:
        'No hay un código de vestimenta. Ven con ropa cómoda; verás que algunas personas prefieren vestir con sobriedad y otras llegan con su ropa de todos los días. Lo importante es que te sientas bienvenido.'
    },
    {
      question: '¿Puedo asistir aunque no sea adventista?',
      answer:
        'Por supuesto. Muchas personas llegan por primera vez para conocer, acompañar a un amigo o simplemente porque tenían curiosidad. No tienes que saber nada especial ni comprometerte con nada.'
    },
    {
      question: '¿Cómo es un culto de sábado?',
      answer:
        'La Escuela Sabática comienza a las 9:00 y dura poco más de una hora. Luego, a las 10:30, celebramos el culto de adoración: cantamos, oramos, presentamos nuestras ofrendas voluntarias y escuchamos un mensaje bíblico. Terminamos alrededor del mediodía.'
    },
    {
      question: '¿Qué hay para mis hijos?',
      answer:
        'Los niños son parte de la familia de la iglesia. En la Escuela Sabática participan en grupos por edades y en el culto siempre son bienvenidos. Si vienes con niños pequeños, avísanos al planificar tu visita para recibirlos con cariño.'
    },
    {
      question: '¿Cuánto cuesta asistir? ¿Tengo que dar dinero?',
      answer:
        'Asistir es completamente gratis. Las ofrendas son voluntarias y nadie te pedirá dinero. Si deseas colaborar, puedes hacerlo; si no, no pasa nada.'
    },
    {
      question: '¿Dónde queda la iglesia y cómo llego?',
      answer:
        'Estamos en Fray Vicente Solano y Equinoccio, esquina, en el sector El Dorado, Quito. En la sección «Cómo llegar» de esta página puedes abrir la ubicación exacta en Google Maps, Waze u OpenStreetMap. Si tienes dudas, escríbenos o déjanos tu plan de visita y te guiamos.'
    },
    {
      question: '¿Qué pasa si llego tarde o me siento nervioso?',
      answer:
        'Llega cuando puedas: siempre habrá alguien para recibirte. Si es tu primera vez, puedes pedirnos que te esperemos en la entrada. Queremos que tu primer sábado sea tranquilo y que te vayas con ganas de volver.'
    }
  ],

  photoCredits: {
    author: 'Diego Delso',
    source: 'Wikimedia Commons',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Vista_de_Quito_desde_El_Panecillo,_Ecuador,_2015-07-22,_DD_60.JPG'
  }
} as const;

/** Presenta el número de WhatsApp en formato legible (+593 98 492 6693). */
export function formatWhatsApp(number: string): string {
  const digits = number.replace(/\D/g, '');
  const match = /^593(\d{2})(\d{3})(\d{4})$/.exec(digits);
  return match ? `+593 ${match[1]} ${match[2]} ${match[3]}` : `+${digits}`;
}

/** Motivos disponibles en el formulario de contacto (valor → etiqueta). */
export const contactReasons = [
  { value: '', label: 'Selecciona un motivo' },
  { value: 'visitar', label: 'Quiero visitar la iglesia' },
  { value: 'biblia', label: 'Quiero estudiar la Biblia' },
  { value: 'oracion', label: 'Quiero pedir oración' },
  { value: 'programas', label: 'Quiero información sobre un programa' },
  { value: 'donar', label: 'Quiero donar o soy voluntario' },
  { value: 'otro', label: 'Otro motivo' }
] as const;

/** Fondos para el formulario de compromiso de donación. */
export const donationFundOptions = [
  { value: '', label: 'Selecciona el destino de tu aporte' },
  { value: 'diezmo', label: 'Diezmo' },
  { value: 'ofrenda-local', label: 'Ofrenda local' },
  { value: 'mision', label: 'Misión y ayuda social' },
  { value: 'donde-mas-se-necesite', label: 'Donde más se necesite' }
] as const;
