# Teatro Proscenio (demo)

Sitio de muestra para teatros y salas culturales: recorrido 3D guiado por el scroll (del balcón a la platea, el telón se abre y los cañones iluminan el escenario), temporada, calendario de funciones, plano por zonas, compra de entradas con asignación de puestos, abonos, escuela y alquiler de espacios.

Sitio: https://teatro.qiuagency.com

Es una demostración. Las obras, compañías, fechas, precios y pagos son inventados; no se venden entradas ni se procesan pagos.

## Cómo está hecho
- Estático, sin compilación: `index.html`, `css/`, `js/` y `vendor/` (three.js y el generador de QR, versión fija).
- `js/datos.js`: teatro, zonas, obras, fechas (contadas desde hoy, para que siempre haya funciones próximas), escuela, abonos y espacios.
- `js/escena.js`: escena three.js del recorrido. Sin WebGL o con menos movimiento, portada fija.
- Las reservas de prueba van al WhatsApp de QIU (`TEATRO.whatsapp`).

## Páginas
`index.html` (recorrido 3D), `temporada.html`, `obra.html?id=…`, `calendario.html`, `sala.html`, `abonos.html`, `escuela.html`, `alquiler.html`, `visita.html`. La barra, el pie y la taquilla salen de `js/comun.js` y `js/taquilla.js`; el contenido de cada página, de `js/paginas.js`.

## Imágenes (Higgsfield)
Todas las fotos se generaron con Higgsfield (Nano Banana Pro) en la cuenta de QIU. En `js/datos.js` cada película, obra o sala tiene el nombre de su archivo (`hf_…`); el sitio las pide redimensionadas en WebP al servicio de imágenes de Higgsfield. Si una foto no carga, se dibuja un afiche de respaldo con la paleta de la película u obra. No borres esas imágenes de la biblioteca de Higgsfield: el sitio las usa.

## Publicación
GitHub Pages desde `main`. Dominio en `CNAME`; en GoDaddy, CNAME `teatro` → `jesusrojasquero94-ctrl.github.io`.

Sitio desarrollado por Qiu Agency, de Qiu Capital Group C.A. RIF: J508801920.

## Compartir y SEO
`img/og.jpg` (1200 × 630) es la miniatura que aparece al compartir el enlace en WhatsApp, Instagram, Facebook o X. Cada página lleva sus etiquetas Open Graph y Twitter, URL canónica, favicon en SVG, PNG e ICO, ícono para iPhone (`apple-touch-icon.png`), `site.webmanifest`, `sitemap.xml`, `robots.txt` y datos estructurados de schema.org en el inicio. `404.html` es la página de error.
