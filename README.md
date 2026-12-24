# mauriciocorread.com

Web personal y portafolio de **Mauricio Correa — UI/UX Web Designer & Web Developer**.
Bilingüe: español por defecto (`/`) e inglés (`/en`). Reemplaza a maurouix.com ("MauroUIX").

> Para agentes de IA (Claude Code, Codex, Cursor…) las reglas de trabajo están en [AGENTS.md](AGENTS.md). Este README es para personas.

## Documentación

| Documento | Para qué sirve |
|---|---|
| [README.md](README.md) | Este archivo: puesta en marcha, comandos, estructura y despliegue. |
| [AGENTS.md](AGENTS.md) | Reglas de contenido, marca, movimiento y calidad mínima antes de dar algo por terminado. |
| [PRODUCT.md](PRODUCT.md) | Verdad de producto: usuarios, propósito, compromisos de marca y evidencia disponible. |
| [DESIGN.md](DESIGN.md) | Sistema de diseño vigente. |
| [IDEA.md](IDEA.md) | Histórico: concepto de la primera versión. |
| [docs/CONTENIDO.md](docs/CONTENIDO.md) | Cómo editar textos, imágenes y proyectos en español e inglés. |
| `.impeccable/` | Histórico: brief visual de la primera versión. |

## Stack

- **Astro 7** en salida estática + **TypeScript**.
- **Tailwind CSS 4** y **shadcn/ui** (React 19, renderizado en el build: no envía JavaScript al visitante).
- Sin librerías de animación.
- Fuente auto-alojada en `public/fonts/`: Geist variable, subconjunto latino.
- Despliegue en **Coolify** con Docker.

## Puesta en marcha

Requisitos: Node.js 22.22+ y pnpm (`corepack enable`).

```bash
pnpm install
pnpm dev
```

El sitio queda en <http://localhost:4321>.

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo en `localhost:4321`. |
| `pnpm build` | Build estático en `dist/`. Debe terminar sin errores. |
| `pnpm preview` | Sirve el build generado para revisarlo tal como irá a producción. |
| `pnpm check` | Verificación de tipos de Astro. |
| `pnpm og` | Regenera las imágenes para compartir (necesita Google Chrome). |

## Estructura

```
src/
  content.config.ts      # colecciones y esquemas Zod
  content/               # todo el texto editable, por idioma
    pages/{es,en}/       # textos de cada página
    projects/{es,en}/    # casos de estudio
    services/{es,en}/
    settings/            # navegación, contacto, redes y pie
  assets/                # imágenes procesadas por astro:assets
  components/
    ui/                  # piezas reutilizables (Button, ProjectCard, Facts…)
    sections/            # secciones del Inicio
    page/, case/         # páginas interiores y casos de estudio
    layout/              # Header y Footer
  i18n/                  # etiquetas menores de interfaz (ES/EN)
  layouts/
  pages/                 # rutas: español sin prefijo, inglés en /en/
  styles/global.css      # Tailwind, tokens y movimiento
public/                  # fuentes, favicon y logotipo sin procesar
```

## Idiomas y rutas

- Español: `/` (idioma por defecto, sin prefijo).
- Inglés: `/en/`.
- Cada cambio de contenido se hace en **ambos idiomas**.

## Editar contenido

Todos los textos viven en `src/content/`, no en los componentes. Ver [docs/CONTENIDO.md](docs/CONTENIDO.md) para el detalle de cada archivo y de los campos.

Esto permite conectar más adelante un CMS (Strapi) cambiando solo los *loaders* de `src/content.config.ts`, sin tocar componentes ni esquemas.

## Reglas básicas

- **Sin cifras, testimonios, clientes ni años inventados.** Lo pendiente se marca y se consulta a Mauricio.
- **Retrato:** solo `src/assets/mauricio-correa.webp`.
- **Movimiento:** suave y escaso, descrito en [DESIGN.md](DESIGN.md). El contenido se ve sin JavaScript y con `prefers-reduced-motion` no hay animación.
- **Paleta fija:** crema `#F8F3EA`, turquesa `#00AEAE`, naranja `#FF6B30`, gunmetal `#1D2730`, rojo `#EB3D40` (solo puntual).
- **Tipografía:** Geist para todo.

## Calidad antes de dar algo por terminado

- `pnpm build` sin errores.
- Revisión en navegador a 1440 px y 390 px, y con movimiento reducido.
- Contraste AA, foco visible, navegación por teclado y `alt` en las imágenes.
- Objetivo: Lighthouse ≥ 90 en las cuatro categorías.

## Despliegue

- Build: `pnpm build`.
- Carpeta de salida: `dist/`.
- Destino: **Coolify**, tipo de build *Dockerfile*. El `Dockerfile` instala con pnpm, ejecuta `pnpm build` y sirve `dist/` con nginx (`nginx.conf`) en el puerto **80**.
- Probar la imagen en local:

  ```bash
  docker build -t mauriciocorread .
  docker run --rm -p 8080:80 mauriciocorread
  ```
- Tras el lanzamiento, maurouix.com debe redirigir con 301 a mauriciocorread.com conservando los slugs de los proyectos.

## Git

El repositorio no hace commit ni push salvo que Mauricio lo pida.
