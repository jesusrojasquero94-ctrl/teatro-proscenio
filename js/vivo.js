// Teatro Proscenio · ocupación en tiempo real (demo).
// Cada función tiene su sala viva: otras personas compran butacas mientras eliges y las pestañas
// abiertas del mismo navegador se ven entre sí (BroadcastChannel). En producción esto lo da el
// servidor con bloqueos de 10 minutos por butaca; la interfaz es la misma.

const CIUDADES = ['Lechería', 'Puerto La Cruz', 'Barcelona', 'Caracas', 'El Tigre', 'Maturín', 'Cumaná', 'Valencia', 'Anaco', 'Margarita'];
const salas = new Map();
const yo = Math.random().toString(36).slice(2, 9);
const canal = 'BroadcastChannel' in window ? new BroadcastChannel('proscenio-vivo') : null;

function semilla(texto) {
  let s = [...texto].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// Devuelve la sala viva de una función. plano: { filas: ['A',...], porFila, pasillos, vip }
export function sala(clave, plano) {
  if (salas.has(clave)) return salas.get(clave);
  const azar = semilla(clave);
  const ocupadas = new Set();
  const n = plano.porFila;
  plano.filas.forEach((f, fi) => {
    for (let i = 1; i <= n; i++) {
      const centro = Math.abs(i - (n + 1) / 2) < 4 && fi >= 2 && fi <= plano.filas.length - 3;
      if (azar() < (centro ? 0.42 : 0.18)) ocupadas.add(f + i);
    }
  });
  const s = {
    clave, plano, ocupadas,
    ajenas: new Map(),        // butacas apartadas en otras pestañas: id -> pestaña
    eligiendo: new Set(),     // butacas que "alguien" mira ahora mismo (simulado)
    mias: new Set(),
    oyentes: new Set(),
    historial: [],
    total: plano.filas.length * n,
  };
  salas.set(clave, s);
  return s;
}

export const libres = (s, filas) => {
  let k = 0;
  for (const f of filas || s.plano.filas) for (let i = 1; i <= s.plano.porFila; i++) {
    const id = f + i;
    if (!s.ocupadas.has(id) && !s.ajenas.has(id) && !s.mias.has(id)) k++;
  }
  return k;
};

export function escuchar(s, fn) { s.oyentes.add(fn); return () => s.oyentes.delete(fn); }
const avisar = (s, ev) => { s.historial.unshift({ ...ev, t: Date.now() }); s.historial.length = Math.min(s.historial.length, 12); s.oyentes.forEach((fn) => fn(ev)); };

// Mis butacas: se anuncian a las otras pestañas como apartadas
export function apartar(s, ids) {
  s.mias = new Set(ids);
  canal?.postMessage({ tipo: 'aparta', clave: s.clave, de: yo, ids: [...s.mias] });
}
export function confirmar(s) {
  for (const id of s.mias) s.ocupadas.add(id);
  canal?.postMessage({ tipo: 'compra', clave: s.clave, de: yo, ids: [...s.mias] });
  s.mias = new Set();
}

canal?.addEventListener('message', ({ data }) => {
  const s = salas.get(data.clave);
  if (!s || data.de === yo) return;
  for (const [id, de] of s.ajenas) if (de === data.de) s.ajenas.delete(id);
  if (data.tipo === 'aparta') data.ids.forEach((id) => s.ajenas.set(id, data.de));
  if (data.tipo === 'compra') { data.ids.forEach((id) => s.ocupadas.add(id)); avisar(s, { tipo: 'compra', ids: data.ids, quien: 'Otra pestaña' }); return; }
  avisar(s, { tipo: 'aparta', ids: data.ids });
});

// Simulación: alguien mira butacas y a los pocos segundos las compra (o las suelta)
let reloj = null, activa = null;
export function animar(s) {
  activa = s;
  if (reloj) return;
  const tic = () => {
    reloj = setTimeout(tic, 3200 + Math.random() * 4200);
    const x = activa;
    if (!x || document.hidden || x.ocupadas.size / x.total > 0.86) return;
    const { filas, porFila } = x.plano;
    // un grupo de 1 a 4 butacas juntas, con preferencia por el centro
    const cuantas = [1, 2, 2, 2, 3, 4][Math.floor(Math.random() * 6)];
    for (let intento = 0; intento < 30; intento++) {
      const f = filas[Math.min(filas.length - 1, Math.floor(Math.abs((Math.random() + Math.random()) / 2) * filas.length))];
      const ini = 1 + Math.floor(Math.random() * (porFila - cuantas + 1));
      const ids = Array.from({ length: cuantas }, (_, k) => f + (ini + k));
      if (ids.some((id) => x.ocupadas.has(id) || x.mias.has(id) || x.ajenas.has(id) || x.eligiendo.has(id))) continue;
      ids.forEach((id) => x.eligiendo.add(id));
      avisar(x, { tipo: 'mira', ids });
      setTimeout(() => {
        ids.forEach((id) => x.eligiendo.delete(id));
        if (Math.random() < 0.82) {
          ids.forEach((id) => x.ocupadas.add(id));
          avisar(x, { tipo: 'compra', ids, quien: CIUDADES[Math.floor(Math.random() * CIUDADES.length)] });
        } else avisar(x, { tipo: 'suelta', ids });
      }, 2600 + Math.random() * 3000);
      break;
    }
  };
  reloj = setTimeout(tic, 1800);
}
export function pausar() { clearTimeout(reloj); reloj = null; activa = null; }

export const hace = (t) => {
  const s = Math.max(1, Math.round((Date.now() - t) / 1000));
  return s < 60 ? `hace ${s} s` : `hace ${Math.round(s / 60)} min`;
};
export const rango = (ids) => {
  const o = [...ids].sort((a, b) => a[0].localeCompare(b[0]) || a.slice(1) - b.slice(1));
  return o.length > 2 && o.every((id) => id[0] === o[0][0]) ? `${o[0]}–${o[o.length - 1].slice(1)}` : o.join(', ');
};

// Lo que se ve desde una butaca: la pantalla con la película, en el ángulo y tamaño de esa fila y columna
export function vista(id, plano, imagen, etiqueta = 'butaca') {
  const nf = plano.filas.length, f = plano.filas.indexOf(id[0]), c = +id.slice(1), n = plano.porFila;
  const d = (f + 1) / nf;
  const off = (c - (n + 1) / 2) / (n / 2);
  const escala = (1.32 - d * 0.62).toFixed(3);
  const tx = (-off * 16).toFixed(1), ry = (off * 15).toFixed(1), ty = (-(1 - d) * 14 + 4).toFixed(1);
  const delante = Math.min(4, f);
  const filas = Array.from({ length: delante }, (_, k) => `<i style="--k:${delante - k}"></i>`).join('');
  const vip = plano.vip.includes(id[0]);
  const nota = f <= 1 ? 'Muy cerca: tendrás que mirar hacia arriba.' : d > 0.75 ? 'Ves toda la pantalla sin mover la cabeza.' : Math.abs(off) > 0.6 ? 'De lado: la pantalla se ve en ángulo.' : 'La mejor zona: centrada y a la altura de los ojos.';
  return `<div class="vista" aria-hidden="true"><div class="vista-escena">
      <div class="vista-pantalla" style="--s:${escala};--tx:${tx}%;--ty:${ty}%;--ry:${ry}deg;background-image:url('${imagen}')"></div>
      <div class="vista-filas">${filas}</div></div></div>
    <p class="vista-pie"><b>Vista desde ${etiqueta === 'butaca' ? id : etiqueta}${vip ? ' · VIP' : ''}</b> · fila ${f + 1} de ${nf}. ${nota}</p>`;
}
