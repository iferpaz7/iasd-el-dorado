# Plan de implementación — Sitio web IASD El Dorado

**Fecha:** 2026-12-24
**Spec:** `docs/superpowers/specs/2026-12-24-iasd-el-dorado-web-design.md`
**Directorio:** `C:\Users\iferp\src\orgs\iasd-el-dorado`

## Resultado esperado

Un sitio estático en Astro 7 + Tailwind CSS v4, en español, con identidad oficial IASD y cinco recorridos principales: descubrir la iglesia, explorar programas, planificar una visita, dejar un contacto y registrar un compromiso de donación. Desplegable en Netlify con formularios nativos.

## Decisiones de implementación

| Tema | Decisión |
| --- | --- |
| Framework | Astro 7 (salida estática) + Tailwind CSS v4 vía `@tailwindcss/vite`. |
| Tipografía | `@fontsource-variable/fraunces` (display, con itálica) e `@fontsource-variable/instrument-sans` (texto), empaquetadas localmente. |
| Marca | SVG oficiales desde `cdn.adventist.org`: logotipo es-ES denim/blanco y símbolo denim/blanco. Copias locales en `public/brand/`. El símbolo solo se usa en color sólido oficial (denim o blanco). |
| Paleta | Denim oficial `#2F557F` como primario; tinta azul-noche, papel marfil, dorado cálido y arcilla como acento editorial. |
| Fotografías | `panecillo.jpg` y `quito-panorama.jpg` de Diego Delso (CC BY-SA 4.0, Wikimedia Commons), optimizadas con `astro:assets` y acreditadas en el pie. |
| Datos | `src/data/site.ts` (contacto, horarios, ubicación, donaciones) y `src/data/programs.ts` (10 programas). Todo dato no confirmado queda vacío y la UI lo omite. |
| Formularios | Netlify Forms (`contacto`, `plan-visita`, `compromiso-donacion`) con honeypot, validación accesible en cliente y modo demostración en localhost. |
| Analítica | Sin cookies ni rastreadores de terceros en v1. |
| Pruebas | Playwright (Chrome del sistema) + axe-core. |

## Estructura de archivos

```text
orgs/iasd-el-dorado/
├── public/
│   ├── brand/ (4 SVG oficiales)
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png
│   ├── og-image.png
│   └── robots.txt
├── scripts/generate-icons.mjs, generate-og.mjs
├── src/
│   ├── assets/photos/ (2 JPG)
│   ├── components/
│   │   ├── Icon.astro, Logo.astro, AndeanBand.astro, MountainLines.astro, SunMark.astro
│   │   ├── BaseLayout.astro, Header.astro, Footer.astro, PageHero.astro, CtaBand.astro
│   │   ├── ScheduleCard.astro, ProgramCard.astro, FaqList.astro
│   │   ├── ContactForm.astro, VisitForm.astro, DonationForm.astro
│   ├── data/site.ts, programs.ts
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro, programas.astro, visitanos.astro, donar.astro, contacto.astro, privacidad.astro, gracias.astro, 404.astro, og-card.astro
│   ├── scripts/forms.ts, programs-filter.ts, nav.ts
│   └── styles/globals.css
├── tests/e2e/ (site.spec.ts, forms.spec.ts, a11y.spec.ts)
├── astro.config.mjs, netlify.toml, playwright.config.ts, tsconfig.json
├── DESIGN.md, README.md, package.json
```

## Tareas

### 1. Base del proyecto
- Crear `package.json` con Astro 7.5.3, Tailwind 4.3.5, fuentes, sitemap, Playwright, axe-core, sharp y `@astrojs/check`.
- Instalar con `pnpm install`.
- Configurar `astro.config.mjs`, `tsconfig.json`, `netlify.toml`, `.gitignore`.

### 2. Activos de marca y fotografía
- Copiar los SVG oficiales a `public/brand/` y el símbolo denim como `favicon.svg`.
- Copiar las dos fotos a `src/assets/photos/`.
- Generar iconos PNG y la imagen Open Graph con scripts reproducibles.

### 3. Sistema de diseño
- `globals.css`: tokens `@theme` (denim, cream, gold, clay, sage, ink), fuentes, grano de papel, tipografía editorial, botones, enlaces, foco visible, utilidades de sección y movimiento reducido.
- Componentes decorativos propios (banda andina, líneas de montaña, sol) sin alterar la marca oficial.

### 4. Datos y contenido
- `site.ts`: servicios, ritmo semanal, ubicación, canales (vacíos si no están confirmados), fondos de donación, banco vacío, navegación, créditos.
- `programs.ts`: 10 programas con categoría, horario, público, descripción, icono y si se destaca en inicio.

### 5. Layout y componentes compartidos
- Header con barra de anuncio, logo oficial + identificador local, navegación activa, CTA y menú móvil accesible.
- Footer denim con logo blanco, navegación, horarios, créditos de fotos y privacidad.
- PageHero, CTA band, FAQ nativo, tarjetas de programa y horario.

### 6. Páginas
- **Inicio:** hero editorial con columna dorada del símbolo, foto en arco, accesos rápidos, horarios, programas destacados, primera visita, identidad/misión, versículo, donación y contacto.
- **Programas:** hero, filtros por categoría con `aria-pressed`, 10 tarjetas, ritmo semanal y CTA.
- **Visítanos:** horarios, qué esperar, cómo llegar, FAQ y formulario `plan-visita`.
- **Donar:** fondos, pasos, transparencia, FAQ y formulario `compromiso-donacion` con datos bancarios solo si están configurados.
- **Contacto:** formulario `contacto`, canales configurados y ubicación.
- **Privacidad, Gracias, 404** y tarjeta OG interna.

### 7. Interacción y formularios
- `nav.ts`: menú móvil con `aria-expanded`, Escape, bloqueo de scroll y cierre al cambiar a escritorio.
- `programs-filter.ts`: filtrado accesible con conteo y región `aria-live`.
- `forms.ts`: validación en español, errores por campo, foco al primer error, honeypot, estados de carga/éxito/error, prellenado por query params, modo demo en localhost y POST real a Netlify en producción.

### 8. SEO, documentación y despliegue
- Metadatos por página, canonical, Open Graph, JSON-LD `Church`, sitemap y `robots.txt`.
- `README.md` con instalación, despliegue en Netlify, configuración de notificaciones de formularios y lista exacta de datos pendientes.
- `DESIGN.md` con fundamentos, tokens, componentes y decisiones de accesibilidad.

### 9. Verificación
- `pnpm check` y `pnpm build`.
- `pnpm test:e2e` (Playwright + axe) sobre `pnpm preview`.
- Revisión visual con capturas en escritorio (1440), tablet (768) y móvil (390); ajustar espaciados, desbordes y contraste.
- Comprobar que no haya datos inventados (teléfono, correo, banco) y que los formularios no recolecten datos de tarjeta.

## Criterios de aceptación

1. Todas las rutas compilan y responden 200 (salvo 404 intencional).
2. Los formularios validan, muestran errores accesibles y confirman en modo demo; en producción incluyen los campos ocultos que Netlify Forms requiere.
3. Navegación móvil, filtros y FAQ funcionan con teclado.
4. axe-core no reporta violaciones críticas o serias en Inicio, Programas, Visítanos, Donar y Contacto (escritorio y móvil).
5. El diseño se ve completo y sin desbordes horizontales en 1440, 768 y 390 px.
6. README permite a la iglesia actualizar datos sin tocar componentes.
