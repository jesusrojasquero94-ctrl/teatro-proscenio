# Teatro Proscenio (demo)

Sitio de muestra para teatros y salas culturales: recorrido 3D guiado por el scroll (del balcón a la platea, el telón se abre y los cañones iluminan el escenario), temporada, calendario de funciones, plano por zonas, compra de entradas con asignación de puestos, abonos, escuela y alquiler de espacios.

Sitio: https://teatro.qiuagency.com

Es una demostración. Las obras, compañías, fechas, precios y pagos son inventados; no se venden entradas ni se procesan pagos.

## Cómo está hecho
- Estático, sin compilación: `index.html`, `css/`, `js/` y `vendor/` (three.js y el generador de QR, versión fija).
- `js/datos.js`: teatro, zonas, obras, fechas (contadas desde hoy, para que siempre haya funciones próximas), escuela, abonos y espacios.
- `js/escena.js`: escena three.js del recorrido. Sin WebGL o con menos movimiento, portada fija.
- Las reservas de prueba van al WhatsApp de QIU (`TEATRO.whatsapp`).

## Imágenes (Higgsfield)
Si falta una imagen, el sitio dibuja un afiche con la paleta de la obra. Para colocarlas, en WebP:

| Archivo | Qué es | Formato |
|---|---|---|
| `img/escenario.webp` | Decorado que se ve al abrirse el telón | 16:10, 1600 px |
| `img/hero.webp` | Portada fija para teléfonos sin 3D | 16:9 |
| `img/temporada/<id>.webp` | Afiche de cada obra (`la-casa-de-las-mareas`, `el-lago-de-los-cisnes`, `parranda-de-navidad`, `monologos-de-medianoche`) | 3:4, 800 px |
| `img/espacios/<id>.webp` | `sala-principal`, `sala-negra`, `foyer`, `escuela` | 4:3 |
| `img/og.jpg` | Vista previa al compartir | 1200 × 630 |

## Publicación
GitHub Pages desde `main`. Dominio en `CNAME`; en GoDaddy, CNAME `teatro` → `jesusrojasquero94-ctrl.github.io`.

Sitio desarrollado por Qiu Agency, de Qiu Capital Group C.A. RIF: J508801920.
