// Teatro Proscenio · recorrido fotográfico guiado por el scroll.
// Cada toma es una foto a pantalla completa: entra con un fundido y la cámara avanza despacio
// mientras dura su tramo. Las franjas negras se abren al empezar, como en una sala.

import { cineFx } from './cine-fx.js';

export function iniciarRecorrido(seccion, opciones = {}) {
  if (!seccion) return;
  const fx = cineFx(seccion, opciones);
  const tomas = [...seccion.querySelectorAll('.toma')].map((el) => ({
    el, img: el.querySelector('img'), desde: +el.dataset.desde, hasta: +el.dataset.hasta,
  }));
  const capitulos = [...seccion.querySelectorAll('.capitulo')];
  const barra = document.getElementById('progreso-barra');
  const pista = document.getElementById('pista');
  const franjas = seccion.querySelectorAll('.franja');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FUNDIDO = 0.05;

  let objetivo = 0, progreso = 0, pintado = -1;
  const leer = () => {
    const r = seccion.getBoundingClientRect();
    const tramo = r.height - innerHeight;
    objetivo = tramo > 0 ? Math.min(1, Math.max(0, -r.top / tramo)) : 0;
  };
  const suave = (t) => t * t * (3 - 2 * t);

  const pintar = (p) => {
    for (const t of tomas) {
      let o = 0;
      if (p >= t.desde && p <= t.hasta) o = 1;
      else if (p > t.desde - FUNDIDO && p < t.desde) o = (p - (t.desde - FUNDIDO)) / FUNDIDO;
      else if (p > t.hasta && p < t.hasta + FUNDIDO) o = 1 - (p - t.hasta) / FUNDIDO;
      if (t.desde === 0 && p < t.desde) o = 1;
      t.el.style.opacity = suave(Math.max(0, Math.min(1, o))).toFixed(3);
      if (!quieto) {
        const local = Math.max(0, Math.min(1, (p - t.desde + FUNDIDO) / (t.hasta - t.desde + FUNDIDO * 2)));
        const final = t.el.classList.contains('toma-final');
        const escala = final ? 1.04 + local * 0.22 : 1.04 + local * 0.1;
        const subir = final ? local * -2 : local * -1.5;
        t.img.style.transform = `translate3d(0, ${subir.toFixed(2)}%, 0) scale(${escala.toFixed(4)})`;
      }
    }
    let actual = 0; tomas.forEach((t, i) => { if (p >= t.desde) actual = i; });
    fx?.toma(actual, p);
    for (const c of capitulos) c.classList.toggle('activo', p >= +c.dataset.desde && p < +c.dataset.hasta);
    if (barra) barra.style.height = (p * 100).toFixed(1) + '%';
    if (pista) pista.style.opacity = p > 0.03 ? 0 : 1;
    const abre = Math.min(1, p / 0.12);
    franjas.forEach((f) => { f.style.transform = `scaleY(${(1 - suave(abre) * 0.62).toFixed(3)})`; });
  };

  addEventListener('scroll', leer, { passive: true });
  addEventListener('resize', leer);
  leer();
  progreso = objetivo;

  if (quieto) {
    pintar(1);
    return;
  }

  let ultimo = performance.now();
  const cuadro = (t) => {
    const dt = Math.min(0.05, (t - ultimo) / 1000); ultimo = t;
    progreso += (objetivo - progreso) * Math.min(1, dt * 6);
    if (Math.abs(progreso - pintado) > 0.0004) { pintar(progreso); pintado = progreso; }
    requestAnimationFrame(cuadro);
  };
  pintar(progreso);
  requestAnimationFrame(cuadro);
}
