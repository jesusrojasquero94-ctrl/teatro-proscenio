// Teatro Proscenio · datos de la demo. Obras, elencos, fechas y precios inventados.
// "fechas" son días contados desde hoy, para que la demo siempre muestre funciones próximas.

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

export const OBRAS = [
  {
    id: 'la-casa-de-las-mareas',
    titulo: 'La Casa de las Mareas',
    tipo: 'Drama',
    duracion: 95,
    edad: '+14',
    compania: 'Compañía Teatro del Morro',
    direccion: 'Dirección: Lucía Arreaza',
    sinopsis: 'Tres hermanas vuelven a la casa familiar frente al mar para venderla. La marea sube y los secretos también.',
    base: 18,
    fechas: [2, 3, 4, 9, 10, 11],
    hora: '7:30 p. m.',
    paleta: ['#1b0b10', '#7a1c2c', '#e9c98f'],
    destacada: true,
  },
  {
    id: 'el-lago-de-los-cisnes',
    titulo: 'El Lago de los Cisnes',
    tipo: 'Ballet',
    duracion: 120,
    edad: 'TP',
    compania: 'Ballet Juvenil de Oriente',
    direccion: 'Coreografía de repertorio, versión de la compañía',
    sinopsis: 'El clásico de Chaikovski con 40 bailarines en escena y orquesta grabada en sala. Dos actos con intermedio.',
    base: 25,
    fechas: [5, 6, 12, 13],
    hora: '6:00 p. m.',
    paleta: ['#0a1426', '#3c5a8a', '#f2efe6'],
  },
  {
    id: 'parranda-de-navidad',
    titulo: 'Parranda de Navidad',
    tipo: 'Musical · Familiar',
    duracion: 80,
    edad: 'TP',
    compania: 'Coro y Ensamble Proscenio',
    direccion: 'Dirección musical: Andrés Galindo',
    sinopsis: 'Gaitas, aguinaldos y villancicos en un recorrido por la Navidad venezolana, con coro infantil invitado.',
    base: 12,
    fechas: [7, 14, 15, 16, 20, 21],
    hora: '5:00 p. m.',
    paleta: ['#0d2015', '#b8322a', '#f4cf6b'],
  },
  {
    id: 'monologos-de-medianoche',
    titulo: 'Monólogos de Medianoche',
    tipo: 'Comedia · Stand-up',
    duracion: 90,
    edad: '+18',
    compania: 'Ciclo de humor Proscenio',
    direccion: 'Cuatro comediantes, una noche',
    sinopsis: 'Cuatro comediantes de oriente se turnan el micrófono. Nada está a salvo: ni el tráfico de la Intercomunal.',
    base: 15,
    fechas: [8, 15, 22],
    hora: '9:00 p. m.',
    paleta: ['#111', '#4a2c7a', '#ffcf5a'],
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
  { id: 'sala-principal', nombre: 'Sala principal', detalle: '480 butacas, foso de orquesta y parrilla de luces completa. Ideal para recitales y graduaciones.' },
  { id: 'sala-negra', nombre: 'Sala negra', detalle: '90 personas, formato flexible. Teatro íntimo, ensayos y presentaciones.' },
  { id: 'foyer', nombre: 'Foyer', detalle: 'Cócteles y bautizos de libros para 150 personas, con barra y piano.' },
];
