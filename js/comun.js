// Teatro Proscenio · partes comunes a todas las páginas: barra, pie, imágenes y utilidades
import { TEATRO, img } from './datos.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const usd = (n) => '$' + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, '');
export const wa = (texto) => `https://wa.me/${TEATRO.whatsapp}?text=${encodeURIComponent(texto)}`;

// Foto de Higgsfield con respaldo: si no carga, se dibuja un afiche con la paleta indicada
export function foto({ archivo, ancho = 900, titulo = '', sub = '', paleta = ['#1b0b10', '#5a1424', '#d8b46a'], alt = '', perezosa = true }) {
  const estilo = `--c1:${paleta[0]};--c2:${paleta[1]};--c3:${paleta[2]}`;
  const src = img(archivo, ancho) || 'data:,';
  return `<img src="${src}" alt="${esc(alt || titulo)}" ${perezosa ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" data-titulo="${esc(titulo)}" data-sub="${esc(sub)}" data-estilo="${estilo}">`;
}
document.addEventListener('error', (e) => {
  const im = e.target;
  if (!(im instanceof HTMLImageElement) || im.dataset.titulo === undefined) return;
  const d = document.createElement('div');
  d.className = 'afiche-generado';
  d.setAttribute('style', im.dataset.estilo);
  d.setAttribute('role', 'img');
  d.setAttribute('aria-label', im.alt);
  d.innerHTML = `${im.dataset.titulo ? `<span>${esc(im.dataset.titulo)}</span>` : ''}${im.dataset.sub ? `<em>${esc(im.dataset.sub)}</em>` : ''}`;
  im.replaceWith(d);
}, true);

const PAGINAS = [
  ['temporada.html', 'Temporada'],
  ['calendario.html', 'Calendario'],
  ['sala.html', 'La sala'],
  ['abonos.html', 'Abonos'],
  ['escuela.html', 'Escuela'],
  ['alquiler.html', 'Alquiler'],
  ['visita.html', 'Visítanos'],
];
const actual = location.pathname.split('/').pop() || 'index.html';

const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 32V12q14-9 28 0v20" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M8 13q6 4 6 19M32 13q-6 4-6 19" fill="#8a1022" stroke="#8a1022" stroke-width="2"/></svg>`;

document.body.insertAdjacentHTML('afterbegin', `
<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="barra ${document.body.dataset.pagina === 'inicio' ? '' : 'solida fija'}" id="barra">
  <a class="marca" href="./" aria-label="Teatro Proscenio, inicio">${LOGO}<span>Teatro <i>Proscenio</i></span></a>
  <nav class="menu" id="menu" aria-label="Principal">
    ${PAGINAS.map(([h, t]) => `<a href="${h}" ${actual === h || (h === 'temporada.html' && actual === 'obra.html') ? 'aria-current="page"' : ''}>${t}</a>`).join('')}
    <button class="boton boton-luz solo-movil" data-abrir-taquilla>Comprar entradas</button>
  </nav>
  <button class="boton boton-luz" data-abrir-taquilla>Comprar entradas</button>
  <button class="hamburguesa" id="hamburguesa" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
</header>`);

document.body.insertAdjacentHTML('beforeend', `
<footer class="pie">
  <div class="pie-columnas">
    <div><a class="marca" href="./">${LOGO}<span>Teatro <i>Proscenio</i></span></a><p>${esc(TEATRO.direccion)}<br>${esc(TEATRO.ciudad)}<br>${esc(TEATRO.taquilla)}</p></div>
    <div><b>Teatro</b>${PAGINAS.slice(0, 4).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
    <div><b>Participa</b>${PAGINAS.slice(4).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
    <div><b>Escríbenos</b><a href="${wa('Hola, tengo una pregunta sobre el Teatro Proscenio.')}" target="_blank" rel="noopener">WhatsApp</a><a href="visita.html#preguntas">Preguntas frecuentes</a></div>
  </div>
  <p class="aviso-demo"><b>Esto es una demostración.</b> Las obras, compañías, fechas, precios y pagos son inventados: no se venden entradas ni se procesan pagos. Las imágenes son recreaciones generadas con inteligencia artificial (Higgsfield).</p>
  <p class="aviso-demo">Sitio desarrollado por <a href="https://qiuagency.com" target="_blank" rel="noopener">Qiu Agency</a>, de Qiu Capital Group C.A. RIF: J508801920.</p>
</footer>
<dialog class="taquilla" id="taquilla" aria-labelledby="taquilla-titulo">
  <div class="taquilla-caja">
    <header class="taquilla-cabeza">
      <div><p class="antetitulo" id="taquilla-paso-nombre">Paso 1 de 4</p><h2 id="taquilla-titulo">Elige la función</h2></div>
      <button class="cerrar" id="taquilla-cerrar" aria-label="Cerrar">×</button>
    </header>
    <ol class="pasos" id="pasos" aria-hidden="true"><li>Función</li><li>Zona</li><li>Pago</li><li>Listo</li></ol>
    <div class="taquilla-cuerpo"><div class="taquilla-paso" id="taquilla-contenido"></div><aside class="resumen" id="resumen" aria-live="polite"></aside></div>
    <footer class="taquilla-pie"><button class="boton boton-hueco" id="taquilla-atras">Atrás</button><p class="total-movil" id="total-movil"></p><button class="boton boton-luz" id="taquilla-seguir">Continuar</button></footer>
  </div>
</dialog>`);

// Menú en el teléfono
const ham = $('#hamburguesa');
ham.addEventListener('click', () => {
  const abierto = document.body.classList.toggle('menu-abierto');
  ham.setAttribute('aria-expanded', abierto);
});
$('#menu').addEventListener('click', (e) => { if (e.target.closest('a, button')) document.body.classList.remove('menu-abierto'); });

// Barra transparente sobre el recorrido del inicio y sólida al bajar
const barra = $('#barra');
if (document.body.dataset.pagina === 'inicio') {
  const revisar = () => barra.classList.toggle('solida', scrollY > innerHeight * .5);
  addEventListener('scroll', revisar, { passive: true }); revisar();
}
