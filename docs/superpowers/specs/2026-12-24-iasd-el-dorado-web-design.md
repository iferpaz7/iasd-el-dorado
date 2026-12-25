# IASD El Dorado — Sitio web oficial local

## Intención

Crear la presencia digital de la **Iglesia Adventista del Séptimo Día (IASD) El Dorado, Quito, Ecuador**: un sitio cálido, claro y confiable que ayude a alguien que no conoce la iglesia a dar su primer paso, y que facilite a la congregación invitar, acompañar y servir.

## Objetivos

1. **Mostrar los programas y ministerios** de la iglesia de forma atractiva y fácil de explorar.
2. **Invitar a la gente a asistir**, eliminando barreras con horarios claros, respuesta a preguntas frecuentes y un plan de visita sencillo.
3. **Captar contactos** mediante formularios con validación, consentimiento y confirmación clara (contacto, plan de visita y compromiso de donación).
4. **Facilitar las donaciones** de forma transparente y segura: registro de compromiso en línea, coordinación de transferencia y entrega en persona.
5. **Representar fielmente la marca oficial IASD**: logo y símbolo oficiales en español, azul denim `#2F557F` y símbolo en la “columna del sábado”.

## Público

- Vecinos de El Dorado y sectores cercanos de Quito que buscan una iglesia.
- Familias, niños, adolescentes y jóvenes.
- Personas que desean estudiar la Biblia, pedir oración o recibir apoyo.
- Miembros, visitantes y personas con deseo de donar o servir.

## No objetivos (v1)

- No es una tienda ni una plataforma de cobro automático con tarjeta.
- No es un sistema de gestión de miembros ni un calendario de eventos con base de datos.
- No se inventan testimonios, cifras de recaudación ni datos personales de líderes.
- No se publican datos bancarios ni teléfonos que no hayan sido confirmados por la iglesia.

## Dirección visual

**Editorial cálido con raíces andinas.** Papel crema con textura sutil, azul denim oficial, acentos dorados que evocan la “columna del sábado”, fotografías reales de Quito con licencia libre, tipografía display serif expresiva (Fraunces) y sans humanista (Instrument Sans). Composición asimétrica, mucho aire, detalles editoriales y microinteracciones sobrias.

- El logo oficial nunca se modifica; se acompaña de un identificador textual “El Dorado · Quito”.
- El símbolo oficial se usa en un solo color sólido (denim, blanco o dorado) y ocupa la columna dorada del héroe.
- Fotografías de Quito: Diego Delso (CC BY-SA 4.0, vía Wikimedia Commons), con crédito visible y enlace a la licencia.

## Arquitectura de información

| Ruta | Propósito |
| --- | --- |
| `/` | Héroe, horarios, quiénes somos, programas destacados, primera visita, versículo, donación y formulario de contacto. |
| `/programas` | Los 10 ministerios/programas con filtros por área, horario semanal y CTA a contacto. |
| `/visitanos` | Horarios, qué esperar, mapa/ubicación, FAQ y formulario “Planifica tu visita”. |
| `/donar` | Fondos, formas de dar, transparencia, FAQ y formulario “Compromiso de donación”. |
| `/contacto` | Formulario general de contacto y canales disponibles. |
| `/privacidad` | Política de privacidad y tratamiento de datos. |
| `/gracias` | Confirmación de respaldo si los formularios se envían sin JavaScript. |
| `404` | Página de error amable con accesos útiles. |

## Funcionalidades clave

- **Formularios**: validación accesible en cliente, honeypot antispam, estados de carga/éxito/error, prellenado por parámetros de URL y envío a Netlify Forms en producción. En localhost funciona en modo demostración (simula el envío y guarda en `localStorage`).
- **Filtros de programas**: botones accesibles con `aria-pressed`, conteo dinámico y anuncio para lectores de pantalla.
- **Menú móvil** accesible con `aria-expanded`, cierre con Escape y bloqueo de scroll.
- **Acordeón FAQ** nativo con `<details>/<summary>` estilizado.
- **Datos centralizados** en `src/data/site.ts` y `src/data/programs.ts` para editar horarios, textos, canales y datos de donación sin tocar el diseño.
- **SEO**: metadatos por página, Open Graph, JSON-LD de iglesia, sitemap y `robots.txt`.
- **Accesibilidad**: foco visible, contraste AA, enlaces de salto, HTML semántico, movimiento reducido.

## Datos que la iglesia debe confirmar

Todo lo que sigue está centralizado y documentado en `README.md`; la interfaz se adapta con elegancia cuando un dato aún no existe (no muestra datos falsos):

- Dirección exacta y punto de referencia (v1 usa “Sector El Dorado, Quito”).
- Teléfono/WhatsApp, correo y redes sociales oficiales.
- Horarios definitivos de cada programa.
- Datos bancarios oficiales y/o enlace de donación en línea.
- Nombres de líderes o pastores, fotos propias de la congregación y eventos especiales.

## Enfoque técnico

- **Astro 7** (sitio estático, renderizado en build) + **Tailwind CSS v4** con tokens en `@theme`.
- Fuentes locales con `@fontsource-variable` (sin peticiones a Google Fonts).
- JavaScript mínimo y progresivo para menú, filtros y formularios.
- Imágenes locales optimizadas con `astro:assets`.
- Despliegue previsto en **Netlify** (`netlify.toml`), con Netlify Forms para recepción de contactos.
- Pruebas E2E con Playwright + auditoría de accesibilidad con axe-core.
