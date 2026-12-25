---
name: Mauricio Correa
description: Sitio personal y portafolio. Limpio, tipográfico y sereno; el trabajo pone el color.
colors:
  background: "#fefdfb"
  foreground: "#1d2730"
  card: "#f8f3ea"
  muted-foreground: "#58636c"
  accent: "#ff6b30"
  accent-hover: "#ff7d49"
  accent-foreground: "#1d2730"
  border: "rgb(29 39 48 / 0.12)"
  ring: "#00797d"
typography:
  display: { fontFamily: "Geist", fontSize: "clamp(2.625rem, 1.55rem + 4.4vw, 5.25rem)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.045em" }
  heading: { fontFamily: "Geist", fontSize: "clamp(2rem, 1.45rem + 2.3vw, 3.5rem)", fontWeight: 500, lineHeight: 1.06, letterSpacing: "-0.035em" }
  title: { fontFamily: "Geist", fontSize: "clamp(1.375rem, 1.25rem + 0.55vw, 1.75rem)", fontWeight: 500, lineHeight: 1.2, letterSpacing: "-0.02em" }
  lead: { fontFamily: "Geist", fontSize: "clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem)", fontWeight: 400, lineHeight: 1.55 }
  body: { fontFamily: "Geist", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.6 }
rounded: { sm: "0.5rem", md: "0.75rem", lg: "1.25rem", xl: "1.75rem", button: "999px" }
---

# Sistema de diseño

Los valores viven en `src/styles/global.css` como tokens con los nombres de shadcn/ui. Este documento explica cómo se usan.

## Idea

El sitio se aparta y deja hablar al trabajo. Superficie casi blanca, una sola familia tipográfica, mucho aire y un acento. El color lo traen las capturas de los proyectos.

## Color

- **Fondo** `#fefdfb` en casi todo el sitio.
- **Gunmetal** para el texto, los botones principales y una sola franja oscura por página como máximo (servicios, en Inicio).
- **Crema** solo como superficie visible: marcos de proyectos y la franja de herramientas en «Sobre mí».
- **Naranja** es el único acento: el botón principal de cada página y el panel de contacto. Su texto va siempre en gunmetal.
- **Turquesa profundo** únicamente en el foco del teclado. Sobre gunmetal el foco es crema y sobre naranja es gunmetal (`data-surface`).
- El rojo de marca no se usa.

## Tipografía

Geist para todo, peso 500 en titulares y 400 en lectura. Los titulares se cierran con interletrado negativo; el texto no. Sin mayúsculas sostenidas, sin monoespaciada decorativa, sin numeración ornamental ni antetítulos.

## Composición

- `shell`: ancho máximo de 84rem con márgenes fluidos. `section`: aire vertical de 5 a 9rem.
- La información se separa con líneas de 1px y espacio, no con tarjetas.
- La cabecera proyecta siempre una sombra corta, en gunmetal al 10%.
- Los proyectos van en un marco crema con la captura centrada. El primero ocupa todo el ancho y suma la vista móvil.

## Imágenes de ambiente

Una sola serie: bodegones de papel mate sobre crema, con luz de ventana desde arriba a la izquierda. Cartas crema y gris cálido, alguna en gunmetal y **una sola pieza naranja** por imagen. Recogen los cuadros de la portada y cada una representa la idea de su sección.

- Son decorativas: `alt=""`. Nunca simulan un proyecto, un cliente, una oficina ni a Mauricio.
- Sin personas, manos, pantallas, texto ni logotipos.
- Viven en `src/assets/services/` y `src/assets/ambient/`, en webp de 1600px (2048px la panorámica), servidas con calidad 75 para conservar la textura del papel, y se enlazan desde el contenido con el campo `image`.
- Se generan en ElevenLabs con `gpt-image-2.5-sunburst`, usando `diseno-ui-ux.webp` como referencia de estilo.

## Movimiento

Solo seis gestos. Usan `--ease-soft`, salvo el menú y los botones (`--ease-gentle`, que arranca despacio) y los cuadros (lineal):

1. `data-reveal`: fundido con 14px de desplazamiento, una vez, al entrar en pantalla. En la primera pantalla (`data-reveal="load"`) el mismo fundido arranca con el primer pintado, sin esperar al script.
2. Hover: la captura sube 6px, la flecha avanza 4px, los colores cambian en 0,3s.
3. La portada del proyecto se transforma en la del caso, y al volver hace el camino inverso, con View Transitions nativas. «Volver» usa el historial si se llegó desde el índice; si no, abre el índice en la tarjeta de ese proyecto. La cabecera queda fija durante el cambio de página.
4. Portada de Inicio: cuadros claros que ascienden despacio detrás del texto (`Particles.astro`), en gunmetal al 9%. Es el único movimiento continuo del sitio y lleva un botón para pausarlo (WCAG 2.2.2).
5. Menú móvil: se despliega bajo la cabecera en 0,6s y los enlaces entran uno tras otro. El icono se transforma en X. Al cerrar es más breve (0,4s).
6. Botones (`ButtonLink.astro`): el cuadro de papel que llevan dentro gira y crece hasta llenarlos en 0,8s, el texto cambia de color justo por su borde y la flecha ocupa su sitio. Igual con ratón y con teclado. Rellenos: gunmetal sobre naranja y contorno, naranja sobre gunmetal, claro en el panel naranja.

Con `prefers-reduced-motion` no hay ninguno. Sin JavaScript todo el contenido es visible.

## No usar

Preloader, cursor propio, grano, marquesinas, sellos, parallax, pin, scroll suave, texto con degradado, glassmorphism ni emojis como iconos.
