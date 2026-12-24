# Rediseño 2026

Objetivo: sitio nuevo, limpio y elegante, con información y trayectoria actualizadas. Rama `rediseno-2026`.
Entrega: `ask-on-risk`. Commits autorizados por Mauricio el 2026-12-23; push de la rama y pull request, después; fusión y despliegue, no. No hay runner de pruebas: se verifica con `pnpm check`, `pnpm build` y navegador (1440, 390 y movimiento reducido).

## Specs

- **S1 · Dirección visual.** «rediseño completo de mi sitio web, el actual está bien, pero siento que está un poco cobrecargada de efectos, quiero algo mas limpio, profesional, elegante, con efectos muy suaves y elegantes». Referencias: https://nayem.framer.ai/ y https://launchfolio.framer.website/.
- **S2 · Información.** «mejorar y actualziar mi información y trayectoria». Respuestas de Mauricio: trayectoria «Todo, con empresas» (2011–hoy, cifras del CV: +14 años, +60 sitios, independiente desde febrero de 2026); «Sí, con un retrato» (solo recorte y color, y mostrarle cuál antes de darlo por definitivo); herramientas «Solo en «Sobre mí»».
- **S3 · Obrixor.** «Si, pero ese proyecto se rebrandeo, ahora es Obrixor en Obrixor.com». Proyecto destacado, sin resultados ni cifras de uso.
- **S4 · Stack.** «Revisemos el stack y apliquemos lo que haga falta, creo que base de datos por ahora no, porque no tenemos formularios ni nada que lo use, pero leugo si quiero meter un formulario, pero por ahora el enfoque es el rediseño: TypeScript, Node.js con Hono, PostgreSQL, Drizzle ORM, Better Auth, React/Astro, React Hook Form, TanStack Query, shadcn/ui con Tailwind CSS, Zustand».
- **S5 · Reglas vigentes del repo.** ES y EN a la vez, textos en `src/content/`, nada inventado, AA, foco visible, `prefers-reduced-motion`, URLs sin cambios.

## Tasks

- [x] T1 · S4 · Tailwind v4 + shadcn/ui, tokens nuevos, retirar GSAP/Lenis · inline
- [x] T2 · S2 S3 S5 · Esquemas y contenido ES/EN, caso Obrixor con capturas, retrato · inline
- [x] T3 · S1 S5 · Layout, Inicio, Proyectos, Caso, Servicios, Sobre mí, Contacto, 404 · inline
- [x] T4 · S1 S5 · OG, CSP, documentación (AGENTS, DESIGN, PRODUCT, IDEA, README, CONTENIDO) · inline
- [x] T5 · todos · Verificación: check, build, navegador, teclado, contraste, Lighthouse · inline

## Log

- **L1 (2026-12-23), petición original:** «Bueno, quiero que trabajemos en un rediseño completo de mi sitio web, el actual está bien, pero siento que está un poco cobrecargada de efectos, quiero algo mas limpio, profesional, elegante, con efectos muy suaves y elegantes. Tengo un par de sitios de referencia, https://nayem.framer.ai/ y https://launchfolio.framer.website/. La idea también es mejorar y actualziar mi información y trayectoria. Revisemos el stack y apliquemos lo que haga falta, creo que base de datos por ahora no, porque no tenemos formularios ni nada que lo use, pero leugo si quiero meter un formulario, pero por ahora el enfoque es el rediseño: TypeScript, Node.js con Hono, PostgreSQL, Drizzle ORM, Better Auth, React/Astro, React Hook Form, TanStack Query, shadcn/ui con Tailwind CSS, Zustand»
- Fuente de datos personales: `Docs/CV-Diseno-fuente/cv.html` (carpeta de recursos). El CV ATS `.md` tiene huecos `[X]` y no se usa.
- Obrixor está publicado y a la venta (impermeabilización y punto de venta disponibles; ventanas en desarrollo). No se rotula «en desarrollo» completo.
- Stack: Astro sigue estático. Hono, PostgreSQL, Drizzle, Better Auth, TanStack Query, Zustand y React Hook Form no se instalan: no hay servidor, sesión, datos remotos ni formularios que los usen.
- El skill `impeccable` que pide CLAUDE.md no está instalado en este equipo; se usó `design-taste-frontend` como guía.
- Decisión: el índice de proyectos pierde el filtro y el selector de vista; con 13 proyectos casi cada categoría tenía uno solo.
- Decisión: orden y destacados nuevos (Obrixor, K AZAEL, Encanto Amatista, Daca Trader, Spartan Helmets). Se cambian con `order` y `featured`.
- Verificación (2026-12-23): `pnpm check` 0 errores; `pnpm build` 37 páginas; enlaces internos, `h1` e ids correctos; sin desbordes a 320, 390, 1024 y 1440; menú, FAQ y enlace de salto con teclado; movimiento reducido visible sin animación; hash de CSP al día. Lighthouse 100 en las cuatro categorías en Inicio y en el caso Obrixor (servidor local).
- Sin probar: Safari y Firefox, dispositivos reales.
- Verificador independiente (2026-12-23): sin bloqueos. Instalación con lockfile y build reproducidos en copia limpia, también con los filtros de `.dockerignore`; ninguna URL publicada desaparece; paridad ES/EN en 25 pares. Los 403 de Spartan y X Sports eran protección contra robots: abren bien en el navegador.
- Mauricio (2026-12-23): «Deja el retrato en blanco y negro, lo demás está correcto». Quedan aprobados el retrato, el texto del reto de Obrixor, los cinco proyectos de Inicio y «Colombia y Estados Unidos».
- Commits en la rama: `867eb58` base técnica (T1), `6639a06` rediseño y contenido (T1-T3), `99f1a1c` tarjeta para compartir (T4), `7ec7bfd` documentación (T4).
- Revisión nativa de `867eb58` (lentes de riesgo y fiabilidad): aprobada y confirmada. Un aviso no bloqueante, `cn()` no reconocía los tamaños propios; reproducido y corregido en un commit aparte. El rediseño completo excede el tamaño que admite la revisión nativa y, por decisión de Mauricio, solo se revisó la base técnica.
- Pull request 1 abierto el 2026-12-23. Después, a petición de Mauricio, «Sobre mí» suma una sección sobre su forma de trabajar con IA. Mauricio confirmó: «sí, Obrixor lo construí yo solo con IA, agrégalo». Sin confirmar y fuera del texto: si terminó el curso Generative AI Leader.
- Imagen Docker probada en arm64: rutas, redirecciones, 404, caché, gzip y cabeceras correctos. Coolify despliega solo al actualizar `main`.
- 2026-12-24, Mauricio: «quiero en el hero del homepage esta animacion en el fondo: https://codepen.io/Johnm__/pen/qZqgGJ». Adaptada a la paleta, solo CSS.
- 2026-12-24, Mauricio: «quiero que el icono sea como el primero de aquí https://codepen.io/ainalem/pen/LJYRxz, y que cuando se abra el menu tenga una animacion suave, para que no se abra asi de golpe». La cabecera queda visible y un solo botón abre y cierra.
- 2026-12-24, Mauricio: «con el selector d eidioma, me gustaria agregarle un icono y el del header, que sea uno o dos pixeles mas pequeño el texto». Icono de globo en cabecera, menú y pie; 14px en la cabecera.
- 2026-12-24, Mauricio: «si le doy a la botón de volver atrás, no hace la animacion, y carga la pagina de proyectos or completo, podemos mejorar eso, y revisar bien eso en todo el sitio». Causa: el enlace abría el índice arriba del todo, con la tarjeta fuera de pantalla o aún invisible.
- 2026-12-24, Mauricio: «me gustaria ambientar el sitio con imagenes, podemos hacer uso de ElevenLabs para generar las imagenes».
- 2026-12-24, Mauricio: «sí, genera las cinco con ese estilo» (imágenes) y «ahora el favicon, el logo tiene un fondo y no deja padding al rededor, no me gusta eso». Favicon cuadrado, con la M al 62,5% del ancho.
- 2026-12-24, Mauricio: «lo botones atuales estan bien, pero me gustaria que tuvieran algo mas, que fueran mucho mas crativos, algun efecto elegante y suave». Componente `ButtonLink.astro`.
- 2026-12-24, Mauricio: «En el footer, el link de Volver arriba, ponle un icono tambien por favor».
- Revisión nativa de `3dbf0de` a `cda7bee` (riesgo y fiabilidad), autorizada por Mauricio: aprobada tras una corrección, `c52101b`: «Volver a proyectos» no hacía nada en una pestaña nueva. Aviso no bloqueante, corregido aparte: sin caché de retroceso, las tarjetas estaban invisibles al volver. Ambos reproducidos antes de corregir.
- Mauricio (2026-12-24): «Si, me gustan mucho los cotones y lo demas». Revisión nativa de `6c3e3fa` a `f0ac3ba`, autorizada: aprobada. Un aviso no bloqueante, corregido aparte: el texto de los botones desaparecía al imprimir.
- Pull request 1 fusionado en `main` el 2026-12-24 (`f797dde`), a petición de Mauricio; ramas borradas.
- Mauricio (2026-12-24): «eliminar elemento que no se usen en este nuevo sitio que se usaba en el aterior» y «borra IDEA.md, .impeccable y el script, conserva las notas». Las notas son los `.webp.json` con el origen de cada captura: se conservan las 36 vigentes y se borraron, avisado antes, cinco cuya imagen ya no existía. Siguen en el historial de Git.
- Publicado el 2026-12-24: 36 rutas y 334 recursos correctos en producción. Después, a petición de Mauricio («sube la limpieza junto con el arreglo de la analítica»), la CSP autoriza el script de la analítica de Cloudflare.
- 2026-12-24, Mauricio: «Pongamos una sombra al header, como este `box-shadow: 0 8px 8px -8px rgba(0, 0, 0, 0.1);` pero con el colo oscuro de la paleta de la marca» y «quiero que se vea al cargar el sitio». Reemplaza la línea al bajar, que en producción nunca se vio: el build fundía `animation` con `animation-timeline`.
- 2026-12-24: Mauricio rediseñó el favicon (crema con la M en gunmetal), «ya que el fondo oscuro y el logo naranja no me convencieron». Los PNG se generan desde `public/favicon.svg`; el de iOS lleva el crema hasta los bordes.
- Pendiente: Safari, Firefox y un teléfono real.

Risk: item 5 (dependencias nuevas y CSP del despliegue)
