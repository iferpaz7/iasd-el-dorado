# IASD El Dorado — Sitio web

Sitio oficial de la **Iglesia Adventista del Séptimo Día El Dorado**, Quito, Ecuador.
Está diseñado para mostrar los programas y ministerios, invitar a la gente a asistir,
recibir contactos y facilitar las donaciones de forma transparente y segura.

- **Stack:** [Astro](https://astro.build) 7 (sitio estático), Tailwind CSS 4 vía `@tailwindcss/vite`, TypeScript 6.
- **Marca:** logotipo y símbolo oficiales de la IASD en español, sin modificar, con el azul denim oficial `#2F557F`.
- **Formularios:** [Netlify Forms](https://docs.netlify.com/forms/setup/) (sin backend propio).
- **Donaciones:** registro de compromiso y coordinación directa; **el sitio no procesa pagos ni pide datos de tarjeta**.
- **Sin rastreadores:** no hay cookies de publicidad, analítica de terceros ni peticiones a Google Fonts.

> Estado: listo para revisar y desplegar. La ubicación, el teléfono, el correo y
> Facebook ya están cargados a partir del enlace de Google Maps y de la página de
> Facebook de la iglesia. Lo que falta por confirmar (cuentas bancarias, horarios
> definitivos, etc.) se documenta en
> [Datos confirmados y por confirmar](#datos-confirmados-y-por-confirmar). La interfaz
> omite con elegancia lo que aún no existe y nunca muestra datos inventados.

---

## Inicio rápido

Requisitos: **Node.js 22+** y **pnpm**. Para las pruebas y la tarjeta Open Graph se
usa **Google Chrome** instalado en el sistema (Playwright se lanza con
`channel: 'chrome'`, sin descargar navegadores).

```bash
pnpm install
pnpm dev            # servidor de desarrollo en http://localhost:4321
pnpm build          # compila el sitio estático en dist/
pnpm preview        # sirve dist/ localmente
```

| Script | Qué hace |
| --- | --- |
| `pnpm dev` | Desarrollo con recarga en caliente. |
| `pnpm build` | Genera el sitio estático en `dist/`. |
| `pnpm preview` | Sirve `dist/` para revisarlo antes de publicar. |
| `pnpm check` | Revisa tipos y errores en archivos `.astro` (`astro check`). |
| `pnpm generate:icons` | Regenera `src/lib/icons.ts` (iconos Lucide usados) y los PNG oficiales del símbolo (`favicon-32.png`, `apple-touch-icon.png`, `icon-512.png`). |
| `pnpm generate:og` | Captura `public/og-image.png` (1200×630) desde la página interna `/og-card`. Requiere `pnpm build` previo. |
| `pnpm test` / `pnpm test:e2e` | Pruebas E2E (Playwright + axe-core). Compila, levanta `preview` y prueba en escritorio y móvil. |

## Estructura del proyecto

```
├─ public/
│  ├─ brand/                  # SVG oficiales de la IASD (no modificar)
│  ├─ favicon.svg             # símbolo oficial denim
│  ├─ favicon-32.png, apple-touch-icon.png, icon-512.png
│  ├─ og-image.png            # tarjeta social 1200×630 (regenerable)
│  └─ robots.txt
├─ scripts/
│  ├─ generate-icons.mjs      # iconos Lucide + PNG del símbolo
│  └─ generate-og.mjs         # captura de /og-card con Chrome
├─ src/
│  ├─ assets/photos/          # foto de Quito (astro:assets la optimiza)
│  ├─ components/             # Header, Footer, tarjetas, FAQ, formularios, etc.
│  ├─ data/site.ts            # ⚙️ datos y textos editables de la iglesia
│  ├─ data/programs.ts        # ⚙️ los 10 programas y sus categorías
│  ├─ layouts/BaseLayout.astro
│  ├─ lib/icons.ts            # generado: no editar a mano
│  ├─ pages/                  # rutas del sitio
│  ├─ scripts/                # JS progresivo: nav, filtros, formularios
│  └─ styles/globals.css      # tokens de diseño, componentes y utilidades
├─ tests/e2e/                 # site.spec.ts, forms.spec.ts, a11y.spec.ts
├─ astro.config.mjs           # site, sitemap y Tailwind
├─ netlify.toml               # build, cabeceras de seguridad y caché
├─ DESIGN.md                  # sistema de diseño y guía de marca
└─ docs/superpowers/          # spec y plan de trabajo
```

Rutas publicadas: `/`, `/programas`, `/visitanos`, `/donar`, `/contacto`,
`/privacidad`, `/gracias` (respaldo sin JavaScript, `noindex`) y `404`.
`/og-card` es una página interna (`noindex`) usada solo para generar la imagen social.

---

## Cómo editar el contenido

Casi todo se edita en **`src/data/site.ts`** y **`src/data/programs.ts`**; no hace falta
tocar componentes ni estilos.

### `src/data/site.ts`

| Campo | Uso |
| --- | --- |
| `name`, `legalName`, `shortName` | Nombre corto y razón usada en textos legales y JSON-LD. |
| `url` | URL canónica usada en metadatos, JSON-LD y Open Graph. |
| `announcement` | Barra superior de anuncio (Escuela Sabática y culto). |
| `nav` | Enlaces del menú principal, móvil y pie. |
| `services` | Horarios base que aparecen en Inicio, Visítanos y pie de página. |
| `weeklyRhythm` | Ritmo semanal que se muestra en Inicio y Programas. |
| `location` | Sector, ciudad, provincia, país, dirección exacta, referencia y URLs de mapas. |
| `contact` | Correo, teléfono, WhatsApp y redes sociales (si están vacíos, no se muestran). |
| `donations.funds` | Fondos o destinos de donación que se muestran en `/donar`. |
| `donations.faqs` | Preguntas frecuentes de donaciones (también generan JSON-LD `FAQPage`). |
| `visitFaqs` | Preguntas frecuentes de la visita (también generan JSON-LD `FAQPage`). |
| `photoCredits` | Autor, origen, licencia y URLs del crédito de la fotografía. |
| `contactReasons` / `donationFundOptions` | Opciones de los menús desplegables de los formularios. |

### `src/data/programs.ts`

Cada programa tiene `slug`, `name`, `category` (`adoracion`, `comunidad`, `familias`
o `servicio`), `icon`, `tagline`, `description`, `schedule`, `audience`, `featured` y
`accent`. Los programas con `featured: true` se listan en `featuredPrograms`, que
alimenta la sección destacada de Inicio. Los filtros y contadores de `/programas` se
calculan solos a partir de `category`.

### Textos fijos

Los textos editoriales de cada página están en `src/pages/*.astro`. El sistema de
diseño (colores, tipografía, componentes) está en `src/styles/globals.css` y se
explica en [`DESIGN.md`](./DESIGN.md).

### Fotografías

- La única fotografía del sitio es `src/assets/photos/quito-panorama.jpg`
  (panorámica de Quito desde El Panecillo). Se importa con `astro:assets`, que genera
  versiones AVIF/WebP y varios anchos en el build.
- Si se cambia la foto, actualiza `photoCredits` en `site.ts` y el crédito visible del
  pie de página, y verifica que la licencia permita el uso (la actual es CC BY-SA 4.0
  y exige atribución).
- Para fotos propias de la congregación o de líderes, pide autorización de uso de
  imagen antes de publicarlas.

### Iconos

Los iconos son SVG de [Lucide](https://lucide.dev) (licencia ISC) incorporados en el
HTML. Si necesitas un icono nuevo, agrégalo a la lista de `scripts/generate-icons.mjs`
y ejecuta `pnpm generate:icons`. **No edites `src/lib/icons.ts` a mano.**

### Marca oficial

Los archivos de `public/brand/` se descargaron del CDN oficial de la IASD
(`cdn.adventist.org`) y **no deben modificarse** (ni color, ni proporciones, ni
añadidos). El símbolo se usa siempre en un solo color sólido oficial: denim o blanco.
Si necesitas una variante, descarga el archivo oficial correspondiente.

---

## Datos confirmados y por confirmar

### Confirmados

Cargados a partir del enlace de Google Maps que compartió la iglesia, del punto
correspondiente en OpenStreetMap y de la información pública de la página de Facebook
**Iglesia Adventista El Dorado UIO** (revisado el 24 de diciembre de 2026). Conviene
que la iglesia los revise y confirme que siguen vigentes.

| Dato | Valor actual | Dónde editarlo |
| --- | --- | --- |
| Dirección | Fray Vicente Solano y Equinoccio, esquina · Sector El Dorado, Quito | `site.location.exactAddress` en `src/data/site.ts` |
| Coordenadas | −0.2179858, −78.4923501 | `site.location.lat` y `site.location.lng` |
| Google Maps | `https://maps.app.goo.gl/LWp4U453mAKTDRbC9` | `site.location.mapsUrl` |
| Waze y OpenStreetMap | Abren directamente en las coordenadas de la iglesia | `site.location.wazeUrl` y `site.location.osmUrl` |
| Teléfono | +593 98 492 6693 | `site.contact.phone` |
| WhatsApp | +593 98 492 6693 (el mismo móvil publicado en Facebook) | `site.contact.whatsapp` (solo dígitos: `593984926693`) |
| Correo electrónico | iglesiaeldoradouio@gmail.com | `site.contact.email` |
| Facebook | `https://www.facebook.com/profile.php?id=100090153173992` | `site.contact.facebook` |
| Dominio | `iasdeldorado.com` (principal); `iasdeldorado.org` se reserva para redirigir con 301 (pendiente de registrar) | `site.url` en `src/data/site.ts` y `site` en `astro.config.mjs` |

- El **punto de referencia** (`site.location.reference`) sigue vacío porque no se
  inventó ninguno. Si la iglesia quiere añadir una referencia útil (un edificio o
  paradero cercano), complétalo y aparecerá en `/visitanos`.
- El enlace de Google Maps se abre con `https://maps.app.goo.gl/…` tal como lo
  compartió la iglesia; Waze y OpenStreetMap usan las coordenadas para llevar a la
  puerta.
- El teléfono, el correo y la dirección se tomaron de la información pública de la
  página de Facebook. Confirma que el número tiene WhatsApp activo y que los datos
  siguen vigentes.
- Para editar cualquiera de estos datos, hazlo en `src/data/site.ts`; el pie de
  página, `/contacto`, `/visitanos`, el bloque de contacto de Inicio y el JSON-LD se
  actualizan solos.

### Por confirmar

Antes de anunciar el sitio públicamente, la iglesia local debe confirmar los
siguientes datos. Todos son opcionales para compilar, pero conviene completarlos
cuanto antes.

| # | Dato | Dónde editarlo | Qué pasa si está vacío (comportamiento actual) |
| --- | --- | --- | --- |
| 1 | **Cuentas bancarias oficiales** | `site.donations.bankAccounts` (lista de `{ fund, bank, accountType, accountNumber, holder }`) | No se publican cuentas. `/donar` explica que el equipo de tesorería coordina la entrega al recibir el compromiso. |
| 2 | **Enlace de donación en línea** (p. ej. Adventist Giving) | `site.donations.onlineUrl` | No se muestra botón externo; se usa el formulario de compromiso. |
| 3 | **Horarios definitivos** | `site.services` y `site.weeklyRhythm` en `site.ts`; `schedule` de cada programa en `programs.ts`; `site.announcement` | Se muestran los horarios base acordados para la propuesta (ver abajo). Están marcados en la interfaz como sujetos a confirmación. |
| 4 | **Fecha de la política de privacidad** | `updatedAt` en `src/pages/privacidad.astro` | Dice «diciembre de 2026». |
| 5 | **Nombre de la iglesia / razón legal** | `site.legalName`, `site.name` | «Iglesia Adventista del Séptimo Día El Dorado» / «IASD El Dorado». |
| 6 | **Otras redes sociales** (opcional) | `site.contact.instagram` y `site.contact.youtube` | No se muestran enlaces a redes que no existan. Facebook ya está activo. |

### Horarios base actuales (a confirmar por la iglesia)

| Día | Hora | Actividad |
| --- | --- | --- |
| Sábado | 09:00 – 10:15 | Escuela Sabática |
| Sábado | 10:30 – 12:00 | Culto de adoración |
| Sábado | 15:00 | Club de Aventureros y Club de Conquistadores |
| Sábado | 17:00 | Sociedad de Jóvenes |
| Sábado (mensual) | 16:00 | Ministerio de la Mujer / Ministerio del Hombre |
| Miércoles | 19:30 – 20:45 | Grupos pequeños y oración |
| Viernes | 19:00 | Ensayos del Ministerio de Música |
| Según calendario | — | Acción social y ADRA |

---

## Formularios y Netlify Forms

El sitio tiene **tres formularios** declarados con `data-netlify="true"`, un campo
oculto `form-name` y un honeypot `bot-field`:

| `form-name` | Dónde aparece | Campos principales |
| --- | --- | --- |
| `contacto` | Inicio (`#contacto`) y `/contacto` | nombre, email, teléfono/WhatsApp (opcional), motivo, mensaje, consentimiento, `programa` (oculto para precargar desde programas). |
| `plan-visita` | `/visitanos#planifica` | nombre, email, teléfono (opcional), fecha preferida (opcional, mínimo hoy), acompañantes, primera visita, necesidades (casillas), notas, consentimiento. |
| `compromiso-donacion` | `/donar#compromiso` | nombre, email, teléfono (opcional), fondo, frecuencia, monto aproximado (opcional), método preferido, nota, consentimiento. |

**Importante:** ningún formulario pide ni almacena datos de tarjeta, contraseñas ni
claves bancarias, y no existe pasarela de pago.

### Cómo funciona

- **En producción (Netlify):** el JavaScript intercepta el envío, valida y hace un
  `POST` urlencoded a `/` con los campos del formulario. Netlify Forms lo registra y
  envía las notificaciones configuradas. La página nunca se recarga.
- **Sin JavaScript:** el formulario tiene `action="/gracias"` y `method="POST"` como
  respaldo; el envío nativo llega a Netlify y muestra la página `/gracias`.
- **En local (`localhost`, `127.0.0.1` o `file:`):** **modo demostración**. Valida y
  simula el envío (≈0,65 s), muestra la confirmación con una nota de que no se envió a
  Netlify y guarda una copia local en `localStorage` bajo la clave
  `iasd-eldorado-demo-submissions` (máximo 25 envíos). No se manda nada por la red.
  Esto permite probar los formularios con `pnpm dev` o `pnpm preview` sin configurar
  Netlify.
- **Antispam:** campo trampa `bot-field` oculto; si un bot lo rellena, se muestra una
  confirmación silenciosa y no se envía ni guarda nada. En Netlify Forms el honeypot
  también se verifica del lado del servidor.
- **Prellenado por URL:**
  - `/contacto?motivo=biblia&programa=Club%20de%20Aventureros` selecciona el motivo,
    guarda el programa en un campo oculto y escribe un mensaje inicial.
  - `/donar?tipo=mision` selecciona el fondo en el formulario de compromiso.
  - Valores de `motivo`: `visitar`, `biblia`, `oracion`, `programas`, `donar`, `otro`.
  - Valores de `tipo`: `diezmo`, `ofrenda-local`, `mision`, `donde-mas-se-necesite`.
- **Validación accesible:** errores en español por campo con `aria-invalid` y
  `aria-describedby`, resumen con `role="alert"`, foco al primer campo inválido,
  región viva `role="status"` y foco al panel de confirmación.

### Activación de Netlify Forms (al desplegar)

1. Despliega el sitio en Netlify (ver más abajo). Netlify detecta los formularios en
   el HTML generado durante el build (los tres están presentes en el HTML estático).
2. En el panel de Netlify: **Forms → Form notifications** o **Forms → Settings** según
   la versión del panel, agrega al menos un correo de destino para cada formulario
   (`contacto`, `plan-visita`, `compromiso-donacion`). Si no se configura una
   notificación, los envíos quedan en el panel de Netlify pero nadie recibe aviso.
3. Recomendado: activa el filtro de spam de Netlify Forms y revisa los envíos
   periódicamente. El honeypot `bot-field` ya está incluido.
4. Prueba los formularios **en el sitio publicado** para confirmar que llegan los
   correos y que el panel muestra los envíos. En local siempre estarás en modo
   demostración.
5. Netlify Forms tiene límites según el plan contratado; revisa el uso en el panel.

### Notas para mantener los formularios

- El atributo `name` de cada `<form>` y el valor de `form-name` deben coincidir con
  el nombre del formulario en Netlify.
- Si cambias o agregas campos, actualiza también las notificaciones y la política de
  privacidad si corresponde.
- La lógica está en `src/scripts/forms.ts`; los estilos de los campos, en
  `src/styles/globals.css` (`.field-*`).

---

## Donaciones

El sitio **no cobra en línea**. El flujo es:

1. La persona elige un fondo (Diezmo, Ofrenda local, Misión y ayuda social, o «Donde
   más se necesite») y completa el formulario de **compromiso de donación**.
2. El envío registra su intención (no es un pago) y el equipo de tesorería lo contacta
   por correo o WhatsApp.
3. Juntos acuerdan el medio y el momento de la entrega (transferencia, efectivo
   durante el culto u otro). Se puede solicitar comprobante.

Si la iglesia decide publicar cuentas oficiales, complétalas en
`site.donations.bankAccounts`; el componente `BankDetails.astro` las muestra
automáticamente en `/donar` y en la confirmación del formulario. Si existe un enlace
oficial de donación en línea, agrégalo en `site.donations.onlineUrl`.

---

## Imagen Open Graph (`og-image.png`)

`public/og-image.png` (1200×630) se genera capturando la página interna `/og-card` con
Chrome:

```bash
pnpm build && pnpm generate:og
```

- El archivo se guarda en `public/og-image.png` y se copia a `dist/` para el build
  actual. **Conviene conservarlo en `public/`**, porque el build de Netlify no ejecuta
  Chrome y `pnpm build` no regenera la imagen.
- Vuelve a ejecutarlo si cambias textos, colores o marca de la tarjeta en
  `src/pages/og-card.astro` o en los tokens de `src/styles/globals.css`.
- `og-image.png` también se usa en el JSON-LD de la iglesia y en los metadatos
  `og:image` / `twitter:image`.

---

## Despliegue en Netlify

### Opción A — Git (recomendada)

1. Sube el proyecto a un repositorio (GitHub, GitLab o Bitbucket).
2. En Netlify: **Add new site → Import an existing project** y elige el repositorio.
3. Netlify lee `netlify.toml` y usa:
   - **Build command:** `pnpm build`
   - **Publish directory:** `dist`
   - **Node:** 22
4. Despliega. Netlify detecta los tres formularios automáticamente.
5. Configura las notificaciones de los formularios (ver arriba).

### Opción B — Despliegue manual

Ejecuta `pnpm build` y arrastra la carpeta `dist/` a Netlify Drop, o usa la CLI
(`pnpm dlx netlify-cli deploy --prod --dir=dist`). Ten en cuenta que los formularios
necesitan que el sitio se sirva desde Netlify y que se configuren las notificaciones
en el panel.

### Dominio propio

El dominio elegido es `iasdeldorado.com` (con `iasdeldorado.org` redirigiendo):

1. Regístralo y agrégalo en **Domain management** de Netlify (si el sitio sigue en Netlify).
2. Confirma que `site.url` en `src/data/site.ts` y `site` en `astro.config.mjs` apunten al dominio principal.
3. Vuelve a desplegar para regenerar canonical, Open Graph, JSON-LD y sitemap.

### `netlify.toml`

Ya incluye cabeceras de seguridad (`X-Content-Type-Options`, `X-Frame-Options`,
`Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`), caché
inmutable para `/_astro/*`, caché de una semana para `/brand/*` y `X-Robots-Tag:
noindex, nofollow` para `/gracias` y `/og-card`.

---

## Pruebas y calidad

```bash
pnpm check        # tipos y diagnóstico de Astro
pnpm build        # compilación de producción
pnpm test:e2e     # Playwright: escritorio 1440×900 y móvil 390×844
```

- Requiere **Google Chrome** instalado (Playwright usa `channel: 'chrome'`; no es
  necesario ejecutar `playwright install`).
- `webServer` de Playwright ejecuta `pnpm build && pnpm preview` en
  `http://127.0.0.1:4321`. Si ya tienes un servidor en ese puerto, Playwright lo
  reutiliza: para evitar probar un build viejo, detén cualquier `pnpm preview` abierto
  antes de correr las pruebas.
- Cobertura de las pruebas:
  - **`site.spec.ts`:** rutas 200, títulos, un solo `h1`, 404 con estado correcto,
    ausencia de desbordamiento horizontal, logos y símbolo oficiales, crédito de foto
    y enlace de licencia, canonical/OG, sitemap, menú móvil accesible, filtros de
    programas, FAQ con teclado, prellenado por URL, ausencia de campos de tarjeta y de
    scripts externos.
  - **`forms.spec.ts`:** validación y confirmación de los tres formularios en modo
    demostración, errores específicos, límites de fecha, monto, honeypot y
    prellenado por URL.
  - **`a11y.spec.ts`:** auditoría con axe-core (WCAG 2.0/2.1 A y AA) en Inicio,
    Programas, Visítanos, Donar, Contacto y Privacidad, sin violaciones críticas ni
    serias, y enlace de salto al contenido.

## Accesibilidad, rendimiento y privacidad

- **Accesibilidad:** HTML semántico y jerarquía de encabezados, enlace «Saltar al
  contenido», foco visible en dorado, menú móvil con `aria-expanded` y cierre con
  `Escape`, acordeones nativos `<details>`, filtros con `aria-pressed` y conteo
  `aria-live`, formularios con errores asociados, contraste AA y respeto a
  `prefers-reduced-motion`.
- **Rendimiento:** sitio estático sin framework de cliente; fuentes variables locales
  con `@fontsource-variable`; imágenes optimizadas en build con `astro:assets`
  (AVIF/WebP, `srcset`, tamaños explícitos); CSS crítico generado por Tailwind y
  JavaScript mínimo por página (menú, filtros y formularios).
- **Privacidad:** sin analítica ni rastreadores de terceros; ver `/privacidad`. Los
  datos de los formularios se usan solo para responder, coordinar visitas o aportes y
  orar por las peticiones recibidas. No se piden datos de tarjeta.

## Créditos y licencias

- **Logotipo y símbolo oficiales de la IASD:** © Iglesia Adventista del Séptimo Día,
  obtenidos del CDN oficial (`cdn.adventist.org`) y usados sin modificar.
- **Fotografía de Quito:** *Vista de Quito desde El Panecillo, Ecuador, 2015-07-22,
  DD 60* por **Diego Delso**, licencia
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), vía
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vista_de_Quito_desde_El_Panecillo,_Ecuador,_2015-07-22,_DD_60.JPG).
  El crédito y el enlace a la licencia son visibles en el pie de página del sitio.
- **Tipografías:** Fraunces e Instrument Sans, vía
  `@fontsource-variable` (licencia SIL Open Font License 1.1).
- **Iconos:** [Lucide](https://lucide.dev), licencia ISC.
- **Citas bíblicas:** se usan citas breves de uso tradicional (Mateo 11:28 y
  2 Corintios 9:7). Si la iglesia adopta una versión bíblica concreta con derechos de
  autor, verifica sus condiciones de uso y cita la versión.

## Notas de mantenimiento

- El año del pie de página se calcula automáticamente al compilar.
- `public/robots.txt` permite el sitio público, excluye `/gracias` y `/og-card` y
  enlaza el sitemap; el sitemap se genera en el build y también excluye esas dos rutas.
- Si agregas una página pública nueva, enlázala en `site.nav` o en el pie y
  considérala en `tests/e2e/site.spec.ts` y `tests/e2e/a11y.spec.ts`.
- No publiques nombres de líderes, testimonios, cifras de recaudación ni fotos de
  personas sin autorización expresa de la iglesia.
