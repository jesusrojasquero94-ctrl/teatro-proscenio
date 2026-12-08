// Teatro Proscenio · temporada, calendario, plano por zonas y taquilla
import { TEATRO, ZONAS, OBRAS, ESCUELA, ABONOS, ESPACIOS } from './datos.js';
import qrcode from '../vendor/qrcode.mjs';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = (n) => '$' + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, '');
const wa = (texto) => `https://wa.me/${TEATRO.whatsapp}?text=${encodeURIComponent(texto)}`;

// Imágenes con respaldo: si la foto de Higgsfield aún no está, se dibuja un afiche con la paleta de la obra
function afiche({ src, titulo = '', sub = '', paleta = ['#1b0b10', '#5a1424', '#d8b46a'], alt = '', perezosa = true }) {
  return `<img src="${src}" alt="${esc(alt || titulo)}" ${perezosa ? 'loading="lazy"' : ''} data-titulo="${esc(titulo)}" data-sub="${esc(sub)}" data-estilo="--c1:${paleta[0]};--c2:${paleta[1]};--c3:${paleta[2]}">`;
}
document.addEventListener('error', (e) => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || img.dataset.titulo === undefined) return;
  const d = document.createElement('div');
  d.className = 'afiche-generado'; d.setAttribute('style', img.dataset.estilo); d.setAttribute('role', 'img'); d.setAttribute('aria-label', img.alt);
  d.innerHTML = `${img.dataset.titulo ? `<span>${esc(img.dataset.titulo)}</span>` : ''}${img.dataset.sub ? `<em>${esc(img.dataset.sub)}</em>` : ''}`;
  img.replaceWith(d);
}, true);

// Fechas
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
const fechaDe = (off) => { const d = new Date(hoy); d.setDate(d.getDate() + off); return d; };
const corta = (d) => `${DIAS[d.getDay()].slice(0, 3)} ${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`;
const larga = (d) => `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
const mayus = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const precio = (obra, zona) => Math.round(obra.base * zona.factor * 2) / 2;
const desde = (obra) => Math.min(...ZONAS.map((z) => precio(obra, z)));

// ---------- Plano SVG por zonas ----------
function planoSVG(activa = null, conDisponibles = null) {
  const zona = (id, d, tx, ty) => {
    const z = ZONAS.find((x) => x.id === id);
    const lleno = conDisponibles && conDisponibles[id] === 0;
    return `<path class="zona ${activa === id ? 'activa' : ''}" data-zona="${id}" d="${d}" fill="${lleno ? '#2a1a1e' : '#5a1424'}" stroke="#d8b46a" stroke-opacity=".5" stroke-width="1.5" tabindex="0" role="button" aria-label="${z.nombre}"/><text x="${tx}" y="${ty}">${z.nombre}</text>`;
  };
  return `<svg class="plano-svg" viewBox="0 0 400 380" aria-hidden="false" role="group" aria-label="Plano del teatro">
    <rect x="110" y="16" width="180" height="44" rx="6" fill="#2a1a12" stroke="#d8b46a" stroke-opacity=".6"/>
    <text x="200" y="43" style="font-size:12px;letter-spacing:.3em;fill:#d8b46a">ESCENARIO</text>
    ${zona('platea', 'M95 82 H305 L320 190 Q200 215 80 190 Z', 200, 146)}
    ${zona('platea-alta', 'M80 202 Q200 227 320 202 L332 268 Q200 296 68 268 Z', 200, 252)}
    ${zona('balcon', 'M58 288 Q200 318 342 288 L352 350 Q200 384 48 350 Z', 200, 338)}
    ${zona('palcos', 'M20 82 H62 L50 250 H14 Z M380 82 H338 L350 250 H386 Z', 38, 170)}
  </svg>`;
}

// ---------- Temporada ----------
const tipos = ['Todos', ...new Set(OBRAS.map((o) => o.tipo.split(' ')[0]))];
let filtroTipo = 'Todos';
function pintarFiltro() {
  $('#filtro-tipo').innerHTML = `<div class="formatos">${tipos.map((t) => `<button class="ficha" aria-pressed="${t === filtroTipo}" data-tipo="${t}">${t}</button>`).join('')}</div>`;
}
function pintarObras() {
  const lista = OBRAS.filter((o) => filtroTipo === 'Todos' || o.tipo.startsWith(filtroTipo));
  $('#lista-obras').innerHTML = lista.map((o) => `<article class="obra">
    <button class="afiche" data-abrir-taquilla="${o.id}" aria-label="Comprar entradas para ${esc(o.titulo)}">
      <span class="clasif">${o.edad}</span>
      ${afiche({ src: `img/temporada/${o.id}.webp`, titulo: o.titulo, sub: o.tipo, paleta: o.paleta, alt: `Afiche de ${o.titulo}` })}
    </button>
    <div>
      <p class="tipo">${esc(o.tipo)} · ${o.duracion} min</p>
      <h3>${esc(o.titulo)}</h3>
      <p class="compania">${esc(o.compania)} · ${esc(o.direccion)}</p>
      <p class="sinopsis">${esc(o.sinopsis)}</p>
      <div class="fechas">${o.fechas.slice(0, 5).map((f) => { const d = fechaDe(f); return `<button class="fecha" data-funcion="${o.id}|${f}">${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}<small>${DIAS[d.getDay()].slice(0, 3)} · ${o.hora.replace(' p. m.', ' pm')}</small></button>`; }).join('')}</div>
      <div class="pie-obra"><span class="desde">Desde <b>${usd(desde(o))}</b></span><button class="boton boton-luz" data-abrir-taquilla="${o.id}">Comprar entradas</button></div>
    </div>
  </article>`).join('');
}
$('#filtro-tipo').addEventListener('click', (e) => { const b = e.target.closest('[data-tipo]'); if (!b) return; filtroTipo = b.dataset.tipo; pintarFiltro(); pintarObras(); });

// ---------- Calendario (4 semanas desde el lunes de esta semana) ----------
const inicioCal = new Date(hoy); inicioCal.setDate(inicioCal.getDate() - ((inicioCal.getDay() + 6) % 7));
const funcionesDe = (d) => OBRAS.filter((o) => o.fechas.some((f) => +fechaDe(f) === +d)).map((o) => ({ o, off: Math.round((d - hoy) / 864e5) }));
let diaSel = null;
function pintarCalendario() {
  const dias = Array.from({ length: 28 }, (_, i) => { const d = new Date(inicioCal); d.setDate(d.getDate() + i); return d; });
  if (!diaSel) diaSel = dias.find((d) => d >= hoy && funcionesDe(d).length) || hoy;
  const nombreMes = [...new Set(dias.map((d) => mayus(MESES[d.getMonth()])))].join(' · ');
  $('#mes').innerHTML = `<p class="nombre-mes">${nombreMes} ${dias[27].getFullYear()}</p>` +
    ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map((d) => `<span class="cab">${d}</span>`).join('') +
    dias.map((d) => {
      const fs = d >= hoy ? funcionesDe(d) : [];
      return `<button class="dia ${fs.length ? 'con' : ''} ${+d === +hoy ? 'hoy' : ''}" ${fs.length ? '' : 'disabled'} aria-selected="${+d === +diaSel}" data-dia="${+d}" aria-label="${larga(d)}${fs.length ? `, ${fs.length} función${fs.length > 1 ? 'es' : ''}` : ''}">${d.getDate()}<span class="puntos">${fs.map(() => '<i></i>').join('')}</span></button>`;
    }).join('');
  const fs = funcionesDe(diaSel);
  $('#dia-detalle').innerHTML = `<h3>${mayus(larga(diaSel))}</h3>` + (fs.length ? fs.map(({ o, off }) => `<div class="funcion">
    <div class="mini-afiche">${afiche({ src: `img/temporada/${o.id}.webp`, paleta: o.paleta, alt: '' })}</div>
    <div class="txt"><b>${esc(o.titulo)}</b><small>${o.hora} · ${esc(o.tipo)} · desde ${usd(desde(o))}</small></div>
    <button class="boton boton-luz" data-funcion="${o.id}|${off}">Comprar</button></div>`).join('') : '<p class="nota">No hay funciones este día.</p>');
}
$('#mes').addEventListener('click', (e) => { const b = e.target.closest('[data-dia]'); if (!b || b.disabled) return; diaSel = new Date(+b.dataset.dia); pintarCalendario(); });

// ---------- La sala ----------
const destacada = OBRAS.find((o) => o.destacada);
function pintarSala(activa = null) {
  $('#plano-grande').innerHTML = planoSVG(activa);
  $('#zonas-lista').innerHTML = ZONAS.map((z) => `<li><button data-zona="${z.id}" aria-pressed="${activa === z.id}"><span><b>${z.nombre}</b><small>${esc(z.detalle)}</small></span><span class="precio">desde ${usd(Math.min(...OBRAS.map((o) => precio(o, z))))}</span></button></li>`).join('');
}
$('#sala').addEventListener('click', (e) => { const z = e.target.closest('[data-zona]'); if (z) pintarSala(z.dataset.zona); });
$('#sala').addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.zona) { e.preventDefault(); pintarSala(e.target.dataset.zona); } });

// ---------- Abonos, escuela, alquiler ----------
$('#lista-abonos').innerHTML = ABONOS.map((a) => `<article class="plan ${a.destacado ? 'destacado' : ''}">
  <h3>${esc(a.nombre)}</h3><p class="precio">${esc(a.precio)}</p><ul>${a.puntos.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  <a class="boton ${a.destacado ? 'boton-luz' : 'boton-hueco'}" href="${wa(`Hola, quiero el ${a.nombre} del Teatro Proscenio.`)}" target="_blank" rel="noopener">Lo quiero</a></article>`).join('');
$('#lista-cursos').innerHTML = ESCUELA.map((c) => `<article class="curso"><div><h3>${esc(c.titulo)}</h3><p>${esc(c.detalle)}</p></div>
  <span class="precio">${esc(c.precio)}</span><a class="boton boton-hueco" href="${wa(`Hola, quiero inscribirme en ${c.titulo} de la Escuela Proscenio.`)}" target="_blank" rel="noopener">Inscribirme</a></article>`).join('');
$('#lista-espacios').innerHTML = ESPACIOS.map((s) => `<article class="espacio">${afiche({ src: `img/espacios/${s.id}.webp`, alt: s.nombre })}
  <div class="info"><h3>${esc(s.nombre)}</h3><p>${esc(s.detalle)}</p></div></article>`).join('');
$('#sel-espacio').innerHTML = ESPACIOS.map((s) => `<option>${esc(s.nombre)}</option>`).join('');
$('#form-alquiler').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  open(wa(`Hola, quiero cotizar el alquiler del Teatro Proscenio.\nNombre: ${f.get('nombre')}\nEspacio: ${f.get('espacio')}\nFecha: ${f.get('fecha')}\nAsistentes: ${f.get('personas')}`), '_blank', 'noopener');
});
$('#direccion').textContent = `${TEATRO.direccion} · ${TEATRO.ciudad}`;
$('#horario').textContent = TEATRO.taquilla;
$('#whatsapp-general').href = wa('Hola, tengo una pregunta sobre el Teatro Proscenio.');
$('#estreno-titulo').textContent = destacada.titulo;
$('#estreno-bajada').textContent = `${destacada.tipo} · ${destacada.compania} · próxima función ${larga(fechaDe(destacada.fechas.find((f) => f >= 0)))}, ${destacada.hora}`;

const barraSup = $('#barra');
const revisarBarra = () => barraSup.classList.toggle('solida', scrollY > innerHeight * .5);
addEventListener('scroll', revisarBarra, { passive: true }); revisarBarra();

// ---------- Taquilla ----------
const dlg = $('#taquilla');
const TIPOS = [{ id: 'adulto', nombre: 'Adulto', factor: 1 }, { id: 'nino', nombre: 'Niño o estudiante', factor: .7 }, { id: 'mayor', nombre: '3.ª edad', factor: .7 }];
const NOMBRES = ['Elige la función', 'Zona y entradas', 'Datos y pago', '¡Nos vemos en el teatro!'];
let T;
const nuevo = () => ({ paso: 0, obra: null, off: null, zona: null, cant: { adulto: 2, nino: 0, mayor: 0 }, datos: {}, metodo: 'pagomovil', codigo: null });
const total = () => Object.values(T.cant).reduce((a, b) => a + b, 0);

function abrir(arg) {
  T = nuevo();
  if (arg) {
    const [id, off] = arg.split('|');
    T.obra = OBRAS.find((o) => o.id === id) || null;
    if (off !== undefined) { T.off = +off; T.paso = 1; }
  }
  pintarPaso(); dlg.showModal(); document.documentElement.style.overflow = 'hidden';
}
dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
$('#taquilla-cerrar').addEventListener('click', () => dlg.close());
document.addEventListener('click', (e) => {
  if (dlg.contains(e.target)) return;
  const a = e.target.closest('[data-abrir-taquilla]'); if (a) return abrir(a.dataset.abrirTaquilla || null);
  const f = e.target.closest('[data-funcion]'); if (f) abrir(f.dataset.funcion);
});

// Disponibilidad de muestra por función, siempre igual para la misma función
function disponibles() {
  let s = [...`${T.obra.id}${T.off}`].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 11);
  const azar = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  return Object.fromEntries(ZONAS.map((z) => [z.id, z.id === 'palcos' && azar() < .25 ? 0 : Math.floor(z.total * (.08 + azar() * .4))]));
}
function asignar() {
  if (!T.zona || !total()) return '';
  let s = [...`${T.obra.id}${T.off}${T.zona}`].reduce((a, c) => (a * 17 + c.charCodeAt(0)) >>> 0, 3);
  const azar = (n) => ((s = (s * 1664525 + 1013904223) >>> 0) % n);
  const n = total();
  if (T.zona === 'palcos') return `Palco ${1 + azar(6)} ${azar(2) ? 'derecho' : 'izquierdo'}, puestos ${n > 1 ? `1 al ${n}` : '1'}`;
  const filas = { platea: 'ABCDEFGHIJKL', 'platea-alta': 'MNOPQRS', balcon: 'TUVWXY' }[T.zona];
  const fila = filas[azar(filas.length)];
  const ini = 6 + azar(10);
  return `Fila ${fila}, butacas ${n > 1 ? `${ini} a ${ini + n - 1}` : ini}`;
}
function cuentas() {
  const lineas = [];
  if (T.obra && T.zona) {
    const z = ZONAS.find((x) => x.id === T.zona), base = precio(T.obra, z);
    for (const t of TIPOS) if (T.cant[t.id]) lineas.push([`${T.cant[t.id]} × ${t.nombre} · ${z.nombre}`, T.cant[t.id] * Math.round(base * t.factor * 2) / 2]);
    lineas.push(['Cargo por servicio', total() * .75]);
  }
  return { lineas, total: lineas.reduce((a, [, v]) => a + v, 0) };
}
function pintarResumen() {
  const o = T.obra, { lineas, total: tot } = cuentas();
  $('#resumen').innerHTML = o ? `<div class="mini"><div class="afiche">${afiche({ src: `img/temporada/${o.id}.webp`, paleta: o.paleta, perezosa: false })}</div>
    <div><h3>${esc(o.titulo)}</h3><p style="margin:0;color:var(--tenue)">${esc(o.tipo)} · ${o.duracion} min</p></div></div>
    ${T.off !== null ? `<div class="linea"><span>${mayus(larga(fechaDe(T.off)))}</span><b>${o.hora}</b></div>` : ''}
    ${T.zona && total() ? `<div class="linea"><span>Ubicación</span><b style="text-align:right">${asignar()}</b></div>` : ''}
    <div style="margin-top:10px">${lineas.map(([n, v]) => `<div class="linea"><span>${esc(n)}</span><span>${usd(v)}</span></div>`).join('')}</div>
    ${tot ? `<div class="linea total"><span>Total</span><span>${usd(tot)}</span></div>` : ''}` : '<p style="color:var(--tenue)">Elige una obra para empezar.</p>';
  $('#total-movil').textContent = tot ? `Total ${usd(tot)}` : '';
}
function pintarPaso() {
  $('#taquilla-titulo').textContent = NOMBRES[T.paso];
  $('#taquilla-paso-nombre').textContent = `Paso ${T.paso + 1} de 4`;
  $$('#pasos li').forEach((li, i) => { li.className = i < T.paso ? 'hecho' : i === T.paso ? 'actual' : ''; });
  const c = $('#taquilla-contenido'); c.onclick = null;
  [pasoFuncion, pasoZona, pasoPago, pasoListo][T.paso](c);
  $('#taquilla-atras').style.visibility = T.paso === 0 || T.paso === 3 ? 'hidden' : 'visible';
  $('#taquilla-seguir').style.display = T.paso === 3 ? 'none' : '';
  c.scrollTop = 0; actualizar();
}
function actualizar() {
  pintarResumen();
  const ok = [() => T.obra && T.off !== null, () => T.zona && total() > 0, () => $('#form-pago')?.checkValidity()][T.paso]?.() ?? false;
  const b = $('#taquilla-seguir');
  b.disabled = !ok;
  b.textContent = T.paso === 2 ? `Pagar ${usd(cuentas().total)}` : 'Continuar';
}
$('#taquilla-seguir').addEventListener('click', () => {
  if (T.paso === 2) { T.datos = Object.fromEntries(new FormData($('#form-pago'))); T.codigo = codigo(); T.ubicacion = asignar(); }
  T.paso = Math.min(3, T.paso + 1); pintarPaso();
});
$('#taquilla-atras').addEventListener('click', () => { T.paso = Math.max(0, T.paso - 1); pintarPaso(); });

function pasoFuncion(c) {
  c.innerHTML = `<p class="subtitulo">Obra</p>
    <div class="elige-obra">${OBRAS.map((o) => `<button data-obra="${o.id}" aria-pressed="${T.obra?.id === o.id}">
      <div class="mini-afiche">${afiche({ src: `img/temporada/${o.id}.webp`, paleta: o.paleta })}</div>
      <span><b>${esc(o.titulo)}</b><br><small style="color:var(--tenue)">${esc(o.tipo)} · ${o.hora} · desde ${usd(desde(o))}</small></span></button>`).join('')}</div>
    ${T.obra ? `<p class="subtitulo">Fecha</p><div class="fechas-taquilla">${T.obra.fechas.map((f) => `<button class="ficha" aria-pressed="${T.off === f}" data-off="${f}">${corta(fechaDe(f))}<small>${T.obra.hora}</small></button>`).join('')}</div>` : ''}`;
  c.onclick = (e) => {
    const o = e.target.closest('[data-obra]'); if (o) { T.obra = OBRAS.find((x) => x.id === o.dataset.obra); T.off = null; T.zona = null; pasoFuncion(c); actualizar(); return; }
    const f = e.target.closest('[data-off]'); if (f) { T.off = +f.dataset.off; pasoFuncion(c); actualizar(); }
  };
}
function pasoZona(c) {
  const disp = disponibles();
  if (T.zona && disp[T.zona] === 0) T.zona = null;
  const pintar = () => {
    c.innerHTML = `<div class="zonas-taquilla">
      <div><p class="subtitulo">Toca una zona</p>${planoSVG(T.zona, disp)}</div>
      <div><p class="subtitulo">Zona</p><div class="elige-zona">${ZONAS.map((z) => `<button data-zona="${z.id}" aria-pressed="${T.zona === z.id}" ${disp[z.id] ? '' : 'disabled'}>
        <span><b>${z.nombre}</b><small>${disp[z.id] ? `Quedan ${disp[z.id]}` : 'Agotada'}</small></span><span class="precio">${usd(precio(T.obra, z))}</span></button>`).join('')}</div>
      <p class="subtitulo">Entradas</p>
      ${TIPOS.map((t) => `<div class="cantidad"><div><b>${t.nombre}</b><small>${t.factor < 1 ? '30 % de descuento' : 'Precio completo'}</small></div>
        <div class="paso-num"><button data-menos="${t.id}" aria-label="Quitar ${t.nombre}">−</button><output>${T.cant[t.id]}</output><button data-mas="${t.id}" aria-label="Agregar ${t.nombre}">+</button></div></div>`).join('')}
      ${T.zona && total() ? `<p class="asignadas">Te asignamos las mejores disponibles: <b>${asignar()}</b>. Juntas, como pediste.</p>` : '<p class="aviso">Elige una zona en el plano o en la lista.</p>'}
      </div></div>`;
  };
  pintar();
  c.onclick = (e) => {
    const z = e.target.closest('[data-zona]'), mas = e.target.closest('[data-mas]'), menos = e.target.closest('[data-menos]');
    if (z && disp[z.dataset.zona]) T.zona = z.dataset.zona;
    else if (mas && total() < 8 && total() < (disp[T.zona] ?? 8)) T.cant[mas.dataset.mas]++;
    else if (menos && T.cant[menos.dataset.menos] > 0) T.cant[menos.dataset.menos]--;
    else return;
    pintar(); actualizar();
  };
}
const METODOS = {
  pagomovil: { n: 'Pago Móvil', d: 'En bolívares a tasa BCV del día', i: 'En la versión real aquí aparecen los datos de Pago Móvil del teatro y la referencia se valida sola.' },
  zelle: { n: 'Zelle', d: 'En dólares', i: 'En la versión real aquí aparece el correo Zelle del teatro.' },
  tarjeta: { n: 'Tarjeta', d: 'Débito o crédito', i: 'En la versión real se abre la pasarela de pago del teatro. Este sitio no guarda datos de tarjetas.' },
  taquilla: { n: 'Apartar', d: 'Pagas en taquilla', i: 'Tus puestos quedan apartados hasta 24 horas antes de la función.' },
};
function pasoPago(c) {
  const d = T.datos;
  c.innerHTML = `<form id="form-pago" autocomplete="on">
    <p class="subtitulo">Tus datos</p>
    <div class="campos">
      <label class="campo ancho">Nombre y apellido<input name="nombre" required autocomplete="name" value="${esc(d.nombre || '')}"></label>
      <label class="campo">Cédula<input name="cedula" required pattern="[VEve]?-?[0-9.]{6,11}" placeholder="V-12345678" value="${esc(d.cedula || '')}"></label>
      <label class="campo">Teléfono (WhatsApp)<input name="telefono" required type="tel" autocomplete="tel" placeholder="0414 123 4567" value="${esc(d.telefono || '')}"></label>
      <label class="campo ancho">Correo<input name="correo" type="email" autocomplete="email" placeholder="opcional" value="${esc(d.correo || '')}"></label>
    </div>
    <p class="subtitulo">¿Cómo pagas?</p>
    <div class="metodos">${Object.entries(METODOS).map(([k, m]) => `<label class="metodo"><input type="radio" name="metodo" value="${k}" ${T.metodo === k ? 'checked' : ''}><span><b>${m.n}</b><small>${m.d}</small></span></label>`).join('')}</div>
    <p class="instruccion" id="instruccion">${METODOS[T.metodo].i}</p>
    <p class="instruccion"><b>Demo:</b> no se cobra nada. Al pagar verás tu entrada con QR.</p></form>`;
  const f = $('#form-pago');
  f.addEventListener('input', () => { T.metodo = f.metodo.value; $('#instruccion').textContent = METODOS[T.metodo].i; actualizar(); });
  f.addEventListener('submit', (e) => { e.preventDefault(); if (f.checkValidity()) $('#taquilla-seguir').click(); });
}
function codigo() {
  const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return 'PROS-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => a[b % a.length]).join('');
}
function pasoListo(c) {
  const o = T.obra, d = fechaDe(T.off), z = ZONAS.find((x) => x.id === T.zona);
  const qr = qrcode(0, 'M');
  qr.addData(`PROSCENIO|${T.codigo}|${o.id}|${d.toISOString().slice(0, 10)}|${T.zona}|${T.ubicacion}|${total()}`); qr.make();
  const texto = `Hola Teatro Proscenio 🎭 Esta es mi compra:\n${o.titulo}\n${larga(d)}, ${o.hora}\n${z.nombre}: ${T.ubicacion}\nEntradas: ${total()} · Total ${usd(cuentas().total)} · ${METODOS[T.metodo].n}\nCódigo: ${T.codigo}\nA nombre de: ${T.datos.nombre}`;
  c.innerHTML = `<p class="confeti">✓ Compra confirmada (demo). Te enviamos las entradas por WhatsApp.</p>
    <div class="boleto"><div class="cuerpo">
      <p class="antetitulo" style="color:#8a1022">Teatro Proscenio · ${z.nombre}</p>
      <h3>${esc(o.titulo)}</h3>
      <dl><div><dt>Fecha</dt><dd>${mayus(corta(d))}</dd></div><div><dt>Hora</dt><dd>${o.hora}</dd></div><div><dt>Entradas</dt><dd>${total()}</dd></div>
      <div style="grid-column:1/-1"><dt>Ubicación</dt><dd>${esc(T.ubicacion)}</dd></div><div><dt>A nombre de</dt><dd>${esc(T.datos.nombre.split(' ')[0])}</dd></div></dl>
      <p style="margin:14px 0 0;font-size:13px;color:#6c6555">Puertas abren 45 minutos antes. Estacionamiento incluido.</p>
    </div><div class="qr"><img src="${qr.createDataURL(4, 8)}" alt="Código QR de la entrada ${T.codigo}"><span class="codigo">${T.codigo}</span>Muéstralo en la puerta</div></div>
    <div class="listo-acciones">
      <a class="boton boton-luz" href="${wa(texto)}" target="_blank" rel="noopener">Enviar por WhatsApp</a>
      <button class="boton boton-hueco" id="btn-ics">Agregar al calendario</button>
      <button class="boton boton-hueco" onclick="print()">Imprimir</button>
      <button class="boton boton-hueco" id="btn-otra">Comprar otra</button></div>`;
  $('#btn-otra').onclick = () => { T = nuevo(); pintarPaso(); };
  $('#btn-ics').onclick = () => {
    const [hm, ap] = o.hora.split(' '); let [h, m] = hm.split(':').map(Number); if (ap.startsWith('p') && h !== 12) h += 12;
    const ini = new Date(d); ini.setHours(h, m); const fin = new Date(ini.getTime() + o.duracion * 6e4);
    const f = (x) => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Teatro Proscenio//ES', 'BEGIN:VEVENT', `UID:${T.codigo}@proscenio`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(ini)}`, `DTEND:${f(fin)}`, `SUMMARY:${o.titulo} · Teatro Proscenio`, `LOCATION:${TEATRO.direccion}, ${TEATRO.ciudad}`, `DESCRIPTION:${z.nombre} · ${T.ubicacion} · Código ${T.codigo}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = `proscenio-${T.codigo}.ics`; a.click();
  };
}

// Arranque
pintarFiltro(); pintarObras(); pintarCalendario(); pintarSala();
(document.fonts?.ready || Promise.resolve()).then(() => import('./escena.js')).then(({ iniciarRecorrido }) => {
  iniciarRecorrido({ seccion: $('#recorrido'), lienzo: $('#escena'), imagenEscenario: 'img/escenario.webp' });
}).catch((e) => { console.warn('Recorrido 3D no disponible', e); document.body.classList.add('sin-3d'); });
