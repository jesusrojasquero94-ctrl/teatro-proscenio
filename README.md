# teatro.qiuagency.com · Proscenio
Concepto de Qiu Agency: la cartelera de teatro de Caracas con salas recreadas en 3D. **No oficial**: no vende entradas ni pide datos.

Es la misma experiencia que hicimos para cine.qiuagency.com (sala 3D guiada por el scroll, «siéntate antes de elegir», vista desde cada butaca y recorrido de compra de muestra), adaptada al teatro: escenario con boca, telón y foso en lugar de pantalla, fechas reales por función y precios por localidad.

- `index.html`: el sitio. Sus archivos están en `concepto/`.
- Las demás páginas `.html` solo redirigen enlaces antiguos.

## Cartelera (consultada el 11 de diciembre de 2026)
| Función | Sala | Fechas | Fuente |
|---|---|---|---|
| El Cascanueces · 30 aniversario | Ríos Reyna, Teresa Carreño | 11 (agotada), 12, 13, 16 al 20 dic · 11:00 a. m. y 5:00 p. m. | MakeTicket |
| Sonidos de Nuestra Navidad | José Félix Ribas | 12 dic · 3:00 p. m. | Otilca, El Estímulo, Alba Ciudad |
| Una tarde vienesa en Caracas | José Félix Ribas | 13 dic · 4:00 p. m. | AVN |
| Camino a Belén | José Félix Ribas | 18 y 19 dic · 7:00 p. m. | AVN, AlbertoNews |
| La Cenicienta y el Príncipe Vanidoso | Teatro Trasnocho | 12 y 13 dic · 3:00 p. m. | Agenda Cultural CCS |

Los precios de El Cascanueces por localidad son los de MakeTicket (en dólares de referencia); en el plano se asignan a la platea de forma aproximada. La ocupación es de muestra.

## Cómo está hecho
- `concepto/app.js` sale de `fuente/teatro-src.js` (versión legible) con esbuild; incluye three.js r170.
- El video de El Cascanueces se incrusta desde el canal oficial del Teatro Teresa Carreño en YouTube. Las demás escenas (`concepto/video/*.mp4`) son ambientaciones hechas con las fotos generadas de la versión anterior del sitio; su sonido (`concepto/sonido/*.mp3`) es sintetizado.
- Para reconstruir: `npx esbuild fuente/teatro-src.js --minify --charset=ascii --target=es2020 --outfile=concepto/app.js`.
- Para cambiar la cartelera: los datos están al inicio de `teatro-src.js` (`Fe`: funciones con `fechas`, `sala`, `precio` o `zonas`; `en`: las tres salas en 3D).

## Compartir y SEO
`concepto/compartir.jpg` (1200 × 630) es la miniatura al compartir. `index.html` lleva descripción, Open Graph, Twitter, canónica, datos estructurados (eventos de schema.org), favicons SVG, PNG e ICO, ícono de iPhone, `site.webmanifest`, `sitemap.xml` y `robots.txt`.

## Publicación
GitHub Pages desde `main`. Dominio en `CNAME`; en GoDaddy, CNAME `teatro` → `jesusrojasquero94-ctrl.github.io`.

Sitio desarrollado por Qiu Agency, de Qiu Capital Group C.A. RIF: J508801920.
