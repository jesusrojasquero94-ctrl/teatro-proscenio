// Teatro Proscenio · datos de la demo. Obras, elencos, fechas y precios inventados.
// "fechas" son días contados desde hoy, para que la demo siempre muestre funciones próximas.
// Precios de referencia: salas independientes de Caracas cobran de $10 a $12; grandes musicales y ballet, de $25 a $50.

// Imágenes generadas con Higgsfield (Nano Banana Pro). Se sirven redimensionadas en WebP.
const HF = 'https://d8j0ntlcm91z4.cloudfront.net/user_3KKbbKCHoIoKVE878Rigng0b1Wf/';
// Las fotos propias (prefijo «f:») viven en img/fotos/ dentro del sitio, en dos tamaños.
export const img = (archivo, ancho = 900) => {
  if (!archivo) return '';
  if (archivo.startsWith('f:')) return `img/fotos/${archivo.slice(2)}${ancho <= 800 ? '-800' : ''}.webp`;
  return `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(HF + archivo + '.png')}&w=${ancho}&q=80`;
};

export const FOTOS = {
  orquesta: 'f:orquesta',
  bailarina: 'f:bailarina',
  sala: 'f:sala',
  escenario: 'f:escenario',
  saludo: 'f:saludo',
  publico: 'f:ovacion',
  bastidores: 'hf_20261207_213955_8b41bdd8-e52e-4e7c-b82e-9262470c16ef',
  camerino: 'hf_20261207_213950_4ada272d-7a84-46a4-b722-e4e8ff1167fe',
  foyer: 'f:foyer',
  fachada: 'f:edificio',
};

export const TEATRO = {
  nombre: 'Teatro Proscenio',
  ciudad: 'Lechería, Anzoátegui',
  direccion: 'Calle Bolívar con Av. Principal, Lechería',
  whatsapp: '584248831167', // número de QIU para la demo; en cada cliente va el suyo
  taquilla: 'Taquilla: martes a domingo de 10:00 a. m. a 8:00 p. m.',
  capacidad: 480,
};

// Zonas del plano: precio por defecto y butacas disponibles de muestra
export const ZONAS = [
  { id: 'platea', nombre: 'Platea', detalle: 'Filas A a L, la mejor vista del escenario', factor: 1, total: 220 },
  { id: 'platea-alta', nombre: 'Platea alta', detalle: 'Filas M a S, ligeramente elevadas', factor: .75, total: 140 },
  { id: 'palcos', nombre: 'Palcos', detalle: 'Palcos laterales de 4 personas', factor: 1.4, total: 48 },
  { id: 'balcon', nombre: 'Balcón', detalle: 'Primer piso, vista completa de la puesta', factor: .55, total: 72 },
];

// Butacas exactas por zona (las filas de palcos son los palcos 1 a 12, de 4 puestos)
export const PLANOS = {
  platea: { filas: 'ABCDEFGHIJKL'.split(''), porFila: 18, pasillos: [5, 13], vip: [] },
  'platea-alta': { filas: 'MNOPQRS'.split(''), porFila: 20, pasillos: [6, 14], vip: [] },
  palcos: { filas: 'ABCDEFGHIJKL'.split(''), porFila: 4, pasillos: [], vip: [], palcos: true },
  balcon: { filas: 'TUVWXY'.split(''), porFila: 12, pasillos: [6], vip: [] },
};

export const OBRAS = [
  {
    id: 'la-casa-de-las-mareas', titulo: 'La Casa de las Mareas', tipo: 'Drama', duracion: 95, edad: '+14',
    compania: 'Compañía Teatro del Morro', direccion: 'Dirección: Lucía Arreaza',
    elenco: 'Marisela Lugo, Carolina Pinto, Ana Luisa Rengifo',
    sinopsis: 'Tres hermanas vuelven a la casa familiar frente al mar para venderla. La marea sube y los secretos también.',
    detalle: 'Un drama íntimo en una casona colonial de oriente. Una sola noche, tres hermanas y una herencia que nadie quiere aceptar. Ganadora del premio del público en el Festival de Teatro de Oriente.',
    base: 12, fechas: [2, 3, 4, 9, 10, 11], hora: '7:30 p. m.', paleta: ['#1b0b10', '#7a1c2c', '#e9c98f'], destacada: true,
    foto: 'hf_20261207_214132_e0537294-577a-4537-8162-14aba99e4356',
  },
  {
    id: 'el-cascanueces', titulo: 'El Cascanueces', tipo: 'Ballet · Navidad', duracion: 110, edad: 'TP',
    compania: 'Ballet Juvenil de Oriente', direccion: 'Música de Chaikovski · versión de la compañía',
    elenco: '45 bailarines y coro infantil invitado',
    sinopsis: 'La noche de Navidad, Clara recibe un cascanueces que cobra vida. El clásico que abre la temporada decembrina.',
    detalle: 'El ballet de Navidad por excelencia, con escenografía nueva y la nieve cayendo sobre el escenario. Dos actos con intermedio de 15 minutos. Ideal para ir en familia.',
    base: 25, fechas: [1, 4, 5, 6, 11, 12, 13, 14], hora: '5:00 p. m.', paleta: ['#2a0a10', '#9e1b2c', '#f2d38a'],
    foto: 'hf_20261208_142004_db9492a6-a1c0-4bc2-ad08-c8ca5c8a8488',
  },
  {
    id: 'parranda-de-navidad', titulo: 'Parranda de Navidad', tipo: 'Musical · Familiar', duracion: 80, edad: 'TP',
    compania: 'Coro y Ensamble Proscenio', direccion: 'Dirección musical: Andrés Galindo',
    elenco: 'Coro infantil Proscenio y músicos invitados',
    sinopsis: 'Gaitas, aguinaldos y villancicos en un recorrido por la Navidad venezolana, con cuatro, maracas y furruco.',
    detalle: 'Un concierto teatral para cantar en familia. Al final, la parranda baja del escenario y recorre la sala.',
    base: 10, fechas: [7, 14, 15, 16, 20, 21], hora: '4:00 p. m.', paleta: ['#0d2015', '#b8322a', '#f4cf6b'],
    foto: 'hf_20261208_141757_f5a85898-3883-4da5-b33b-155dc160a817',
  },
  {
    id: 'el-gigante-del-astillero', titulo: 'El Gigante del Astillero', tipo: 'Títeres · Infantil', duracion: 60, edad: 'TP',
    compania: 'Títeres La Bahía', direccion: 'Dirección: Rosa Mata',
    elenco: 'Cinco titiriteros y una marioneta de tres metros',
    sinopsis: 'Una marioneta gigante despierta en un astillero del Caribe y quiere aprender a navegar.',
    detalle: 'Teatro de títeres para niños de 3 a 10 años, con música en vivo y un taller de títeres después de la función de los domingos.',
    base: 8, fechas: [5, 6, 12, 13, 19, 20], hora: '11:00 a. m.', paleta: ['#0b3a4a', '#2aa6a6', '#f6c76b'],
    foto: 'hf_20261207_214141_183e6089-6aa7-46e5-be58-73eb41c10518',
  },
  {
    id: 'el-lago-de-los-cisnes', titulo: 'El Lago de los Cisnes', tipo: 'Danza contemporánea', duracion: 85, edad: 'TP',
    compania: 'Compañía Danza Mar', direccion: 'Coreografía: Daniel Rojas, a partir de Chaikovski',
    elenco: '16 bailarines',
    sinopsis: 'Una versión contemporánea del clásico, donde el lago es el mar Caribe y las telas azules se vuelven olas.',
    detalle: 'Danza contemporánea con 200 metros de tela azul en escena. Una experiencia visual para quienes nunca han ido a un ballet.',
    base: 18, fechas: [8, 9, 15, 16], hora: '7:00 p. m.', paleta: ['#0a1426', '#3c5a8a', '#f2efe6'],
    foto: 'hf_20261207_214145_535b5f25-6516-4e5f-bc71-e72944d4d5e3',
  },
  {
    id: 'monologos-de-medianoche', titulo: 'Monólogos de Medianoche', tipo: 'Comedia · Stand-up', duracion: 90, edad: '+18',
    compania: 'Ciclo de humor Proscenio', direccion: 'Cuatro comediantes, una noche',
    elenco: 'Elenco rotativo de comediantes de oriente',
    sinopsis: 'Cuatro comediantes se turnan el micrófono. Nada está a salvo: ni el tráfico de la Intercomunal.',
    detalle: 'Funciones de viernes a medianoche en la sala negra, con barra abierta antes y después del show.',
    base: 12, fechas: [3, 10, 17, 24], hora: '9:30 p. m.', paleta: ['#111', '#4a2c7a', '#ffcf5a'],
    foto: 'hf_20261207_214004_5561abcc-27ad-4ad8-8903-8c53ac01ddc5',
  },
];

export const ESCUELA = [
  { titulo: 'Teatro para niños', detalle: 'De 7 a 12 años · sábados 9:00 a. m.', precio: '$35 al mes' },
  { titulo: 'Actuación para adultos', detalle: 'Martes y jueves 6:30 p. m.', precio: '$45 al mes' },
  { titulo: 'Danza contemporánea', detalle: 'Lunes y miércoles 5:00 p. m.', precio: '$40 al mes' },
  { titulo: 'Oratoria y voz', detalle: 'Intensivo de 4 sábados', precio: '$60 el curso' },
];

export const ABONOS = [
  { nombre: 'Abono Temporada', precio: '$90', puntos: ['6 funciones de la temporada', 'Misma butaca reservada', 'Encuentro con el elenco'], destacado: true },
  { nombre: 'Abono Familia', precio: '$70', puntos: ['4 entradas para musicales y ballet', 'Niños menores de 12 a mitad de precio', 'Prioridad en funciones de Navidad'] },
  { nombre: 'Amigos del Proscenio', precio: '$15 al mes', puntos: ['15 % en todas las funciones', 'Preventa 48 horas antes', 'Ensayos generales abiertos'] },
];

export const ESPACIOS = [
  { id: 'sala-principal', foto: FOTOS.sala, nombre: 'Sala principal', detalle: '480 butacas, foso de orquesta y parrilla de luces completa. Ideal para recitales y graduaciones.' },
  { id: 'sala-negra', foto: FOTOS.bastidores, nombre: 'Sala negra', detalle: '90 personas, formato flexible. Teatro íntimo, ensayos y presentaciones.' },
  { id: 'foyer', foto: FOTOS.foyer, nombre: 'Foyer', detalle: 'Cócteles y bautizos de libros para 150 personas, con barra y piano.' },
];
