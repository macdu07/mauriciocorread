# Editar contenido

Guía para cambiar textos, enlaces, imágenes y datos del sitio. Todo el contenido editable vive en `src/content/`. Los componentes no contienen textos fijos.

## Regla principal

**Cada cambio se hace en español y en inglés.** Los dos archivos de un mismo tipo deben tener la misma estructura. Si el esquema de `src/content.config.ts` cambia, cambian los dos.

## Dónde está cada cosa

| Qué | Dónde | Idioma |
|---|---|---|
| Nombre, cargo, navegación, botón "Hablemos", selector de idioma, contacto, redes, pie | `src/content/settings/es.json` y `en.json` | Uno por idioma |
| Textos de cada página | `src/content/pages/{es,en}/`: `home`, `about`, `services`, `projects`, `contact`, `case`, `notfound` | Uno por idioma |
| Casos de estudio | `src/content/projects/{es,en}/<slug>.md` | Uno por idioma |
| Servicios | `src/content/services/{es,en}/<slug>.md` | Uno por idioma |
| Etiquetas menores de interfaz | `src/i18n/index.ts` | ES y EN en el mismo archivo |
| Imágenes de proyectos | `src/assets/projects/<slug>/` (`cover`, `detail`, `mobile`) | Compartidas |
| Retrato | `src/assets/mauricio-correa.webp` | Compartido |
| Logotipo y favicon | `src/assets/brand/`, `public/brand/`, `public/favicon.svg` | Compartidos |

## Ajustes generales (`settings`)

Cada archivo de `src/content/settings/` describe la navegación, el contacto y el pie. Campos principales:

- `siteName`, `role`, `location`: nombre, cargo y ciudad. Si cambian `siteName` o `role`, ejecutar `pnpm og`.
- `nav`: lista de enlaces `{ label, href }` del menú principal.
- `navCta`: botón de la cabecera (enlaza a la página de contacto).
- `langSwitch`: enlace para cambiar de idioma. En español apunta a `/en/`; en inglés, a `/` (con `lang: "es"`).
- `contact.whatsapp`: número en formato internacional **sin el signo +** (ej. `573023725631`).
- `contact.whatsappDisplay`: cómo se muestra el número en pantalla.
- `contact.whatsappMessage`: mensaje precargado al abrir WhatsApp.
- `contact.email`: correo público.
- `social`: lista de redes `{ label, href }`.
- `footer`: copyright y texto de «Volver arriba».

## Trayectoria (`pages/<idioma>/about.json`)

- `facts`: las tres cifras. También se muestran en Inicio.
- `approach`: título, párrafos y enlace sobre cómo trabaja con IA.
- `experience`: un bloque por etapa con `period`, `role`, `company` (puede ir vacío) y `body`. La más reciente va primero.
- `skills`: grupos de herramientas. Es el único lugar del sitio donde se nombran.
- `education`: estudios y cursos terminados.

## Proyectos (`projects/<idioma>/<slug>.md`)

- `kind`: qué es el proyecto, en minúscula y en pocas palabras («tienda online de joyería»). Completa el título de la página en Google y al compartir, y acompaña al nombre en Servicios.
- `description`: texto para Google y para compartir; no se ve en la página. Unos 150 caracteres.
- `order`: posición en el índice. El primero se muestra a todo el ancho.
- `featured`: aparece en Inicio. Funciona mejor con cinco (uno grande y cuatro en parejas).
- `credit`: nota de contexto que se muestra en la ficha.
- `year`: `null` si no está confirmado.

## Imágenes

- `cover` y `detail`: capturas de 1920×1280 en `.webp`. `mobile`: 886×1920.
- Astro genera los tamaños y formatos en el build.

## Lo que no se inventa

El sitio no puede incluir cifras, testimonios, nombres de clientes, resultados ni años de proyectos que no estén confirmados. Lo que falta se deja marcado y se consulta a Mauricio. Pendiente: el año de cada proyecto (solo consta el de Daca Trader, 2024).

## Migración a un CMS (Strapi)

Los esquemas de `src/content.config.ts` son la fuente de verdad. Para conectar Strapi:

1. Sustituir el `loader` de cada colección por uno que consulte la API.
2. Mantener los mismos campos y esquemas Zod.
3. Los componentes no cambian.
