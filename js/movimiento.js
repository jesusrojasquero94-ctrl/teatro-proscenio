// Movimiento: intro de marca, scroll suave, titulares que entran por líneas, fotos con cámara lenta,
// brillo que sigue al cursor y transiciones entre páginas. Todo se apaga con "reducir movimiento".
import Lenis from '../vendor/lenis.mjs';

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tactil = matchMedia('(hover: none)').matches;
const sitio = document.documentElement.dataset.sitio || 'cine';
document.documentElement.classList.add('js');

// ---------- Intro de marca (solo la primera visita de la sesión, en el inicio) ----------
function intro() {
  let visto = false;
  try { visto = sessionStorage.getItem('intro-' + sitio) === '1'; sessionStorage.setItem('intro-' + sitio, '1'); } catch {}
  if (quieto || visto || document.body.dataset.pagina !== 'inicio') return;
  const capa = document.createElement('div');
  capa.className = 'intro intro-' + sitio;
  capa.setAttribute('aria-hidden', 'true');
  capa.innerHTML = sitio === 'teatro'
    ? '<div class="intro-telon izq"></div><div class="intro-telon der"></div><div class="intro-marca"><span>Teatro</span><i>Proscenio</i><b></b></div>'
    : '<div class="intro-haz"></div><div class="intro-marca"><span>CINE</span><i>FARO</i><b></b></div>';
  document.body.appendChild(capa);
  document.documentElement.classList.add('con-intro');
  requestAnimationFrame(() => capa.classList.add('corre'));
  const dura = sitio === 'teatro' ? 2200 : 1500;
  setTimeout(() => { capa.classList.add('sale'); document.documentElement.classList.remove('con-intro'); }, dura);
  setTimeout(() => capa.remove(), dura + 1200);
}

// ---------- Scroll suave ----------
let lenis = null;
function scrollSuave() {
  if (quieto || tactil) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  const bucle = (t) => { lenis.raf(t); requestAnimationFrame(bucle); };
  requestAnimationFrame(bucle);
  // El diálogo de la taquilla y el menú detienen el scroll de fondo
  const dlg = document.getElementById('taquilla');
  if (dlg) new MutationObserver(() => (dlg.open ? lenis.stop() : lenis.start())).observe(dlg, { attributes: true, attributeFilter: ['open'] });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    const destino = document.querySelector(a.getAttribute('href'));
    if (destino) { e.preventDefault(); lenis.scrollTo(destino, { offset: -80 }); }
  });
}

// ---------- Titulares por líneas ----------
// Parte el título en palabras envueltas en una máscara; entran con 45 ms entre una y otra.
function partir(el) {
  if (el.dataset.partido) return;
  el.dataset.partido = '1';
  const nodos = [...el.childNodes];
  el.innerHTML = '';
  let i = 0;
  for (const n of nodos) {
    if (n.nodeName === 'BR') { el.appendChild(document.createElement('br')); continue; }
    const envoltura = n.nodeType === 3 ? null : n.cloneNode(false);
    const texto = n.textContent;
    const destino = envoltura || el;
    for (const palabra of texto.split(/(\s+)/)) {
      if (!palabra) continue;
      if (/^\s+$/.test(palabra)) { destino.appendChild(document.createTextNode(' ')); continue; }
      const m = document.createElement('span'); m.className = 'mascara';
      const p = document.createElement('span'); p.className = 'palabra'; p.style.setProperty('--i', i++); p.textContent = palabra;
      m.appendChild(p); destino.appendChild(m);
    }
    if (envoltura) el.appendChild(envoltura);
  }
}
function titulares() {
  const lista = document.querySelectorAll('.cabecera .titulo, .bloque-primero h1.titulo, .banda-texto .titulo, .titulo-peli, .titulo-obra');
  lista.forEach(partir);
  if (quieto) { lista.forEach((t) => t.classList.add('visto')); return; }
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
  }, { threshold: .3 });
  lista.forEach((t) => io.observe(t));
}

// ---------- Cámara lenta en las fotos grandes ----------
function camara() {
  const capas = [...document.querySelectorAll('.cabecera-foto, .banda-foto, .obra-fondo')];
  if (quieto || !capas.length) return;
  let pendiente = false;
  const mover = () => {
    pendiente = false;
    for (const c of capas) {
      const r = c.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1 .. 1
      c.style.transform = `translate3d(0, ${(p * -6).toFixed(2)}%, 0) scale(1.12)`;
    }
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(mover); } }, { passive: true });
  mover();
}

// ---------- Luz que sigue al cursor en afiches y tarjetas ----------
function luzCursor() {
  if (quieto || tactil) return;
  document.addEventListener('pointermove', (e) => {
    const t = e.target.closest('.afiche, .sala, .combo, .promo, .plan, .obra, .espacio, .proxima');
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    t.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  }, { passive: true });
}

// ---------- Entrada escalonada de grillas (una vez por grilla) ----------
function grillas() {
  const sel = '.cartelera, .obras, .salas, .combos, .promos, .planes, .proximas, .espacios, .cursos, .pasos-grandes';
  const io = quieto ? null : new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('entra'); io.unobserve(e.target); }
  }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
  const preparar = (g) => {
    if (g.dataset.grilla) return;
    g.dataset.grilla = '1';
    [...g.children].forEach((h, i) => h.style.setProperty('--n', Math.min(i, 7)));
    if (quieto) g.classList.add('entra'); else io.observe(g);
  };
  document.querySelectorAll(sel).forEach(preparar);
  // Las grillas se pintan con JS: se vuelven a preparar cuando cambian (filtros, días)
  new MutationObserver((m) => {
    for (const r of m) {
      const g = r.target.matches?.(sel) ? r.target : null;
      if (g && g.dataset.grilla) { [...g.children].forEach((h, i) => h.style.setProperty('--n', Math.min(i, 7))); g.classList.remove('entra'); requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add('entra'))); }
      else if (g) preparar(g);
    }
  }).observe(document.getElementById('contenido'), { childList: true, subtree: true });
}

// ---------- Transiciones entre páginas: el afiche viaja a la ficha ----------
function morfosis() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a.afiche[href]');
    if (!a) return;
    document.querySelectorAll('[style*="view-transition-name"]').forEach((x) => (x.style.viewTransitionName = ''));
    a.style.viewTransitionName = 'foto-principal';
  });
  const destino = document.querySelector('#peli-afiche, #obra-fondo');
  if (destino) destino.style.viewTransitionName = 'foto-principal';
}

// ---------- Menú móvil y barra ----------
function barra() {
  let ultimo = scrollY;
  const b = document.getElementById('barra');
  addEventListener('scroll', () => {
    const y = scrollY;
    if (!document.body.classList.contains('menu-abierto')) b.classList.toggle('escondida', y > ultimo && y > 400);
    ultimo = y;
  }, { passive: true });
}

intro();
scrollSuave();
titulares();
camara();
luzCursor();
grillas();
morfosis();
barra();
