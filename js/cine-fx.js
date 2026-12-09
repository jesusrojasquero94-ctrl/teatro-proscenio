// Capa cinematográfica del recorrido: grano de película, parpadeo del proyector, destello
// de corte entre tomas y sonido de sala opcional (generado en el navegador, sin archivos).

export function cineFx(seccion, { tono = 'cine' } = {}) {
  if (!seccion) return null;
  const fijo = seccion.querySelector('.recorrido-fijo');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // grano y destello
  const grano = document.createElement('div'); grano.className = 'fx-grano'; grano.setAttribute('aria-hidden', 'true');
  const destello = document.createElement('div'); destello.className = 'fx-destello'; destello.setAttribute('aria-hidden', 'true');
  const flare = document.createElement('div'); flare.className = 'fx-flare'; flare.setAttribute('aria-hidden', 'true');
  fijo.append(grano, flare, destello);

  // botón de sonido
  const boton = document.createElement('button');
  boton.className = 'fx-sonido'; boton.type = 'button';
  boton.setAttribute('aria-pressed', 'false');
  boton.innerHTML = '<span class="fx-ondas" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>Sonido de sala</span>';
  fijo.append(boton);

  let ctx = null, master = null, murmullo = null;
  const iniciarAudio = () => {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    // zumbido grave del proyector / aire de la sala
    const zumbido = ctx.createOscillator(); zumbido.type = 'sawtooth'; zumbido.frequency.value = tono === 'cine' ? 55 : 49;
    const fz = ctx.createBiquadFilter(); fz.type = 'lowpass'; fz.frequency.value = 140;
    const gz = ctx.createGain(); gz.gain.value = 0.05;
    zumbido.connect(fz).connect(gz).connect(master); zumbido.start();
    // murmullo del público: ruido rosado filtrado
    const n = ctx.sampleRate * 3, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b0 = 0.997 * b0 + w * 0.029; b1 = 0.985 * b1 + w * 0.032; b2 = 0.95 * b2 + w * 0.048; d[i] = (b0 + b1 + b2) * 0.6; }
    const ruido = ctx.createBufferSource(); ruido.buffer = buf; ruido.loop = true;
    const fr = ctx.createBiquadFilter(); fr.type = 'bandpass'; fr.frequency.value = 520; fr.Q.value = 0.7;
    murmullo = ctx.createGain(); murmullo.gain.value = 0.22;
    ruido.connect(fr).connect(murmullo).connect(master); ruido.start();
    // traqueteo del proyector (solo cine)
    if (tono === 'cine') {
      const clic = ctx.createOscillator(); clic.type = 'square'; clic.frequency.value = 24;
      const fc = ctx.createBiquadFilter(); fc.type = 'highpass'; fc.frequency.value = 1800;
      const gc = ctx.createGain(); gc.gain.value = 0.012;
      clic.connect(fc).connect(gc).connect(master); clic.start();
    }
  };
  const golpe = () => {
    if (!ctx || boton.getAttribute('aria-pressed') !== 'true') return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(32, t + 1.2);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    o.connect(g).connect(master); o.start(t); o.stop(t + 1.5);
  };
  boton.addEventListener('click', () => {
    const on = boton.getAttribute('aria-pressed') !== 'true';
    if (!ctx) iniciarAudio();
    ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(on ? 0.9 : 0, ctx.currentTime + 0.8);
    boton.setAttribute('aria-pressed', String(on));
    if (on) setTimeout(golpe, 300);
  });
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });

  // corte entre tomas: destello, flare anamórfico y golpe de sonido
  let ultima = -1;
  return {
    toma(i, progreso) {
      if (i !== ultima && ultima !== -1 && !quieto) {
        destello.classList.remove('va'); flare.classList.remove('va'); void destello.offsetWidth;
        destello.classList.add('va'); flare.classList.add('va');
        golpe();
      }
      ultima = i;
      if (murmullo && ctx) murmullo.gain.setTargetAtTime(0.22 * (1 - Math.min(1, progreso * 1.1)) + 0.04, ctx.currentTime, 0.4);
    },
  };
}
