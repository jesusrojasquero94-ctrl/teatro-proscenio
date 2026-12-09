// Teatro Proscenio · taquilla compartida por todas las páginas (función, zona, pago y entrada con QR)
import { TEATRO, ZONAS, OBRAS, PLANOS, FOTOS, img } from './datos.js';
import * as vivo from './vivo.js';
import { $, $$, esc, usd, wa, foto } from './comun.js';
import qrcode from '../vendor/qrcode.mjs';

// Fechas
export const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
export const fechaDe = (off) => { const d = new Date(hoy); d.setDate(d.getDate() + off); return d; };
export const corta = (d) => `${DIAS[d.getDay()].slice(0, 3)} ${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`;
export const larga = (d) => `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
export const mayus = (t) => t.charAt(0).toUpperCase() + t.slice(1);
export const precio = (obra, zona) => Math.round(obra.base * zona.factor * 2) / 2;
export const desde = (obra) => Math.min(...ZONAS.map((z) => precio(obra, z)));

// ---------- Plano SVG por zonas ----------
export function planoSVG(activa = null, conDisponibles = null) {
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


// ---------- Taquilla ----------
const dlg = $('#taquilla');
const TIPOS = [{ id: 'adulto', nombre: 'Adulto', factor: 1 }, { id: 'nino', nombre: 'Niño o estudiante', factor: .7 }, { id: 'mayor', nombre: '3.ª edad', factor: .7 }];
const NOMBRES = ['Elige la función', 'Zona y entradas', 'Datos y pago', '¡Nos vemos en el teatro!'];
let T;
const nuevo = () => ({ paso: 0, obra: null, off: null, zona: null, cant: { adulto: 2, nino: 0, mayor: 0 }, puestos: new Set(), datos: {}, metodo: 'pagomovil', codigo: null });
const total = () => Object.values(T.cant).reduce((a, b) => a + b, 0);

export function abrir(arg) {
  T = nuevo();
  if (arg) {
    const [id, off] = arg.split('|');
    T.obra = OBRAS.find((o) => o.id === id) || null;
    if (off !== undefined) { T.off = +off; T.paso = 1; }
  }
  pintarPaso(); dlg.showModal(); document.documentElement.style.overflow = 'hidden';
}
dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; vivo.pausar(); if (T?.sala && T.paso < 3) vivo.apartar(T.sala, []); clearInterval(T?.relojApartado); });
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
$('#taquilla-cerrar').addEventListener('click', () => dlg.close());
document.addEventListener('click', (e) => {
  if (dlg.contains(e.target)) return;
  const a = e.target.closest('[data-abrir-taquilla]'); if (a) return abrir(a.dataset.abrirTaquilla || null);
  const f = e.target.closest('[data-funcion]'); if (f) abrir(f.dataset.funcion);
});

// Butacas en vivo por función y zona
const salaDe = (zonaId) => vivo.sala(`${T.obra.id}|${T.off}|${zonaId}`, PLANOS[zonaId]);
function disponibles() { return Object.fromEntries(ZONAS.map((z) => [z.id, vivo.libres(salaDe(z.id))])); }
const nombrePuesto = (id) => T.zona === 'palcos' ? `Palco ${'ABCDEFGHIJKL'.indexOf(id[0]) + 1}, puesto ${id.slice(1)}` : id;
const ordenar = (set) => [...set].sort((a, b) => a[0].localeCompare(b[0]) || a.slice(1) - b.slice(1));
function asignar() {
  if (!T.zona || !T.puestos.size) return '';
  const o = ordenar(T.puestos);
  if (T.zona === 'palcos') {
    const pal = [...new Set(o.map((id) => id[0]))];
    return pal.map((p) => `Palco ${'ABCDEFGHIJKL'.indexOf(p) + 1}, puesto${o.filter((id) => id[0] === p).length > 1 ? 's' : ''} ${o.filter((id) => id[0] === p).map((id) => id.slice(1)).join(', ')}`).join(' · ');
  }
  const filas = [...new Set(o.map((id) => id[0]))];
  return filas.map((f) => `Fila ${f}, butaca${o.filter((id) => id[0] === f).length > 1 ? 's' : ''} ${o.filter((id) => id[0] === f).map((id) => id.slice(1)).join(', ')}`).join(' · ');
}
// las mejores juntas: lo más centrado y adelante posible
function mejores(s, n) {
  const pl = s.plano, centro = (pl.porFila + 1) / 2;
  let mejor = null, nota = Infinity;
  pl.filas.forEach((f, fi) => {
    for (let i = 1; i + n - 1 <= pl.porFila; i++) {
      const ids = Array.from({ length: n }, (_, k) => f + (i + k));
      if (ids.some((id) => s.ocupadas.has(id) || s.ajenas.has(id) || s.eligiendo.has(id))) continue;
      if (pl.pasillos.some((p) => p > i - 1 && p < i + n - 1)) continue;
      const v = Math.abs(i + (n - 1) / 2 - centro) * 1.2 + fi * (pl.palcos ? 0.5 : 1.6);
      if (v < nota) { nota = v; mejor = ids; }
    }
  });
  return mejor || [];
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
  $('#resumen').innerHTML = o ? `<div class="mini"><div class="afiche">${foto({ archivo: o.foto, ancho: 360, paleta: o.paleta, perezosa: false })}</div>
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
  c.classList.remove('cambia'); void c.offsetWidth; c.classList.add('cambia');
  $('#taquilla-atras').style.visibility = T.paso === 0 || T.paso === 3 ? 'hidden' : 'visible';
  $('#taquilla-seguir').style.display = T.paso === 3 ? 'none' : '';
  c.scrollTop = 0; actualizar();
}
function actualizar() {
  pintarResumen();
  const ok = [() => T.obra && T.off !== null, () => T.zona && total() > 0 && T.puestos.size === total(), () => $('#form-pago')?.checkValidity()][T.paso]?.() ?? false;
  const b = $('#taquilla-seguir');
  b.disabled = !ok;
  b.textContent = T.paso === 2 ? `Pagar ${usd(cuentas().total)}` : 'Continuar';
}
$('#taquilla-seguir').addEventListener('click', () => {
  if (T.paso === 2) { T.datos = Object.fromEntries(new FormData($('#form-pago'))); T.codigo = codigo(); T.ubicacion = asignar(); if (T.sala) vivo.confirmar(T.sala); clearInterval(T.relojApartado); }
  if (T.paso === 1) vivo.pausar();
  T.paso = Math.min(3, T.paso + 1); pintarPaso();
});
$('#taquilla-atras').addEventListener('click', () => { if (T.paso === 1) vivo.pausar(); T.paso = Math.max(0, T.paso - 1); pintarPaso(); });

function pasoFuncion(c) {
  c.innerHTML = `<p class="subtitulo">Obra</p>
    <div class="elige-obra">${OBRAS.map((o) => `<button data-obra="${o.id}" aria-pressed="${T.obra?.id === o.id}">
      <div class="mini-afiche">${foto({ archivo: o.foto, ancho: 360, paleta: o.paleta })}</div>
      <span><b>${esc(o.titulo)}</b><br><small style="color:var(--tenue)">${esc(o.tipo)} · ${o.hora} · desde ${usd(desde(o))}</small></span></button>`).join('')}</div>
    ${T.obra ? `<p class="subtitulo">Fecha</p><div class="fechas-taquilla">${T.obra.fechas.map((f) => `<button class="ficha" aria-pressed="${T.off === f}" data-off="${f}">${corta(fechaDe(f))}<small>${T.obra.hora}</small></button>`).join('')}</div>` : ''}`;
  c.onclick = (e) => {
    const o = e.target.closest('[data-obra]'); if (o) { T.obra = OBRAS.find((x) => x.id === o.dataset.obra); T.off = null; T.zona = null; pasoFuncion(c); actualizar(); return; }
    const f = e.target.closest('[data-off]'); if (f) { T.off = +f.dataset.off; pasoFuncion(c); actualizar(); }
  };
}
function vistaZona(id) {
  const pl = PLANOS[T.zona], imagen = img(T.obra.foto, 900);
  if (T.zona === 'palcos') {
    const p = 'ABCDEFGHIJKL'.indexOf(id[0]), izq = p % 2 === 0;
    const fila = String.fromCharCode(65 + Math.floor(p / 2));
    return vivo.vista(fila + (izq ? 1 : 18), PLANOS.platea, imagen, `el palco ${p + 1} (${izq ? 'izquierdo' : 'derecho'})`);
  }
  if (T.zona === 'balcon') return vivo.vista('L' + Math.round(+id.slice(1) * 18 / 12), PLANOS.platea, imagen, `el balcón, fila ${id[0]}`);
  if (T.zona === 'platea-alta') return vivo.vista(String.fromCharCode(72 + Math.min(4, 'MNOPQRS'.indexOf(id[0]))) + Math.round(+id.slice(1) * 18 / 20), PLANOS.platea, imagen, `${id} (platea alta)`);
  return vivo.vista(id, pl, imagen);
}
function pasoZona(c) {
  const disp = disponibles();
  if (T.zona && disp[T.zona] === 0) T.zona = null;
  const s = T.zona ? salaDe(T.zona) : null;
  if (s && T.sala !== s) { if (T.sala) vivo.apartar(T.sala, []); T.puestos = new Set(); T.apartadoHasta = 0; }
  T.sala = s;
  if (s) for (const id of T.puestos) if (s.ocupadas.has(id) || s.ajenas.has(id)) T.puestos.delete(id);
  const estado = (id) => s.ocupadas.has(id) ? 'ocupada' : (s.ajenas.has(id) || s.eligiendo.has(id)) ? 'apartada' : '';
  const mapa = () => {
    const pl = PLANOS[T.zona];
    if (pl.palcos) return `<div class="palcos-mapa">${pl.filas.map((f, i) => `<div class="palco ${i % 2 ? 'der' : 'izq'}"><b>Palco ${i + 1}</b>${Array.from({ length: 4 }, (_, k) => { const id = f + (k + 1), e = estado(id); return `<button class="butaca ${e}" data-puesto="${id}" aria-label="Palco ${i + 1}, puesto ${k + 1}${e ? ', no disponible' : ''}" aria-pressed="${T.puestos.has(id)}" ${e ? 'disabled' : ''}>${k + 1}</button>`; }).join('')}</div>`).join('')}</div>`;
    return `<div class="plano"><div class="pantalla escenario-borde">ESCENARIO</div><div class="filas">${pl.filas.map((f) => `<div class="fila"><b>${f}</b>${Array.from({ length: pl.porFila }, (_, i) => {
      const id = f + (i + 1), e = estado(id), hueco = pl.pasillos.includes(i) ? '<span class="hueco"></span>' : '';
      return `${hueco}<button class="butaca ${e}" data-puesto="${id}" aria-label="Butaca ${id}${e ? ', no disponible' : ''}" aria-pressed="${T.puestos.has(id)}" ${e ? 'disabled' : ''}>${id}</button>`;
    }).join('')}<b>${f}</b></div>`).join('')}</div></div>`;
  };
  const pintar = () => {
    const d = disponibles();
    c.innerHTML = `<div class="zonas-taquilla">
      <div><p class="subtitulo">Toca una zona</p>${planoSVG(T.zona, d)}</div>
      <div><p class="subtitulo">Zona</p><div class="elige-zona">${ZONAS.map((z) => `<button data-zona="${z.id}" aria-pressed="${T.zona === z.id}" ${d[z.id] ? '' : 'disabled'}>
        <span><b>${z.nombre}</b><small>${d[z.id] ? `Quedan ${d[z.id]}` : 'Agotada'}</small></span><span class="precio">${usd(precio(T.obra, z))}</span></button>`).join('')}</div>
      <p class="subtitulo">Entradas</p>
      ${TIPOS.map((t) => `<div class="cantidad"><div><b>${t.nombre}</b><small>${t.factor < 1 ? '30 % de descuento' : 'Precio completo'}</small></div>
        <div class="paso-num"><button data-menos="${t.id}" aria-label="Quitar ${t.nombre}">−</button><output>${T.cant[t.id]}</output><button data-mas="${t.id}" aria-label="Agregar ${t.nombre}">+</button></div></div>`).join('')}
      </div></div>
    ${T.zona ? `<div class="vivo-barra" aria-live="polite"><span class="vivo-punto"></span><b>En vivo</b><span id="vivo-libres"></span><span id="vivo-evento" class="vivo-evento"></span></div>
    <div class="butacas-dos"><div><p class="subtitulo">Elige tus puestos en ${ZONAS.find((z) => z.id === T.zona).nombre.toLowerCase()} <button class="enlace-mejores" data-mejores>Elegir los mejores por mí</button></p>${mapa()}
      <div class="leyenda"><span><i style="background:#3a2a30"></i>Libre</span><span><i style="background:var(--luz)"></i>Tuyo</span><span><i class="i-apartada"></i>Alguien lo está eligiendo</span><span><i style="background:#1a1012;outline:1px solid #333"></i>Vendido</span></div></div>
      <div class="vista-caja" id="vista-caja">${vistaZona([...T.puestos].pop() || mejores(s, 1)[0] || PLANOS[T.zona].filas[0] + '1')}</div></div>
    <p class="aviso" id="aviso-puestos"></p><p class="apartado" id="apartado" hidden></p>` : '<p class="aviso">Elige una zona en el plano o en la lista.</p>'}`;
    if (T.zona) { const pl = $('.plano', c); if (pl) pl.scrollLeft = (pl.scrollWidth - pl.clientWidth) / 2; refrescar(); }
  };
  const refrescar = () => {
    if (!s) return;
    $$('[data-puesto]', c).forEach((b) => { const id = b.dataset.puesto, e = estado(id); b.classList.toggle('ocupada', e === 'ocupada'); b.classList.toggle('apartada', e === 'apartada'); b.disabled = !!e && !T.puestos.has(id); b.setAttribute('aria-pressed', T.puestos.has(id)); });
    const enProceso = s.eligiendo.size + s.ajenas.size;
    const l = $('#vivo-libres'); if (l) l.textContent = `${vivo.libres(s)} de ${s.total} libres en esta zona · ${enProceso ? `${enProceso} puesto${enProceso > 1 ? 's' : ''} en proceso de compra` : 'nadie más eligiendo ahora'}`;
    const falta = total() - T.puestos.size, a = $('#aviso-puestos');
    if (a) a.textContent = !total() ? 'Agrega al menos una entrada.' : falta > 0 ? `Te falta${falta > 1 ? 'n' : ''} ${falta} puesto${falta > 1 ? 's' : ''} por elegir.` : falta < 0 ? 'Tienes más puestos que entradas.' : '¡Listo! Tus puestos quedan apartados mientras pagas.';
    reloj();
  };
  const reloj = () => {
    const p = $('#apartado'); if (!p) return;
    if (!T.puestos.size) { p.hidden = true; return; }
    T.apartadoHasta ||= Date.now() + 10 * 60000;
    const r = Math.max(0, T.apartadoHasta - Date.now());
    p.hidden = false;
    p.innerHTML = `<b>${asignar()}</b> apartado${T.puestos.size > 1 ? 's' : ''} para ti por <b>${Math.floor(r / 60000)}:${String(Math.floor(r / 1000) % 60).padStart(2, '0')}</b>. Nadie más los puede tomar.`;
  };
  clearInterval(T.relojApartado); T.relojApartado = setInterval(reloj, 1000);
  T.quitarOyente?.();
  if (s) {
    vivo.apartar(s, T.puestos);
    T.quitarOyente = vivo.escuchar(s, (ev) => {
      if (!c.isConnected || T.paso !== 1) return;
      refrescar();
      ev.ids.forEach((id) => { const b = c.querySelector(`[data-puesto="${id}"]`); if (b) { b.classList.remove('destello'); void b.offsetWidth; b.classList.add('destello'); } });
      const r = T.zona === 'palcos' ? ev.ids.map(nombrePuesto).join(', ') : vivo.rango(ev.ids);
      const txt = ev.tipo === 'compra' ? `${ev.quien === 'Otra pestaña' ? 'Otra pestaña' : `Alguien en ${ev.quien}`} compró ${r}` : ev.tipo === 'mira' ? `Alguien está eligiendo ${r}` : ev.tipo === 'suelta' ? `Se liberó ${r}` : `Otra pestaña apartó ${r}`;
      const el = $('#vivo-evento'); if (el) { el.textContent = txt; el.classList.remove('entra'); void el.offsetWidth; el.classList.add('entra'); }
    });
    vivo.animar(s);
  }
  pintar();
  c.onmouseover = (e) => { const b = e.target.closest('[data-puesto]:not(:disabled)'); if (b) $('#vista-caja').innerHTML = vistaZona(b.dataset.puesto); };
  c.onclick = (e) => {
    const z = e.target.closest('[data-zona]'), mas = e.target.closest('[data-mas]'), menos = e.target.closest('[data-menos]'), p = e.target.closest('[data-puesto]'), m = e.target.closest('[data-mejores]');
    if (z && disponibles()[z.dataset.zona]) { if (T.zona !== z.dataset.zona) { T.zona = z.dataset.zona; return pasoZona(c), actualizar(); } return; }
    if (mas && total() < 8) { T.cant[mas.dataset.mas]++; $$('.paso-num output', c).forEach((o, i) => { o.textContent = T.cant[TIPOS[i].id]; }); }
    else if (menos && T.cant[menos.dataset.menos] > 0) { T.cant[menos.dataset.menos]--; while (T.puestos.size > total()) T.puestos.delete([...T.puestos].pop()); $$('.paso-num output', c).forEach((o, i) => { o.textContent = T.cant[TIPOS[i].id]; }); }
    else if (p && s) { const id = p.dataset.puesto; if (T.puestos.has(id)) T.puestos.delete(id); else { if (estado(id)) return; if (T.puestos.size >= total()) T.cant.adulto++; T.puestos.add(id); $$('.paso-num output', c).forEach((o, i) => { o.textContent = T.cant[TIPOS[i].id]; }); } $('#vista-caja').innerHTML = vistaZona(id); }
    else if (m && s) { T.puestos = new Set(mejores(s, total())); if (T.puestos.size) $('#vista-caja').innerHTML = vistaZona([...T.puestos][0]); }
    else return;
    if (!T.puestos.size) T.apartadoHasta = 0;
    if (s) vivo.apartar(s, T.puestos);
    refrescar(); actualizar();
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

