# Sistema de diseño — IASD El Dorado

## Concepto

**Editorial cálido con raíces andinas.** El sitio se siente como una revista bien
impresa: papel marfil con grano sutil, titulares serif expresivos, mucho aire,
composición asimétrica y detalles que evocan la geografía y la cultura andina sin
convertirse en decoración folclórica. La marca oficial de la IASD aporta seriedad y
confianza; el tono editorial la vuelve cercana.

Tres ideas guían cada página:

1. **Un lugar para ti.** El mensaje central es la bienvenida; el diseño debe reducir
   barreras, no levantar muros.
2. **La columna del sábado.** El dorado cálido y el símbolo oficial en la columna
   denim representan el día de adoración y la esperanza que la iglesia ofrece.
3. **Claridad para dar el siguiente paso.** Cada sección termina en una acción
   concreta: ver un programa, planificar una visita, escribir, donar.

El sistema se implementa con tokens de Tailwind CSS 4 en `src/styles/globals.css`
(`@theme`, `@layer components`, `@layer utilities`). Las páginas usan utilidades y las
clases de componente documentadas abajo.

---

## Marca oficial IASD

Los archivos oficiales viven en `public/brand/` y provienen del CDN oficial de la IASD:

| Archivo | Uso |
| --- | --- |
| `adventist-es--denim.svg` | Logotipo oficial completo en español, azul denim, sobre fondos claros (cabecera, 404, tarjeta OG). |
| `adventist-es--white.svg` | Logotipo oficial completo en blanco, sobre fondos oscuros (pie de página). |
| `adventist-symbol--denim.svg` | Símbolo oficial en denim (favicon, marca de agua, columna dorada). |
| `adventist-symbol--white.svg` | Símbolo oficial en blanco sobre denim (CtaBand, confirmaciones, panel OG). |

También están los PNG derivados del símbolo denim: `favicon-32.png`,
`apple-touch-icon.png` e `icon-512.png`, además de `favicon.svg` (copia del símbolo
denim). Se regeneran con `pnpm generate:icons`.

### Reglas de uso

- **No modificar** los SVG: ni color, ni proporciones, ni añadir textos o contornos.
- El **símbolo** se usa siempre en un color sólido oficial: **denim** (`#2F557F` /
  `denim-600` o `denim-700`) o **blanco** (`cream-50`/`#FEFCF7`). En el sitio se usa
  denim o blanco; no se aplican degradados, sombras ni otros colores al símbolo.
- El logotipo va acompañado del identificador textual **«El Dorado · Quito · Ecuador»**
  cuando el espacio lo permite (cabecera), nunca integrado dentro del SVG.
- Mantén aire alrededor del logotipo (como mínimo la altura de la «A» de Adventista) y
  un tamaño mínimo de 32 px de alto en pantallas.
- Sobre fondos claros usa la versión denim; sobre denim oscuro (`denim-900`/`950`) o
  fotografías oscuras, la versión blanca.
- No usar el logotipo como patrón repetido, ni como marca de agua gigante, ni
  distorsionarlo, rotarlo o recolorearlo.
- El nombre se escribe **Iglesia Adventista del Séptimo Día El Dorado** (nombre
  completo) o **IASD El Dorado** (nombre corto). No usar «IASD ElDorado» ni
  «Iglesia Adventista El Dorado» en textos formales.

### El símbolo en composición: la «columna del sábado»

En el héroe de Inicio, el símbolo oficial aparece en blanco dentro de una columna
dorada vertical en el borde derecho de la fotografía, con líneas de montaña en la base.
Esa columna es el motivo de marca del sitio: une el símbolo, el dorado y la idea del
sábado. En la tarjeta Open Graph se repite como panel denim con el símbolo blanco.
No debe tapar texto ni rostros; su ancho es proporcional a la fotografía.

---

## Paleta de color

Tokens definidos en `src/styles/globals.css` (`@theme`). Los nombres son también las
clases de Tailwind (`bg-denim-600`, `text-gold-700`, etc.).

| Rol | Token principal | Hex | Dónde se usa |
| --- | --- | --- | --- |
| **Denim oficial IASD** | `denim-600` | `#2F557F` | Botón primario, enlaces, iconos, acentos de titulares. |
| Denim profundo | `denim-900` / `denim-950` | `#172B3F` / `#0E1C2B` | Tarjetas oscuras, CtaBand, pie de página. |
| Denim claro | `denim-50` / `denim-100` / `denim-200` | `#F1F5F9` / `#E1EAF2` / `#C6D8E7` | Fondos suaves, bordes, estados hover. |
| **Papel marfil** | `cream-50` / `cream-100` | `#FEFCF7` / `#FAF5EA` | Fondos base y alternos de sección. |
| Papel más cálido | `cream-200` / `cream-300` | `#F3EAD9` / `#E8DAC1` | Detalles, bordes decorativos. |
| **Dorado cálido** | `gold-400` | `#E4AE54` | Botón dorado, subrayados, columna del símbolo, adornos. |
| Dorado texto | `gold-700` / `gold-800` | `#8E5A1C` / `#704718` | Etiquetas «eyebrow» y textos dorados sobre fondo claro (contraste AA). |
| Dorado claro | `gold-100` / `gold-200` / `gold-300` | `#FBF1DC` / `#F6DFB4` / `#EFC981` | Fondos de avisos, texto dorado sobre denim. |
| **Arcilla andina** | `clay-600` / `clay-700` | `#A04A2E` / `#823B26` | Errores de formulario, acento editorial puntual. |
| **Verde salvia** | `sage-500` / `sage-600` | `#587966` / `#456353` | Acento del programa de acción social y grupos pequeños. |
| **Tinta** | `ink-900` / `ink-700` / `ink-600` | `#16222E` / `#36495C` / `#4C6074` | Texto principal, secundario y párrafos. |

Reglas de color:

- El fondo dominante es papel marfil (`cream-50`), alternando con `cream-100` para
  separar secciones. El blanco puro queda reservado para tarjetas y formularios.
- El denim profundo se usa en bloques de alto impacto (CtaBand, tarjetas de
  confirmación, pie de página) y siempre con texto `cream-50`/`cream-100`.
- El dorado solo se usa como acento o en el botón dorado de la cabecera/CTA. Nunca como
  color de párrafos largos.
- Los textos sobre fondos claros usan como mínimo `ink-600`; los textos dorados sobre
  claro usan `gold-700` u `gold-800`; sobre denim, `gold-300` y `cream-100/80`.
- El grano de papel es un `body::after` fijo con `opacity: 0.035` y
  `mix-blend-mode: multiply`; no afecta la legibilidad y no debe aumentarse.

---

## Tipografía

Fuentes variables locales con `@fontsource-variable` (sin peticiones externas):

- **Display — Fraunces Variable** (`--font-display`): titulares, cifras editoriales,
  citas y nombres de tarjetas. Tiene carácter cálido y editorial; se usa con pesos
  400–600 y tracking negativo (`tracking-[-0.02em]` a `[-0.035em]`).
- **Texto — Instrument Sans Variable** (`--font-sans`): cuerpo, navegación, botones,
  formularios y etiquetas. Humanista, clara y compacta.

### Jerarquía

| Nivel | Clase / tamaño | Notas |
| --- | --- | --- |
| Héroe | `h1.display` + `text-[clamp(2.85rem,6vw,5.35rem)]` | Dos o tres líneas; una parte en cursiva denim (`<em>`). |
| Título de página | `PageHero` → `h1` `clamp(2.7rem,6.2vw,5.4rem)` | Con una palabra o frase en cursiva (`accent`). |
| Título de sección | `h2.display` `clamp(2.3rem,4.6vw,3.9rem)` | Acompañado de `eyebrow` y párrafo de entrada. |
| Título de tarjeta | `h3` Fraunces `1.4–1.9rem`, peso 500 | Tracking ligeramente negativo. |
| Etiqueta («eyebrow») | `.eyebrow` | Mayúsculas, `0.72rem`, tracking `0.22em`, línea horizontal corta delante. Color `gold-700` en claro, `gold-300` en oscuro. |
| Cuerpo | `text-base` / `text-lg` | `leading-relaxed`, color `ink-600` o `ink-700`. |
| Texto legal | `.prose-legal` | Párrafos y listas `1.02rem`, títulos `h2` Fraunces. |

Detalles:

- La clase `.display` fija `line-height: 0.98`, peso 500 y tracking `-0.035em`; dentro
  de ella, `em` se vuelve cursiva ligera (`font-light italic`) y se colorea con
  `text-denim-600` (claro) o `text-gold-300` (oscuro).
- Los acentos en cursiva son siempre parte del titular, no adornos sueltos: una frase
  por titular como máximo.
- No usar mayúsculas sostenidas en párrafos; solo en etiquetas cortas y botones.
- Los textos legales usan `text-wrap: pretty`; los títulos, `text-wrap: balance`.

---

## Espacio, retícula y formas

- **Contenedor `.shell`:** ancho máximo `82rem` (1312 px), centrado, con padding
  lateral de `1.25rem` (móvil), `2rem` (≥640 px) y `2.5rem` (≥1280 px).
- **Secciones `.section`:** padding vertical fluido
  `clamp(4.5rem, 8vw, 8rem)`; `.section-tight` para bloques secundarios.
  `CtaBand` ya incluye su propio espaciado: no envolverla en otro contenedor con
  padding.
- **Retícula editorial asimétrica:** 12 columnas en `lg` con repartos 7/5, 5/7, 8/4 o
  4/8. El héroe usa 7 columnas de texto y 5 de imagen; las páginas interiores usan
  `PageHero` (7/5) con el titular a la izquierda y la descripción a la derecha.
- **Ritmo vertical:** `mt-5`/`mt-6` entre titular y párrafo; `mt-10`/`mt-12` antes de
  tarjetas; separación entre secciones a cargo de `.section`.
- **Radios:** tarjetas `rounded-[1.75rem]` (28 px), tarjetas destacadas
  `rounded-[2.25rem]`/`[2.75rem]`, campos y botones en píldora (`rounded-full` en
  botones, `rounded-2xl` en campos), iconos en `rounded-xl`/`rounded-2xl`.
- **Sombras:** `--shadow-card` para tarjetas en reposo, `--shadow-soft` para bloques
  elevados y CtaBand, sombras de color para botones primario y dorado. No usar sombras
  duras ni negras.
- **Rejillas de tarjetas:** 1 columna en móvil, 2 en `md`/`sm` según densidad, 3–4 en
  `lg`/`xl`. Las tarjetas son `flex flex-col` con la acción anclada abajo
  (`mt-auto`), para que las filas queden alineadas.

### Patrones decorativos

Todos son SVG inline o CSS, sin imágenes externas:

- **`AndeanBand`** — franja de rombos y escalones andinos que corona secciones denim
  (CtaBand, confirmaciones, pie de página, tarjeta OG). Usa `currentColor` con dorado
  al 70–80 % de opacidad.
- **`MountainLines`** — líneas topográficas de montañas en el fondo de héroes, páginas
  interiores y bloques denim, siempre a baja opacidad (`text-denim-700/[0.07–0.09]` o
  `text-cream-50/[0.07–0.09]`) y `pointer-events-none`.
- **`SunMark`** — sol geométrico de líneas finas, con rotación lenta
  (`animate-sun`); en héroes va oculto en móvil si compite con el texto.
- **`.hero-lines`** — trama de puntos radial sutil en esquinas, enmascarada con
  `mask-image`; nunca detrás de párrafos largos sin máscara.
- **Grano de papel** global (ver Paleta).

---

## Componentes

Los componentes reutilizables viven en `src/components/`. Los más importantes:

### Cabecera (`Header.astro`)

- Barra de anuncio denim oscuro (`denim-950`) con el horario del sábado y la
  ubicación; en móvil se acorta el texto.
- Cabecera `sticky` con fondo marfil translúcido (`bg-cream-50/92` + `backdrop-blur`),
  borde inferior sutil.
- Logotipo oficial denim + identificador «El Dorado / Quito · Ecuador».
- Navegación de escritorio (`lg:block`) con enlace activo: texto `denim-900` y
  subrayado dorado de 2 px. El estado activo se marca con `aria-current="page"`.
- CTA «Planifica tu visita» (`btn-gold btn-sm`) visible desde `md`.
- Menú móvil desplegable bajo la cabecera (`#menu-movil`): lista numerada en Fraunces,
  botones «Planifica tu visita» y «Quiero donar», bloqueo de scroll
  (`html.menu-open`), cierre con `Escape`, clic fuera y al elegir un enlace; foco al
  primer enlace al abrir y retorno al botón al cerrar con `Escape`.

### Botones y enlaces

| Clase | Apariencia | Uso |
| --- | --- | --- |
| `.btn.btn-primary` | Denim `denim-600`, texto marfil | Acción principal de formularios y secciones. |
| `.btn.btn-gold` | Dorado `gold-400`, texto tinta | CTA de cabecera, CtaBand, confirmaciones. |
| `.btn.btn-outline` | Borde denim translúcido | Acción secundaria sobre claro. |
| `.btn.btn-light` | Marfil sobre denim | Acción dentro de bloques oscuros (p. ej. «Volver al inicio»). |
| `.btn.btn-ghost-light` | Borde marfil translúcido | Acción secundaria sobre denim. |
| `.btn-sm` | Altura mínima 40 px, padding menor | Cabeceras, tarjetas, bloques densos. |
| `.link-arrow` | Enlace denim con subrayado dorado de 2 px y flecha `arrow-up-right`/`arrow-right` | Enlaces «Ver más», tarjetas y bloques informativos. |

Los botones tienen altura mínima de 48 px (`min-h-12`), forma de píldora, icono con
micro-desplazamiento en hover (`icon-arrow` se mueve 3 px a la derecha; en
`.link-arrow`, 2 px en diagonal). Los botones deshabilitados usan `disabled` y
`aria-busy` mientras envían.

### Tarjetas

- **Tarjeta base `.card`:** blanca, borde `ink-900/8`, radio 28 px, `--shadow-card`.
- **`ServiceCard`:** horarios de culto con icono en círculo, día, nombre, rango horario
  y descripción; variante destacada para el culto de adoración.
- **`ProgramCard`:** tarjeta de programa con barra superior de color según el área
  (`accentStyles`: denim, dorado, arcilla, salvia), icono, etiqueta de categoría,
  nombre en Fraunces, resumen en cursiva, descripción, horario y público, y enlace
  «Quiero información» que lleva a `/contacto?motivo=programas&programa=…`.
- **Tarjetas CTA:** dentro de la rejilla de programas hay dos tarjetas sin
  `data-program` (no se ocultan con los filtros): «Te ayudamos a encontrar tu lugar»
  (denim) y «¿Quieres proponer una idea o ser voluntario?» (borde discontinuo).

En hover, las tarjetas se elevan 1,5 px (`hover:-translate-y-1.5`) y aumentan la
sombra; la transición es de 500 ms con `--ease-soft`. El efecto no es obligatorio para
entender el contenido.

### Formularios

Componentes: `ContactForm.astro` (Inicio y Contacto), `VisitForm.astro` (Visítanos) y
`DonationForm.astro` (Donar). Comparten:

- Tarjeta blanca (`rounded-[1.75rem]`, borde sutil, sombra de tarjeta), `p-6` a
  `md:p-10`.
- Campos `.field-input`, `.field-select`, `.field-textarea` con etiqueta visible
  `.field-label`, obligatorios marcados con asterisco visual + texto para lectores
  (`sr-only`), pista `.field-hint` cuando hace falta y error `.field-error`.
- Estado inválido: borde `clay-600`, fondo `clay-50/40`, anillo de foco arcilla y
  `aria-invalid="true"`; el error se enlaza con `aria-describedby`.
- Aviso general `role="alert"` al intentar enviar con errores («Hay N campos por
  revisar…») y foco al primer campo inválido.
- Botón de envío con estados: texto normal → spinner + «Enviando…» → vuelta al estado
  normal; el formulario se marca `aria-busy`.
- Panel de éxito oscuro (`denim-900`) con `AndeanBand`, icono en círculo dorado,
  saludo personalizado («Gracias, María.»), detalles del envío, nota de modo
  demostración (solo en local), botón para reiniciar y `tabindex="-1"` para recibir el
  foco.
- Honeypot `bot-field` oculto (`hidden` + `aria-hidden`).
- Enlace a la política de privacidad en la casilla de consentimiento.

Los campos nunca piden datos de tarjeta. El formulario de donación habla de
«compromiso» y «coordinar la entrega», no de «pagar».

### Preguntas frecuentes (`FaqList.astro`)

Acordeón nativo `<details>/<summary>` dentro de una tarjeta blanca con divisores
`ink-900/10`. El icono `chevron-down` gira 180° y el resumen se vuelve denim al abrir
(`group-open:`). Sin JavaScript. Las FAQ de Visítanos y Donar generan además JSON-LD
`FAQPage`.

### Bloques oscuros y `CtaBand`

`CtaBand` es el cierre estándar de las páginas interiores: contenedor denim
`denim-900` con radio grande, `AndeanBand` arriba, `MountainLines` abajo a la derecha,
símbolo oficial blanco a la derecha (visible desde `lg`) y contenido a la izquierda:
eyebrow dorado, titular con acento dorado, párrafo y dos botones (dorado + fantasma).
Siempre va precedida y seguida de su propio padding; no anidar en otra sección con
padding.

### Cabeceras de página (`PageHero`)

Franja `cream-100` con borde inferior, miga de pan («Inicio › Página»), eyebrow,
titular grande con acento en cursiva, descripción en columna derecha, `MountainLines`
arriba a la derecha y `SunMark` decorativo en `md+`. Se usa en todas las páginas
interiores; Inicio tiene su propio héroe editorial.

### Pie de página (`Footer.astro`)

Fondo `denim-950`, `AndeanBand` dorado arriba, `MountainLines` de marca de agua.
Cuatro columnas en `lg`: identidad (logotipo blanco, «El Dorado · Quito», texto y cita
Mateo 11:28), «Explora», «Tu sábado con nosotros» (Escuela Sabática y culto) y
«Hablemos» (ubicación, canales disponibles, botón «Déjanos un mensaje»).
Línea inferior con copyright y crédito completo de la fotografía (autor y licencia
enlazados) y aviso de logotipo y símbolo oficiales.

---

## Movimiento

- **Entrada del héroe:** `.animate-rise` (y `delay-1`…`delay-5`) con `rise`
  (desplazamiento vertical de 22 px y opacidad) y `--ease-soft`
  (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Aparición al hacer scroll:** `.reveal` usa `animation-timeline: view()` con
  mejora progresiva; solo se activa con `prefers-reduced-motion: no-preference`.
- **Sol decorativo:** `animate-sun` gira 360° en 60 s, lineal e infinito.
- **Hover:** elevación suave de tarjetas, desplazamiento de flechas en botones y
  enlaces, cambio de color de iconos en tarjetas CTA.
- **Reducción de movimiento:** con `prefers-reduced-motion: reduce` se desactivan
  animaciones y transiciones (0,01 ms), el scroll suave pasa a instantáneo y los
  formularios hacen `scrollIntoView` sin animación. El contenido nunca depende de una
  animación para ser visible.

---

## Accesibilidad

- Contraste AA en textos y controles: `ink-600`/`ink-700` sobre marfil; `cream-100`
  sobre denim; `gold-700`/`gold-800` sobre fondos claros; `gold-300`/`gold-200` sobre
  denim. Los botones dorados usan texto `ink-900`, no blanco.
- Foco visible global: contorno dorado de 3 px con `outline-offset: 3px`
  (`:focus-visible`).
- Enlace «Saltar al contenido» como primer elemento enfocable, que lleva a
  `main#contenido` (`tabindex="-1"`).
- Un solo `h1` por página; jerarquía de encabezados sin saltos.
- Áreas táctiles de al menos 44–48 px en botones, enlaces de navegación y controles
  de formulario; los enlaces dentro de párrafos legales son la excepción razonable.
- Iconos decorativos con `aria-hidden="true"` o `alt=""`; el símbolo oficial es
  decorativo salvo que se use como único contenido con significado.
- Formularios: etiquetas visibles asociadas, obligatoriedad anunciada, errores
  específicos con `aria-invalid` + `aria-describedby`, resumen `role="alert"`, región
  viva `role="status"` y foco gestionado al primer error y al panel de éxito.
- Menú móvil: `aria-expanded`, `aria-controls`, etiqueta que cambia entre «Abrir
  menú» y «Cerrar menú», cierre con `Escape`, bloqueo de scroll y foco devuelto al
  botón.
- El movimiento, el zoom (tipografía fluida con `clamp` y unidades `rem`) y el texto
  ampliado no rompen la maquetación; las pruebas E2E verifican que no haya
  desbordamiento horizontal a 390, 768 y 1440 px.
- Las pruebas `tests/e2e/a11y.spec.ts` ejecutan axe-core (WCAG 2.0/2.1 A y AA) en las
  páginas principales; no debe quedar ninguna violación crítica o seria.

---

## Voz y tono

- **Cercano y en segunda persona («tú»):** «Ven como estás», «Te esperamos», «Cuéntanos
  cómo podemos ayudarte». Se evita el «usted» distante y la jerga interna.
- **Esperanzador y concreto:** frases cortas, verbos de acción, beneficios claros.
  Nada de promesas grandilocuentes ni lenguaje de ventas.
- **Hospitalario y sin presión:** se repite que no hace falta experiencia previa, ropa
  especial ni dar dinero; nadie será señalado por ser visitante.
- **Transparente:** se explica con claridad que no se cobra en línea, que las ofrendas
  son voluntarias, que no se piden datos de tarjeta y para qué se usan los datos
  personales.
- **Fiel a la identidad adventista:** referencias bíblicas breves y correctas (Mateo
  11:28, 2 Corintios 9:7), mención del sábado como día de adoración y uso del nombre
  oficial. Sin inventar citas, cifras, testimonios, líderes ni actividades.
- **Español de Ecuador:** «sábado», «culto de adoración», «Escuela Sabática», «Sociedad
  de Jóvenes», «clubes» (Aventureros y Conquistadores), «ofrenda», «diezmo». Se usan
  comillas latinas «…» y signos de apertura ¿ ¡.

### Llamados a la acción preferidos

- Visitar: «Planifica tu visita», «Quiero visitarlos», «Te esperamos».
- Programas: «Explorar programas», «Quiero información», «Encuentra tu lugar».
- Contacto: «Escríbenos», «Déjanos un mensaje», «Enviar mensaje».
- Donar: «Quiero donar», «Conocer los fondos», «Registrar mi compromiso» (nunca
  «Pagar» ni «Comprar»).

---

## Tarjeta Open Graph

`src/pages/og-card.astro` reproduce el sistema en 1200×630 px: panel izquierdo marfil
con logotipo denim, eyebrow, titular «Hay un lugar para ti en El Dorado.», cursiva,
horario del sábado y píldora denim con la URL; panel derecho denim con `AndeanBand`,
`SunMark`, `MountainLines`, símbolo oficial blanco, «El Dorado», «Quito · Ecuador» y
«Programas · Visítanos · Donar». Se captura con `pnpm generate:og` (ver README).

---

## Qué evitar

- Colores, degradados o sombras aplicados al logotipo o al símbolo oficial.
- Fondos oscuros genéricos, tarjetas grises o estética de plantilla corporativa.
- Stock fotográfico religioso, imágenes de personas sin autorización o fotos de Quito
  sin crédito compatible.
- Exceso de animación, parallax o autoplay; el grano de papel más allá del 3,5 %.
- Formularios con campos innecesarios, sin consentimiento o que pidan datos de pago.
- Textos que prometan horarios, direcciones, líderes o cifras no confirmados por la
  iglesia local.
- Enlaces vacíos, botones que no llevan a ninguna parte o redes sociales de ejemplo.
