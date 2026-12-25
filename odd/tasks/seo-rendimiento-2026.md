# SEO y rendimiento 2026

Objetivo: aplicar las mejoras de SEO y rendimiento confirmadas por la auditoría del 2026-12-25, sin cambiar el diseño ni inventar datos.
Publicación autorizada por Mauricio el 2026-12-25. Sin runner de pruebas: `pnpm check`, `pnpm build` y navegador (1440, 390 y movimiento reducido).

## Specs

- **S1 · Encargo.** «Trabajemos en las optimizaciones del sitio web y el SEO»; «aplica las mejoras confirmadas cuando termine»; «avísame cuando estén aplicadas para revisarlas».
- **S2 · Textos.** Títulos y descripciones con las palabras que usa un cliente («páginas web», «diseñador web», «tienda online»), títulos de los casos que dicen qué es cada proyecto (`kind`), preguntas frecuentes nuevas y viñetas sin jerga. ES y EN a la vez.
- **S3 · Idioma de atención.** «De momento no atiendo en inglés, no soy bilingüe aún» y «Igual si es pro chat, sin problema atiendo». Se dice exactamente eso: en inglés, por chat.
- **S4 · Datos estructurados.** ProfilePage en Sobre mí, un solo WebSite, migas en las páginas interiores. Los 13 proyectos llevan a Mauricio como autor.
- **S5 · Rendimiento.** Primera pantalla visible sin esperar al script, imágenes a su medida, primera imagen con prioridad, fuente de respaldo, precarga con reglas de especulación, cuadros de la portada con opacidad.
- **S6 · Servidor.** Correo sin ofuscar, redirección del caso retirado, CSP activa con comprobación en el build, HSTS, caché de iconos y 404 sin caché.
- **S7 · Reglas vigentes.** URL sin cambios, herramientas solo en «Sobre mí», nada inventado, AA, movimiento reducido.

## Tasks

- [x] T1 · S5 · Rendimiento · inline
- [x] T2 · S4 · Datos estructurados · inline
- [x] T3 · S2 S3 · Textos ES y EN, tarjetas para compartir · inline
- [x] T4 · S6 · Servidor y CSP · inline
- [x] T5 · todos · Documentación, build, navegador, medición y revisión independiente

## Log

- **L1 (2026-12-25), petición original:** «Trabajemos en las optimizaciones del sitio web y el SEO».
- Punto de partida en producción: Lighthouse móvil 99-100 en todas las categorías; LCP de 1,2 a 1,9 s; CLS 0.
- Auditoría de solo lectura: 34 hallazgos en cuatro frentes, cada uno con un revisor que intentó refutarlo. Descartados: página aparte de tiendas online y nodos `Service`.
- A la espera de Mauricio, fuera del texto: precio en las preguntas frecuentes, chatbots en WhatsApp, si ofrece aplicaciones, blog y filtros de TDB Uniforms, autoría de los diez casos sin confirmar y validación del caso Hacienda Adrenalina.
- Aplicado el 2026-12-25 con las correcciones de los revisores. Decisiones propias: HSTS de seis meses y no de un año, para poder dar marcha atrás antes; «aplicaciones» se mantiene en la descripción de Inicio hasta que Mauricio decida; la mención a clientes cita solo AutoVenz como sitio bilingüe.
- Verificación: `pnpm check` 0 errores; `pnpm build` 37 páginas, mismas URL, sin enlaces rotos ni títulos repetidos; imagen Docker construida y probada con nginx (redirecciones, caché, 404, HSTS y CSP activa sin violaciones); 24 visitas en Chrome a 1440, 390 y movimiento reducido; menú, «Volver» y precarga.
- Móvil lento simulado, antes y después (LCP): Inicio 720 → 352 ms, Servicios 1296 → 944 ms, Proyectos 1264 → 712 ms. Peso: 155 → 120, 193 → 146 y 219 → 162 KB.
- Revisión independiente (servidor, contenido y visual): sin bloqueos. Corregido: filas de Contacto y primer servicio que esperaban al script, jerga restante, orden de tres títulos en inglés, secciones en blanco al imprimir (fallo anterior) y un hueco en la comprobación de la CSP.
- 2026-12-25, Mauricio: «Sí, publícalo. No hablar de precios, si ofrezco servicios dechatbots, automatizaciones, ia... y AutoVenz y todos los otro itios son mios, ya eso quedo claro». Se añaden los chatbots en WhatsApp, Hacienda Adrenalina como segundo ejemplo bilingüe y la autoría en los datos estructurados. Sin precios. Siguen fuera, sin preguntar: blog y filtros de TDB Uniforms. Sin respuesta: si ofrece aplicaciones.
- Por comprobar tras publicar: `curl -s https://mauriciocorread.com/contacto/ | grep -c email-protection` debe dar 0 (si no, apagar «Email Address Obfuscation» en Cloudflare) y `curl -sI https://mauriciocorread.com/_astro/nope.js` debe mostrar `no-store`.
- Sin probar: Safari, Firefox y un teléfono real.

Risk: item 5 (CSP activa, HSTS y reglas de nginx en el despliegue)
