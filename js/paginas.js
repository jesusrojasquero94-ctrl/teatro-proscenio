// Teatro Proscenio · contenido de cada página (según <body data-pagina>)
import { TEATRO, ZONAS, OBRAS, ESCUELA, ABONOS, ESPACIOS, FOTOS, img } from './datos.js';
import { $, esc, usd, wa, foto } from './comun.js';
import { DIAS, MESES, hoy, fechaDe, corta, larga, mayus, precio, desde, planoSVG } from './taquilla.js';

const pagina = document.body.dataset.pagina;
const params = new URLSearchParams(location.search);
const proximas = (o) => o.fechas.filter((f) => f >= 0);

function tarjetaObra(o, completa = true) {
  return `<article class="obra">
    <a class="afiche" href="obra.html?id=${o.id}" aria-label="${esc(o.titulo)}: ver funciones">
      <span class="clasif">${o.edad}</span>
      ${foto({ archivo: o.foto, ancho: 700, titulo: o.titulo, sub: o.tipo, paleta: o.paleta, alt: `Imagen de ${o.titulo}` })}
    </a>
    <div>
      <p class="tipo">${esc(o.tipo)} · ${o.duracion} min</p>
      <h3><a href="obra.html?id=${o.id}">${esc(o.titulo)}</a></h3>
      <p class="compania">${esc(o.compania)}</p>
      ${completa ? `<p class="sinopsis">${esc(o.sinopsis)}</p>` : ''}
      <div class="fechas">${proximas(o).slice(0, completa ? 5 : 3).map((f) => { const d = fechaDe(f); return `<button class="fecha" data-funcion="${o.id}|${f}">${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}<small>${DIAS[d.getDay()].slice(0, 3)} · ${o.hora.replace(' p. m.', ' pm').replace(' a. m.', ' am')}</small></button>`; }).join('')}</div>
      <div class="pie-obra"><span class="desde">Desde <b>${usd(desde(o))}</b></span><button class="boton boton-luz" data-abrir-taquilla="${o.id}">Comprar entradas</button></div>
    </div>
  </article>`;
}

// Calendario de 4 semanas desde el lunes de esta semana
function calendario(contMes, contDetalle) {
  const inicio = new Date(hoy); inicio.setDate(inicio.getDate() - ((inicio.getDay() + 6) % 7));
  const funcionesDe = (d) => OBRAS.filter((o) => o.fechas.some((f) => +fechaDe(f) === +d)).map((o) => ({ o, off: Math.round((d - hoy) / 864e5) }));
  const dias = Array.from({ length: 28 }, (_, i) => { const d = new Date(inicio); d.setDate(d.getDate() + i); return d; });
  let sel = dias.find((d) => d >= hoy && funcionesDe(d).length) || hoy;
  const pintar = () => {
    const nombreMes = [...new Set(dias.map((d) => mayus(MESES[d.getMonth()])))].join(' · ');
    contMes.innerHTML = `<p class="nombre-mes">${nombreMes} ${dias[27].getFullYear()}</p>` +
      ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map((d) => `<span class="cab">${d}</span>`).join('') +
      dias.map((d) => {
        const fs = d >= hoy ? funcionesDe(d) : [];
        return `<button class="dia ${fs.length ? 'con' : ''} ${+d === +hoy ? 'hoy' : ''}" ${fs.length ? '' : 'disabled'} aria-selected="${+d === +sel}" data-dia="${+d}" aria-label="${larga(d)}${fs.length ? `, ${fs.length} función${fs.length > 1 ? 'es' : ''}` : ''}">${d.getDate()}<span class="puntos">${fs.map(() => '<i></i>').join('')}</span></button>`;
      }).join('');
    const fs = funcionesDe(sel);
    contDetalle.innerHTML = `<h3>${mayus(larga(sel))}</h3>` + (fs.length ? fs.map(({ o, off }) => `<div class="funcion">
      <div class="mini-afiche">${foto({ archivo: o.foto, ancho: 200, paleta: o.paleta, alt: '' })}</div>
      <div class="txt"><b>${esc(o.titulo)}</b><small>${o.hora} · ${esc(o.tipo)} · desde ${usd(desde(o))}</small></div>
      <button class="boton boton-luz" data-funcion="${o.id}|${off}">Comprar</button></div>`).join('') : '<p class="nota">No hay funciones este día.</p>');
  };
  contMes.addEventListener('click', (e) => { const b = e.target.closest('[data-dia]'); if (!b || b.disabled) return; sel = new Date(+b.dataset.dia); pintar(); });
  pintar();
}

function zonas(contPlano, contLista) {
  const pintar = (activa = null) => {
    contPlano.innerHTML = planoSVG(activa);
    contLista.innerHTML = ZONAS.map((z) => `<li><button data-zona="${z.id}" aria-pressed="${activa === z.id}"><span><b>${z.nombre}</b><small>${esc(z.detalle)}</small></span><span class="precio">desde ${usd(Math.min(...OBRAS.map((o) => precio(o, z))))}</span></button></li>`).join('');
  };
  const raiz = contPlano.closest('section');
  raiz.addEventListener('click', (e) => { const z = e.target.closest('[data-zona]'); if (z) pintar(z.dataset.zona); });
  raiz.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.zona) { e.preventDefault(); pintar(e.target.dataset.zona); } });
  pintar();
}

const destacada = OBRAS.find((o) => o.destacada);

const PAGINAS = {
  inicio() {
    $('#estreno-titulo').textContent = destacada.titulo;
    $('#estreno-bajada').textContent = `${destacada.tipo} · ${destacada.compania} · próxima función ${larga(fechaDe(proximas(destacada)[0]))}, ${destacada.hora}`;
    $('#destacadas').innerHTML = OBRAS.slice(0, 4).map((o) => tarjetaObra(o, false)).join('');
    const frases = OBRAS.map((o) => o.titulo);
    $('#cinta').innerHTML = `<div class="cinta-pista">${[...frases, ...frases, ...frases].map((f) => `<span>${esc(f)}</span>`).join('')}</div>`;
    calendario($('#mes'), $('#dia-detalle'));
    $('#foto-saludo').innerHTML = foto({ archivo: FOTOS.saludo, ancho: 1400, alt: 'Elenco saludando al final de la función' });
    $('#foto-escuela').innerHTML = foto({ archivo: FOTOS.camerino, ancho: 1000, alt: 'Actriz preparándose en el camerino' });
    $('#foto-alquiler').innerHTML = foto({ archivo: FOTOS.escenario, ancho: 1000, alt: 'Escenario vacío con el telón abierto' });
    import('./escena.js').then(({ iniciarRecorrido }) => (document.fonts?.ready || Promise.resolve()).then(() =>
      iniciarRecorrido({ seccion: $('#recorrido'), lienzo: $('#escena'), imagenEscenario: img(destacada.foto, 1600) })))
      .catch((e) => { console.warn('Recorrido 3D no disponible', e); document.body.classList.add('sin-3d'); });
  },

  temporada() {
    const tipos = ['Todos', ...new Set(OBRAS.map((o) => o.tipo.split(' ')[0]))];
    let tipo = 'Todos';
    const pintar = () => {
      $('#filtro-tipo').innerHTML = `<div class="formatos">${tipos.map((t) => `<button class="ficha" aria-pressed="${t === tipo}" data-tipo="${t}">${t}</button>`).join('')}</div>`;
      $('#lista-obras').innerHTML = OBRAS.filter((o) => tipo === 'Todos' || o.tipo.startsWith(tipo)).map((o) => tarjetaObra(o)).join('');
    };
    $('#filtro-tipo').addEventListener('click', (e) => { const b = e.target.closest('[data-tipo]'); if (b) { tipo = b.dataset.tipo; pintar(); } });
    pintar();
  },

  obra() {
    const o = OBRAS.find((x) => x.id === params.get('id')) || OBRAS[0];
    document.title = `${o.titulo} · Teatro Proscenio`;
    $('#obra-fondo').innerHTML = foto({ archivo: o.foto, ancho: 1800, paleta: o.paleta, alt: '', perezosa: false });
    $('#obra-info').innerHTML = `<p class="antetitulo">${esc(o.tipo)} · ${o.duracion} min · ${o.edad}</p>
      <h1 class="titulo-obra">${esc(o.titulo)}</h1><p class="bajada">${esc(o.sinopsis)}</p>
      <div class="acciones"><button class="boton boton-luz" data-abrir-taquilla="${o.id}">Comprar entradas</button><a class="boton boton-hueco" href="#funciones">Ver fechas</a></div>`;
    $('#obra-detalle').textContent = o.detalle;
    $('#obra-ficha').innerHTML = `<div><dt>Compañía</dt><dd>${esc(o.compania)}</dd></div><div><dt>Creativos</dt><dd>${esc(o.direccion)}</dd></div>
      <div><dt>Elenco</dt><dd>${esc(o.elenco)}</dd></div><div><dt>Duración</dt><dd>${o.duracion} minutos</dd></div><div><dt>Edad</dt><dd>${o.edad === 'TP' ? 'Todo público' : `Mayores de ${o.edad.slice(1)}`}</dd></div><div><dt>Hora</dt><dd>${o.hora}</dd></div>`;
    $('#obra-fechas').innerHTML = proximas(o).map((f) => `<button class="fecha grande" data-funcion="${o.id}|${f}">${mayus(corta(fechaDe(f)))}<small>${o.hora}</small></button>`).join('');
    $('#obra-precios').innerHTML = ZONAS.map((z) => `<li><span><b>${z.nombre}</b><small>${esc(z.detalle)}</small></span><span class="precio">${usd(precio(o, z))}</span></li>`).join('');
    $('#otras-obras').innerHTML = OBRAS.filter((x) => x.id !== o.id).slice(0, 2).map((x) => tarjetaObra(x, false)).join('');
  },

  calendario() { calendario($('#mes'), $('#dia-detalle')); },

  sala() {
    $('#sala-foto').innerHTML = foto({ archivo: FOTOS.sala, ancho: 1800, alt: 'Sala principal vista desde el escenario', perezosa: false });
    $('#foto-publico').innerHTML = foto({ archivo: FOTOS.publico, ancho: 1000, alt: 'Público tomando sus asientos' });
    zonas($('#plano-grande'), $('#zonas-lista'));
  },

  abonos() {
    $('#abonos-foto').innerHTML = foto({ archivo: FOTOS.saludo, ancho: 1800, alt: 'Elenco saludando', perezosa: false });
    $('#lista-abonos').innerHTML = ABONOS.map((a) => `<article class="plan ${a.destacado ? 'destacado' : ''}">
      <h3>${esc(a.nombre)}</h3><p class="precio">${esc(a.precio)}</p><ul>${a.puntos.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      <a class="boton ${a.destacado ? 'boton-luz' : 'boton-hueco'}" href="${wa(`Hola, quiero el ${a.nombre} del Teatro Proscenio.`)}" target="_blank" rel="noopener">Lo quiero</a></article>`).join('');
  },

  escuela() {
    $('#escuela-foto').innerHTML = foto({ archivo: FOTOS.camerino, ancho: 1800, alt: 'Actriz en el camerino', perezosa: false });
    $('#foto-bastidores').innerHTML = foto({ archivo: FOTOS.bastidores, ancho: 1000, alt: 'Bastidores del teatro' });
    $('#lista-cursos').innerHTML = ESCUELA.map((c) => `<article class="curso"><div><h3>${esc(c.titulo)}</h3><p>${esc(c.detalle)}</p></div>
      <span class="precio">${esc(c.precio)}</span><a class="boton boton-hueco" href="${wa(`Hola, quiero inscribirme en ${c.titulo} de la Escuela Proscenio.`)}" target="_blank" rel="noopener">Inscribirme</a></article>`).join('');
  },

  alquiler() {
    $('#alquiler-foto').innerHTML = foto({ archivo: FOTOS.escenario, ancho: 1800, alt: 'Escenario con telón rojo', perezosa: false });
    $('#lista-espacios').innerHTML = ESPACIOS.map((s) => `<article class="espacio">${foto({ archivo: s.foto, ancho: 900, alt: s.nombre })}
      <div class="info"><h3>${esc(s.nombre)}</h3><p>${esc(s.detalle)}</p></div></article>`).join('');
    $('#sel-espacio').innerHTML = ESPACIOS.map((s) => `<option>${esc(s.nombre)}</option>`).join('');
    $('#form-alquiler').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      location.href = wa(`Hola, quiero cotizar el alquiler del Teatro Proscenio.\nNombre: ${f.get('nombre')}\nEspacio: ${f.get('espacio')}\nFecha: ${f.get('fecha')}\nAsistentes: ${f.get('personas')}`);
    });
  },

  visita() {
    $('#visita-foto').innerHTML = foto({ archivo: FOTOS.fachada || FOTOS.publico, ancho: 1800, alt: 'Teatro Proscenio', perezosa: false });
    $('#direccion').textContent = `${TEATRO.direccion} · ${TEATRO.ciudad}`;
    $('#horario').textContent = TEATRO.taquilla;
    $('#whatsapp-general').href = wa('Hola, tengo una pregunta sobre el Teatro Proscenio.');
  },
};

PAGINAS[pagina]?.();
import('./movimiento.js');
