// Teatro Proscenio · recorrido 3D guiado por el scroll.
// Desde el balcón se ve el telón cerrado; al deslizar, la cámara baja, el telón se abre,
// mira hacia los palcos, se apagan las luces de sala y los cañones iluminan el escenario.
import * as THREE from 'three';

const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function iniciarRecorrido({ seccion, lienzo, imagenEscenario }) {
  const capitulos = [...seccion.querySelectorAll('.capitulo')];
  const barra = document.getElementById('progreso-barra');
  const pista = document.getElementById('pista');
  const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let objetivo = 0, progreso = 0;
  const leerScroll = () => {
    const r = seccion.getBoundingClientRect();
    const recorrido = r.height - innerHeight;
    objetivo = recorrido > 0 ? Math.min(1, Math.max(0, -r.top / recorrido)) : 0;
  };
  const pintarCapas = (p) => {
    for (const c of capitulos) c.classList.toggle('activo', p >= +c.dataset.desde && p < +c.dataset.hasta);
    if (barra) barra.style.height = (p * 100).toFixed(1) + '%';
    if (pista) pista.style.opacity = p > .03 ? 0 : 1;
  };
  addEventListener('scroll', leerScroll, { passive: true });
  addEventListener('resize', leerScroll);
  leerScroll();

  if (menosMovimiento || !webglDisponible()) {
    document.body.classList.add('sin-3d');
    const sinEscena = () => pintarCapas(menosMovimiento ? 1 : objetivo);
    addEventListener('scroll', sinEscena, { passive: true }); sinEscena();
    return;
  }

  const movil = innerWidth < 760;
  const render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: !movil, powerPreference: 'high-performance' });
  render.setPixelRatio(Math.min(devicePixelRatio, movil ? 1.5 : 1.75));
  render.outputColorSpace = THREE.SRGBColorSpace;
  render.toneMapping = THREE.ACESFilmicToneMapping;
  render.toneMappingExposure = 1.15;
  const escena = new THREE.Scene();
  escena.background = new THREE.Color('#070304');
  escena.fog = new THREE.FogExp2('#070304', 0.018);
  const camara = new THREE.PerspectiveCamera(50, 1, .1, 140);

  const mOro = new THREE.MeshStandardMaterial({ color: '#c9a25a', roughness: .35, metalness: .85 });
  const mPared = new THREE.MeshStandardMaterial({ color: '#3a0f17', roughness: .9 });
  const mPiso = new THREE.MeshStandardMaterial({ color: '#2a0b10', roughness: 1 });
  const mMadera = new THREE.MeshStandardMaterial({ color: '#4a2a17', roughness: .6 });
  const mButaca = new THREE.MeshStandardMaterial({ color: '#8f1424', roughness: .7 });
  const mTelon = new THREE.MeshStandardMaterial({ color: '#9a0f22', roughness: .55, side: THREE.DoubleSide });
  const mCrema = new THREE.MeshStandardMaterial({ color: '#d9c9a8', roughness: .8 });

  const W = 26, BOCA = -14, FONDO = -26;
  // Sala
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(W, 60), mPiso); piso.rotation.x = -Math.PI / 2; piso.position.z = 2; escena.add(piso);
  const techo = new THREE.Mesh(new THREE.PlaneGeometry(W, 60), mCrema); techo.rotation.x = Math.PI / 2; techo.position.set(0, 18, 2); escena.add(techo);
  for (const l of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(60, 18), mPared); p.rotation.y = -l * Math.PI / 2; p.position.set(l * W / 2, 9, 2); escena.add(p);
  }
  const atras = new THREE.Mesh(new THREE.PlaneGeometry(W, 18), mPared); atras.position.set(0, 9, 30); atras.rotation.y = Math.PI; escena.add(atras);

  // Boca de escena: muro con hueco en arco y marco dorado
  const forma = new THREE.Shape();
  forma.moveTo(-W / 2, 0); forma.lineTo(W / 2, 0); forma.lineTo(W / 2, 18); forma.lineTo(-W / 2, 18); forma.lineTo(-W / 2, 0);
  const hueco = new THREE.Path();
  hueco.moveTo(-8, 1.4); hueco.lineTo(8, 1.4); hueco.lineTo(8, 10); hueco.quadraticCurveTo(8, 12.4, 0, 12.6); hueco.quadraticCurveTo(-8, 12.4, -8, 10); hueco.lineTo(-8, 1.4);
  forma.holes.push(hueco);
  const muroBoca = new THREE.Mesh(new THREE.ShapeGeometry(forma), mPared); muroBoca.position.z = BOCA; escena.add(muroBoca);
  const marcoPts = hueco.getPoints(40);
  const marco = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(marcoPts.map((v) => new THREE.Vector3(v.x, v.y, 0)), true), 120, .28, 10, true), mOro);
  marco.position.z = BOCA + .15; escena.add(marco);
  for (const l of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(.45, .55, 12, 20), mOro); col.position.set(l * 9.2, 7.4, BOCA + .4); escena.add(col);
  }
  const escudo = new THREE.Mesh(new THREE.CircleGeometry(.9, 40), mOro); escudo.position.set(0, 13.6, BOCA + .2); escena.add(escudo);

  // Escenario
  const tarima = new THREE.Mesh(new THREE.BoxGeometry(18, 1.4, 13), mMadera); tarima.position.set(0, .7, BOCA - 5.5); escena.add(tarima);
  const proscenio = new THREE.Mesh(new THREE.BoxGeometry(18, 1.4, 1.6, 1, 1, 1), mMadera); proscenio.position.set(0, .7, BOCA + .8); escena.add(proscenio);
  const candilejas = new THREE.Mesh(new THREE.BoxGeometry(15, .08, .1), new THREE.MeshBasicMaterial({ color: '#ffe2a8' }));
  candilejas.position.set(0, 1.45, BOCA + 1.5); escena.add(candilejas);
  const mFondo = new THREE.MeshBasicMaterial({ map: texturaEscenario(), color: new THREE.Color(.1, .1, .1), toneMapped: false });
  const fondo = new THREE.Mesh(new THREE.PlaneGeometry(18, 11), mFondo); fondo.position.set(0, 6.9, FONDO); escena.add(fondo);
  // Silueta de una actriz en el centro
  const actriz = new THREE.Group();
  const mSombra = new THREE.MeshStandardMaterial({ color: '#5a0d18', roughness: .85 });
  const falda = new THREE.Mesh(new THREE.ConeGeometry(.75, 1.9, 24), mSombra); falda.position.y = .95; actriz.add(falda);
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, .8, 16), mSombra); torso.position.y = 2.2; actriz.add(torso);
  const cabeza = new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 12), mSombra); cabeza.position.y = 2.82; actriz.add(cabeza);
  const brazo = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .9, 8), mSombra); brazo.position.set(.42, 2.6, 0); brazo.rotation.z = -1; actriz.add(brazo);
  actriz.position.set(1.2, 1.4, BOCA - 6); escena.add(actriz);

  // Telón: dos mitades que se recogen hacia los lados
  const mitades = [];
  for (const l of [-1, 1]) {
    const g = new THREE.PlaneGeometry(8.4, 11.6, 60, 1);
    g.translate(-l * 4.2, 0, 0); // el borde exterior queda en el origen
    const pos = g.attributes.position;
    const base = Float32Array.from(pos.array);
    const m = new THREE.Mesh(g, mTelon);
    m.position.set(l * 8.2, 7.2, BOCA - .5);
    escena.add(m);
    mitades.push({ m, g, base, l });
  }
  const bambalina = new THREE.Mesh(new THREE.PlaneGeometry(17, 1.8, 50, 1), mTelon);
  { const pos = bambalina.geometry.attributes.position; for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 3.4) * .14); bambalina.geometry.computeVertexNormals(); }
  bambalina.position.set(0, 12.2, BOCA - .3); escena.add(bambalina);

  // Butacas de platea
  const FILAS = 14, POR = 9;
  const cojin = new THREE.BoxGeometry(.72, .2, .65), resp = new THREE.BoxGeometry(.72, .9, .14);
  const n = FILAS * POR * 2;
  const iC = new THREE.InstancedMesh(cojin, mButaca, n), iR = new THREE.InstancedMesh(resp, mButaca, n);
  const mt = new THREE.Matrix4(); let k = 0;
  for (let f = 0; f < FILAS; f++) {
    const z = BOCA + 4.2 + f * 1.6, y = f * .14;
    for (let s = 0; s < POR * 2; s++) {
      const l = s < POR ? -1 : 1, i = s % POR;
      const curva = Math.pow(i / POR, 2) * .9; // las filas se curvan hacia el escenario
      const x = l * (1.3 + i * .86);
      mt.makeTranslation(x, y + .42, z - curva); iC.setMatrixAt(k, mt);
      mt.makeTranslation(x, y + .9, z - curva + .35); iR.setMatrixAt(k, mt);
      k++;
    }
  }
  escena.add(iC, iR);

  // Palcos laterales en dos niveles y balcón al fondo
  const lamparas = [];
  const mLampara = new THREE.MeshBasicMaterial({ color: '#ffcf86', toneMapped: false });
  for (const l of [-1, 1]) for (const nivel of [5, 8.6]) for (let i = 0; i < 4; i++) {
    const z = BOCA + 4 + i * 4.2;
    const frente = new THREE.Mesh(new THREE.BoxGeometry(.4, 1.1, 3.6), mCrema); frente.position.set(l * (W / 2 - 2.2), nivel, z); escena.add(frente);
    const borde = new THREE.Mesh(new THREE.BoxGeometry(.5, .12, 3.7), mOro); borde.position.set(l * (W / 2 - 2.2), nivel + .58, z); escena.add(borde);
    const fondoPalco = new THREE.Mesh(new THREE.BoxGeometry(2, 2.6, 3.6), mPared); fondoPalco.position.set(l * (W / 2 - 1.1), nivel + .7, z); escena.add(fondoPalco);
    const lam = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), mLampara.clone()); lam.position.set(l * (W / 2 - .25), nivel + 1.4, z); escena.add(lam); lamparas.push(lam);
  }
  const balcon = new THREE.Mesh(new THREE.BoxGeometry(W - 4.4, 1.1, .4), mCrema); balcon.position.set(0, 6.4, 13.5); escena.add(balcon);
  const balconOro = new THREE.Mesh(new THREE.BoxGeometry(W - 4.4, .12, .5), mOro); balconOro.position.set(0, 6.98, 13.5); escena.add(balconOro);
  const pisoBalcon = new THREE.Mesh(new THREE.BoxGeometry(W, .3, 16), mPiso); pisoBalcon.position.set(0, 5.85, 21.6); escena.add(pisoBalcon);

  // Lámpara de araña
  const arana = new THREE.Group();
  const mCristal = new THREE.MeshBasicMaterial({ color: '#fff1cf', toneMapped: false });
  for (let anillo = 0; anillo < 3; anillo++) {
    const r = 1.6 - anillo * .45, cant = 18 - anillo * 5;
    for (let i = 0; i < cant; i++) {
      const a = (i / cant) * Math.PI * 2;
      const gota = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), mCristal); gota.position.set(Math.cos(a) * r, -anillo * .45, Math.sin(a) * r); arana.add(gota);
    }
  }
  const aro = new THREE.Mesh(new THREE.TorusGeometry(1.6, .05, 8, 48), mOro); aro.rotation.x = Math.PI / 2; arana.add(aro);
  arana.position.set(0, 15.5, 2); escena.add(arana);

  // Luces
  const ambiente = new THREE.HemisphereLight('#ffe2b8', '#2a0a10', .5); escena.add(ambiente);
  const luzArana = new THREE.PointLight('#ffd49a', 120, 40, 1.4); luzArana.position.set(0, 14.5, 2); escena.add(luzArana);
  const luzTelon = new THREE.SpotLight('#ffcf8a', 260, 40, .55, .5, 1.2); luzTelon.position.set(0, 14, 2); luzTelon.target.position.set(0, 5, BOCA); escena.add(luzTelon, luzTelon.target);
  // Cañones de seguimiento sobre la actriz
  const canones = [];
  for (const [x, c] of [[-7, '#fff4dc'], [7, '#ffe2c2'], [0, '#ffd8a8']]) {
    const s = new THREE.SpotLight(c, 0, 50, .16, .45, 1); s.position.set(x, 15, 10); s.target = actriz; escena.add(s);
    const largo = new THREE.Vector3(x, 15, 10).distanceTo(actriz.position.clone().setY(1.6));
    const gCono = new THREE.CylinderGeometry(.12, 1.5, largo, 32, 1, true); gCono.translate(0, -largo / 2, 0); gCono.rotateX(-Math.PI / 2);
    const cono = new THREE.Mesh(gCono, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    cono.position.set(x, 15, 10); cono.lookAt(actriz.position.clone().setY(1.6)); escena.add(cono);
    canones.push({ s, cono });
  }
  const luzEscena = new THREE.PointLight('#ffd9a0', 0, 22, 1.3); luzEscena.position.set(0, 7, BOCA - 4); escena.add(luzEscena);

  if (imagenEscenario) { const cargador = new THREE.TextureLoader(); cargador.setCrossOrigin('anonymous'); cargador.load(imagenEscenario, (t) => { t.colorSpace = THREE.SRGBColorSpace; mFondo.map = t; mFondo.needsUpdate = true; actriz.visible = false; }, undefined, () => {}); }

  // Trayecto de la cámara
  const tray = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 8.4, 24), new THREE.Vector3(0, 8.2, 19), new THREE.Vector3(0, 6.2, 12),
    new THREE.Vector3(2.6, 4.4, 6), new THREE.Vector3(4, 3.6, 3), new THREE.Vector3(2.4, 3.2, -1),
    new THREE.Vector3(.8, 3, -3.5), new THREE.Vector3(.4, 2.9, -5.5),
  ]);
  const mira = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 7, BOCA), new THREE.Vector3(0, 6.6, BOCA), new THREE.Vector3(0, 6, BOCA - 3),
    new THREE.Vector3(-6, 6, 0), new THREE.Vector3(-11, 6.5, 2), new THREE.Vector3(-3, 4.5, BOCA),
    new THREE.Vector3(.6, 3.4, BOCA - 6), new THREE.Vector3(.8, 3.6, BOCA - 7),
  ]);

  const ajustar = () => {
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    render.setSize(w, h, false); camara.aspect = w / h; camara.fov = w / h < .8 ? 78 : 50; camara.updateProjectionMatrix();
  };
  addEventListener('resize', ajustar); ajustar();
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(seccion);
  const reloj = new THREE.Clock(), tmp = new THREE.Vector3();

  function cuadro() {
    requestAnimationFrame(cuadro);
    if (!visible) return;
    const dt = Math.min(reloj.getDelta(), .05);
    progreso += (objetivo - progreso) * Math.min(1, dt * 4.5);
    const p = progreso;
    pintarCapas(p);
    const t = suave(0, 1, p) * .5 + p * .5;
    tray.getPoint(Math.min(1, t), camara.position);
    mira.getPoint(Math.min(1, t), tmp);
    camara.position.y += Math.sin(reloj.elapsedTime * .6) * .02;
    camara.lookAt(tmp);

    // Telón: se abre entre .2 y .42, con ondas
    const abre = suave(.2, .42, p);
    const escala = 1 - abre * .82;
    for (const { m, g, base, l } of mitades) {
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x0 = base[i * 3], y0 = base[i * 3 + 1];
        const x = x0 * escala;
        const pliegue = Math.sin(x0 * (3 + abre * 6)) * (.16 + abre * .3);
        const recogido = abre * Math.pow(Math.max(0, (y0 + 5.8) / 11.6), 2) * .6; // la base se recoge un poco más
        pos.setXYZ(i, x + l * recogido * -x0 * .05, y0, pliegue);
      }
      pos.needsUpdate = true; g.computeVertexNormals();
      m.position.y = 7.2 + Math.sin(reloj.elapsedTime * 1.3 + l) * .01;
    }
    luzTelon.intensity = 260 * (1 - suave(.4, .6, p));

    // Luces de sala: se apagan entre .68 y .82
    const sala = 1 - suave(.66, .82, p);
    luzArana.intensity = 6 + 114 * sala;
    ambiente.intensity = .06 + .44 * sala;
    for (const lam of lamparas) lam.material.color.setRGB(1, .81, .53).multiplyScalar(.12 + .88 * sala);
    // Escenario: se ilumina al abrir el telón y los cañones entran al final
    const esc = suave(.25, .45, p);
    const can = suave(.72, .88, p);
    mFondo.color.setScalar(.1 + .55 * esc + .35 * can);
    luzEscena.intensity = 40 * esc + 30 * can;
    for (const { s, cono } of canones) { s.intensity = 320 * can; cono.material.opacity = .085 * can; }
    actriz.rotation.y = Math.sin(reloj.elapsedTime * .4) * .3;

    render.render(escena, camara);
  }
  cuadro();
}

function webglDisponible() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

function texturaEscenario() {
  const c = document.createElement('canvas'); c.width = 1600; c.height = 980;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 980);
  g.addColorStop(0, '#0e1a33'); g.addColorStop(.6, '#3b4f7a'); g.addColorStop(1, '#c79a6b');
  x.fillStyle = g; x.fillRect(0, 0, 1600, 980);
  x.fillStyle = 'rgba(255,244,214,.95)'; x.beginPath(); x.arc(1180, 260, 120, 0, Math.PI * 2); x.fill();
  // casa frente al mar, decorado pintado
  x.fillStyle = '#1a1220';
  x.fillRect(250, 430, 520, 380); x.beginPath(); x.moveTo(220, 440); x.lineTo(510, 250); x.lineTo(800, 440); x.fill();
  x.fillStyle = 'rgba(255,214,140,.85)';
  for (const [a, b] of [[320, 520], [460, 520], [600, 520], [320, 650], [600, 650]]) x.fillRect(a, b, 70, 90);
  x.fillStyle = '#121a2c'; x.beginPath(); x.moveTo(0, 800); for (let i = 0; i <= 1600; i += 50) x.lineTo(i, 800 + Math.sin(i / 90) * 16); x.lineTo(1600, 980); x.lineTo(0, 980); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
