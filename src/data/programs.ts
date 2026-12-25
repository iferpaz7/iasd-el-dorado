import type { IconName } from '../lib/icons';

export type ProgramCategory = 'adoracion' | 'comunidad' | 'familias' | 'servicio';

export interface Program {
  slug: string;
  name: string;
  category: ProgramCategory;
  icon: IconName;
  tagline: string;
  description: string;
  schedule: string;
  audience: string;
  featured: boolean;
  /** Color de acento editorial del programa. */
  accent: 'denim' | 'gold' | 'clay' | 'sage';
}

export interface ProgramCategoryInfo {
  id: ProgramCategory | 'todos';
  label: string;
  description: string;
}

export const programCategories: ProgramCategoryInfo[] = [
  {
    id: 'todos',
    label: 'Todos',
    description: 'Todo lo que ocurre en nuestra iglesia durante la semana.'
  },
  {
    id: 'adoracion',
    label: 'Adoración',
    description: 'Espacios para encontrarte con Dios y crecer en su Palabra.'
  },
  {
    id: 'comunidad',
    label: 'Comunidad',
    description: 'Amistad, oración y acompañamiento para cada etapa de la vida.'
  },
  {
    id: 'familias',
    label: 'Familias',
    description: 'Formación y aventura para niños, adolescentes y sus hogares.'
  },
  {
    id: 'servicio',
    label: 'Servicio',
    description: 'Compasión que se vuelve acción en favor de nuestra comunidad.'
  }
];

export const categoryLabels: Record<ProgramCategory, string> = {
  adoracion: 'Adoración',
  comunidad: 'Comunidad',
  familias: 'Familias',
  servicio: 'Servicio'
};

export const programs: Program[] = [
  {
    slug: 'escuela-sabatica',
    name: 'Escuela Sabática',
    category: 'adoracion',
    icon: 'book-open',
    tagline: 'Un viaje por la Biblia, en comunidad.',
    description:
      'Cada sábado nos reunimos en grupos por edades para estudiar la lección, hacer preguntas y descubrir cómo la Palabra de Dios ilumina la vida cotidiana. No necesitas experiencia previa: solo curiosidad y ganas de aprender.',
    schedule: 'Sábados · 09:00 – 10:15',
    audience: 'Todas las edades',
    featured: true,
    accent: 'denim'
  },
  {
    slug: 'culto-de-adoracion',
    name: 'Culto de adoración',
    category: 'adoracion',
    icon: 'sunrise',
    tagline: 'El encuentro que le da sentido a la semana.',
    description:
      'Alabanzas, oración, ofrendas voluntarias y un mensaje bíblico lleno de esperanza. Un espacio para descansar de la rutina, encontrarte con Dios y con personas que quieren caminar contigo.',
    schedule: 'Sábados · 10:30 – 12:00',
    audience: 'Toda la familia',
    featured: true,
    accent: 'gold'
  },
  {
    slug: 'ministerio-de-musica',
    name: 'Ministerio de Música',
    category: 'adoracion',
    icon: 'music',
    tagline: 'Voces e instrumentos al servicio de la esperanza.',
    description:
      'Coros, grupos vocales e instrumentistas que preparan con dedicación la alabanza de nuestros cultos. Si cantas o tocas algún instrumento, queremos conocerte y acompañarte a desarrollar tu don.',
    schedule: 'Ensayos: viernes · 19:00 · Sirve los sábados',
    audience: 'Jóvenes y adultos',
    featured: false,
    accent: 'denim'
  },
  {
    slug: 'sociedad-de-jovenes',
    name: 'Sociedad de Jóvenes',
    category: 'comunidad',
    icon: 'sparkles',
    tagline: 'Amistad real, fe viva y ganas de servir.',
    description:
      'Un espacio creado por y para jóvenes: música, reflexión, actividades recreativas y proyectos de servicio. Aquí puedes ser tú mismo, hacer amigos y descubrir el propósito que Dios tiene para tu vida.',
    schedule: 'Sábados · 17:00',
    audience: 'Adolescentes y jóvenes',
    featured: true,
    accent: 'clay'
  },
  {
    slug: 'grupos-pequenos-y-oracion',
    name: 'Grupos pequeños y oración',
    category: 'comunidad',
    icon: 'heart-handshake',
    tagline: 'Nadie debería caminar solo.',
    description:
      'A mitad de semana abrimos un espacio para orar unos por otros, compartir la Biblia y acompañarnos en las alegrías y los desafíos. Un grupo pequeño es el lugar ideal para hacer preguntas y crecer en confianza.',
    schedule: 'Miércoles · 19:30',
    audience: 'Todos',
    featured: false,
    accent: 'sage'
  },
  {
    slug: 'ministerio-de-la-mujer',
    name: 'Ministerio de la Mujer',
    category: 'comunidad',
    icon: 'flower-2',
    tagline: 'Crecer, sanar y servir juntas.',
    description:
      'Encuentros pensados para acompañar a las mujeres en su caminar con Dios: estudios bíblicos, talleres, conversaciones honestas y proyectos solidarios. Un espacio seguro para ser escuchada y para servir.',
    schedule: 'Reunión mensual · sábados 16:00',
    audience: 'Mujeres',
    featured: false,
    accent: 'clay'
  },
  {
    slug: 'ministerio-del-hombre',
    name: 'Ministerio del Hombre',
    category: 'comunidad',
    icon: 'compass',
    tagline: 'Hombres que crecen y acompañan.',
    description:
      'Un espacio para fortalecer la fe, la integridad y el liderazgo servicial. Compartimos experiencias, estudiamos la Palabra y organizamos actividades de servicio para bendecir a nuestras familias y a la comunidad.',
    schedule: 'Reunión mensual · sábados 16:00',
    audience: 'Hombres',
    featured: false,
    accent: 'denim'
  },
  {
    slug: 'club-de-aventureros',
    name: 'Club de Aventureros',
    category: 'familias',
    icon: 'tent',
    tagline: 'Pequeños exploradores, grandes valores.',
    description:
      'Niñas y niños de 4 a 9 años aprenden mientras juegan: canciones, manualidades, historias bíblicas y actividades al aire libre. Un espacio para desarrollar valores, amistad y amor por la naturaleza.',
    schedule: 'Sábados · 15:00',
    audience: 'Niños de 4 a 9 años y sus familias',
    featured: true,
    accent: 'gold'
  },
  {
    slug: 'club-de-conquistadores',
    name: 'Club de Conquistadores',
    category: 'familias',
    icon: 'flag',
    tagline: 'Aventura, disciplina y propósito.',
    description:
      'Adolescentes de 10 a 15 años crecen en equipo a través de excursiones, especialidades, servicio comunitario y el desarrollo de habilidades prácticas. Aquí la aventura se vive con responsabilidad y fe.',
    schedule: 'Sábados · 15:00',
    audience: 'Adolescentes de 10 a 15 años',
    featured: true,
    accent: 'clay'
  },
  {
    slug: 'accion-social-y-adra',
    name: 'Acción social y ADRA',
    category: 'servicio',
    icon: 'hand-heart',
    tagline: 'La fe también se demuestra sirviendo.',
    description:
      'Organizamos visitas a personas enfermas o vulnerables, colectas solidarias y jornadas de servicio en beneficio de la comunidad. Si quieres poner tus manos y tu tiempo al servicio de los demás, este es tu lugar.',
    schedule: 'Jornadas según calendario',
    audience: 'Voluntarios y familias',
    featured: true,
    accent: 'sage'
  }
];

/** Programas que se destacan en la página de inicio. */
export const featuredPrograms = [
  'escuela-sabatica',
  'sociedad-de-jovenes',
  'club-de-aventureros',
  'accion-social-y-adra'
]
  .map((slug) => programs.find((program) => program.slug === slug))
  .filter((program): program is Program => Boolean(program));

export const accentStyles: Record<
  Program['accent'],
  { badge: string; iconWrap: string; bar: string; soft: string }
> = {
  denim: {
    badge: 'bg-denim-50 text-denim-700 ring-denim-200',
    iconWrap: 'bg-denim-600 text-cream-50',
    bar: 'bg-denim-500',
    soft: 'bg-denim-50'
  },
  gold: {
    badge: 'bg-gold-100 text-gold-800 ring-gold-200',
    iconWrap: 'bg-gold-400 text-ink-900',
    bar: 'bg-gold-400',
    soft: 'bg-gold-100'
  },
  clay: {
    badge: 'bg-clay-50 text-clay-800 ring-clay-200',
    iconWrap: 'bg-clay-600 text-cream-50',
    bar: 'bg-clay-500',
    soft: 'bg-clay-50'
  },
  sage: {
    badge: 'bg-sage-50 text-sage-800 ring-sage-200',
    iconWrap: 'bg-sage-600 text-cream-50',
    bar: 'bg-sage-500',
    soft: 'bg-sage-50'
  }
};

export const programsByCategory = (category: ProgramCategory | 'todos') =>
  category === 'todos'
    ? programs
    : programs.filter((program) => program.category === category);
