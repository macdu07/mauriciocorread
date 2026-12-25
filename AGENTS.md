# AGENTS.md — mauriciocorread.com

Instrucciones para cualquier agente de IA (Claude Code, Codex, Cursor, Copilot…) que trabaje en este repositorio.

## Qué es este proyecto

Web personal y portafolio de **Mauricio Correa — UI/UX Web Designer & Web Developer**. Reemplaza a maurouix.com ("MauroUIX"). Bilingüe: español (por defecto, `/`) e inglés (`/en`).

Documentos rectores (leer antes de cambiar algo relevante):

| Archivo | Contenido |
|---|---|
| `DESIGN.md` | Sistema de diseño vigente: color, tipografía, composición y movimiento. |
| `PRODUCT.md` | Verdad de producto: usuarios, propósito, compromisos de marca, evidencia disponible. |
| `odd/tasks/rediseno-2026.md` | Alcance, decisiones y estado del rediseño de diciembre de 2026. |
| `odd/tasks/seo-rendimiento-2026.md` | Alcance, decisiones y estado de las mejoras de SEO y rendimiento. |

## Stack

- **Astro 7** (salida estática) + **TypeScript**.
- **Tailwind CSS 4** con los tokens en `src/styles/global.css`.
- **shadcn/ui** (`components.json`, React 19). En `.astro` los enlaces con forma de botón usan `ButtonLink.astro`. Un componente React solo se hidrata (`client:*`) si tiene estado real; hoy ninguno lo necesita.
- Sin librerías de animación: CSS, un `IntersectionObserver` y View Transitions nativas.
- Fuente auto-alojada en `public/fonts/`: Geist variable, subconjunto latino.
- Gestor de paquetes: **pnpm** (no usar npm ni yarn; el único lockfile es `pnpm-lock.yaml`).
- Deploy: **Coolify** con el `Dockerfile` del repo (build con pnpm → nginx sirviendo `dist/` en el puerto 80; config en `nginx.conf`).

**Cuando llegue el formulario de contacto:** React Hook Form + Zod en una isla `client:visible` y un servicio aparte con Hono en Node. PostgreSQL + Drizzle solo si hay que guardar los mensajes; Better Auth, TanStack Query y Zustand solo si aparece un panel privado. No instalarlos antes.

## Comandos

```bash
pnpm dev       # servidor de desarrollo (http://localhost:4321)
pnpm build     # build estático en dist/ y comprobación de la CSP
pnpm preview   # sirve el build
pnpm check     # verificación de tipos de Astro
```

## Estructura

```
src/
  content.config.ts      # colecciones + esquemas Zod
  content/               # TODO el contenido editable (por idioma)
    pages/{es,en}/       # textos de cada página
    projects/{es,en}/    # casos de estudio
    services/{es,en}/
    settings/            # navegación, contacto, redes
  assets/                # imágenes procesadas por astro:assets (projects/, services/, ambient/)
  components/
    ui/                  # Button (shadcn), ButtonLink, ProjectCard, Facts, ArrowLink, Icon, Particles
    sections/            # secciones del Inicio; Contact cierra casi todas las páginas
    page/                # bloques de páginas interiores
    case/                # caso de estudio
    layout/              # Header, Footer
  layouts/
  pages/                 # rutas (es sin prefijo, en/ con prefijo)
  styles/global.css      # Tailwind, tokens y movimiento
```

## Reglas de contenido (importantes)

1. **Sin textos fijos en componentes.** Todo texto visible sale de las colecciones en `src/content/`. Las etiquetas menores de interfaz van en `src/i18n/`. Así se podrá conectar Strapi más adelante cambiando solo los *loaders* de `content.config.ts`, sin tocar componentes ni esquemas.
2. **Nunca inventar** cifras, testimonios, clientes, resultados ni años de proyectos. Lo pendiente se marca y se le consulta a Mauricio.
3. **Retrato:** el único permitido es `src/assets/mauricio-correa.webp` (aprobado por Mauricio el 23 de diciembre de 2026). No añadir otras fotos suyas ni generarlas con IA. Las imágenes de ambiente siguen la serie descrita en `DESIGN.md`.
4. Voz: primera persona, cercana, profesional, directa y en español natural.
5. Cada cambio de contenido se hace en **ES y EN**.
6. Las herramientas y tecnologías se nombran **solo en «Sobre mí»**. El resto del sitio habla de resultados.
7. Fuente de la trayectoria: `Docs/CV-Diseno-fuente/cv.html` en la carpeta de recursos externos.

## Reglas de marca y diseño

- Paleta (no añadir colores fuera de ella): crema `#F8F3EA`, turquesa `#00AEAE`, naranja `#FF6B30`, gunmetal `#1D2730`, rojo `#EB3D40`. Usar siempre los tokens semánticos (`bg-card`, `text-muted-foreground`…), nunca valores sueltos.
- **Un solo acento por pantalla:** naranja. El texto sobre naranja va en gunmetal.
- Geist para todo. Sin mayúsculas sostenidas, monoespaciada decorativa ni antetítulos.
- El detalle de cada decisión está en `DESIGN.md`.

## Reglas de movimiento

- Suave y escaso: solo los gestos descritos en `DESIGN.md`. No añadir librerías de animación.
- Animar solo `transform`, `opacity`, `clip-path`, trazos SVG y color. El contenido es visible sin JS.
- Respetar siempre `prefers-reduced-motion`. Todo movimiento continuo debe poder pausarse.
- Lo que se ve al cargar lleva `data-reveal="load"`; lo demás, `data-reveal`.
- Si cambia alguno de los dos scripts en línea de `BaseLayout.astro` (movimiento y reglas de precarga), actualizar su hash en `security-headers.conf`. La CSP está activa y `pnpm build` falla si no coinciden.

## Calidad mínima antes de dar algo por terminado

- `pnpm build` sin errores.
- Revisar en navegador a 1440 px y 390 px, más el modo de movimiento reducido.
- Contraste AA, foco visible, navegación por teclado y `alt` en las imágenes.
- Objetivo: Lighthouse ≥ 90 en las cuatro categorías.

## Git

No hacer commit ni push salvo que Mauricio lo pida.

## Contexto de la carpeta de trabajo

Ruta de recursos externos de Mauricio Correa (marca, contenido, documentos, imágenes y referencias web): `/Volumes/Workspace/Estudio/Clientes/Mauricio Correa`.
