// Teatro Proscenio · «La sala, en vivo» en el inicio: el plano por zonas con lo que queda libre
// en tiempo real, la vista del escenario desde cada zona y las compras que van entrando.
import { ZONAS, OBRAS, PLANOS, FOTOS, img } from './datos.js';
import { $, esc, usd } from './comun.js';
import { planoSVG, precio, fechaDe, larga } from './taquilla.js';
import * as vivo from './vivo.js';

const TEXTOS = {
  platea: { foco: 'E9', txt: 'Cerca del escenario: se ven las caras, los gestos y el vestuario.' },
  'platea-alta': { foco: 'J9', txt: 'Un poco más alta: toda la puesta en escena de un vistazo.' },
  palcos: { foco: 'B1', txt: 'Palcos laterales de 4 personas, la experiencia más exclusiva.' },
  balcon: { foco: 'L9', txt: 'Desde arriba se ven las coreografías y la luz completas.' },
};

export function iniciarSalaVivo(raiz) {
  if (!raiz) return;
  const obra = OBRAS.find((o) => o.destacada) || OBRAS[0];
  const off = obra.fechas.find((f) => f >= 0) ?? obra.fechas[0];
  const salas = Object.fromEntries(ZONAS.map((z) => [z.id, vivo.sala(`${obra.id}|${off}|${z.id}`, PLANOS[z.id])]));
  let zona = 'platea', foto = img(FOTOS.escenario || obra.foto, 1200);
  raiz.innerHTML = `
    <div class="bloque-cabeza"><div><p class="antetitulo"><span class="vivo-punto"></span> En vivo · ${esc(obra.titulo)} · ${larga(fechaDe(off))}, ${obra.hora}</p>
      <h2 class="titulo">La sala, <em>en vivo</em></h2>
      <p class="texto">Toca una zona y mira el escenario desde ahí. Lo que queda libre se actualiza mientras la gente compra.</p></div></div>
    <div class="sv"><div class="sv-planta" id="sv-planta"></div><div class="sv-zona" id="sv-zona" aria-live="polite"></div></div>
    <ol class="sv-feed" id="sv-feed" aria-live="polite"></ol>`;
  const libres = () => Object.fromEntries(ZONAS.map((z) => [z.id, vivo.libres(salas[z.id])]));
  const pintar = () => {
    const d = libres();
    $('#sv-planta').innerHTML = planoSVG(zona, d) + `<ul class="sv-cupos">${ZONAS.map((z) => `<li class="${z.id === zona ? 'activa' : ''}" data-zona="${z.id}"><b>${z.nombre}</b><span>${d[z.id]} libres</span></li>`).join('')}</ul>`;
    const z = ZONAS.find((x) => x.id === zona), s = salas[zona], t = TEXTOS[zona];
    $('#sv-zona').innerHTML = `${vivo.vista(t.foco, PLANOS.platea, foto, `${z.nombre.toLowerCase()}`)}
      <h3>${z.nombre} <small>${esc(z.detalle)}</small></h3>
      <p class="texto">${t.txt}</p>
      <div class="sv-medidor"><span style="width:${Math.round((1 - d[zona] / s.total) * 100)}%"></span></div>
      <p class="sv-libres"><b>${d[zona]}</b> de ${s.total} puestos libres ahora · desde ${usd(precio(obra, z))}</p>
      <button class="boton boton-luz" data-funcion="${obra.id}|${off}">Elegir mi puesto en ${z.nombre.toLowerCase()}</button>`;
  };
  const feed = () => {
    const todos = ZONAS.flatMap((z) => salas[z.id].historial.filter((e) => e.tipo === 'compra').map((e) => ({ ...e, z }))).sort((a, b) => b.t - a.t).slice(0, 4);
    $('#sv-feed').innerHTML = todos.length ? todos.map((e) => `<li><span class="vivo-punto"></span><b>${e.quien === 'Otra pestaña' ? 'Otra pestaña' : `Alguien en ${esc(e.quien)}`}</b> compró ${e.ids.length} en ${e.z.nombre.toLowerCase()} <time>${vivo.hace(e.t)}</time></li>`).join('')
      : '<li><span class="vivo-punto"></span>Esperando la próxima compra…</li>';
  };
  raiz.addEventListener('click', (e) => { const z = e.target.closest('[data-zona]'); if (z) { zona = z.dataset.zona; pintar(); vivo.animar(salas[zona]); } });
  ZONAS.forEach((z) => vivo.escuchar(salas[z.id], (ev) => { if (ev.tipo !== 'mira') { pintar(); feed(); } }));
  setInterval(feed, 5000);
  pintar(); feed();
  new IntersectionObserver(([en]) => {
    const abierta = document.getElementById('taquilla')?.open;
    if (en.isIntersecting && !abierta) vivo.animar(salas[zona]); else if (!abierta) vivo.pausar();
  }, { threshold: 0.25 }).observe(raiz);
}
