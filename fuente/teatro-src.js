(() => {
  var Zs = ["Teatro Teresa Carreño", "Trasnocho Cultural"],
    ul = [],
    Mi = {},
    fa = [
      {
        pct: "1 h",
        nombre: "Llega con tiempo",
        detalle: "En El Cascanueces las puertas abren una hora antes de cada función.",
        auto: !0,
      },
      {
        pct: "4+",
        nombre: "Edad mínima",
        detalle: "El Cascanueces no admite menores de 4 años, aunque tengan entrada.",
        auto: !0,
      },
      {
        pct: "Ref.",
        nombre: "Precios en dólares de referencia",
        detalle: "Se pagan en bolívares a la tasa del BCV del día.",
        auto: !0,
      },
      {
        pct: "En línea",
        nombre: "MakeTicket y taquillas del teatro",
        detalle: "Para El Cascanueces y Sonidos de Nuestra Navidad.",
      },
      {
        pct: "Taquilla",
        nombre: "Taquilla del Trasnocho Cultural",
        detalle: "En el C.C. Paseo Las Mercedes, nivel Trasnocho.",
      },
      {
        pct: "Política",
        nombre: "Cambios y reembolsos",
        detalle:
          "Las entradas de El Cascanueces no se cambian de fecha ni de localidad. Solo se reembolsan si se cancela la función.",
      },
    ],
    en = {
      riosreyna: {
        id: "riosreyna",
        nombre: "Sala Ríos Reyna",
        lugar: "Teatro Teresa Carreño",
        soloEn: "Teatro Teresa Carreño",
        detalle:
          "La sala grande del Teresa Carreño: 2.400 puestos entre platea y balcón, para ballet, ópera y conciertos sinfónicos.",
        filas: 16,
        bloques: [6, 16, 6],
        ancho: 0.6,
        pasillo: 1.2,
        paso: 1.02,
        sube: 0.27,
        primera: 6.6,
        pantalla: 12.5,
        hondo: 5,
        curva: 0.01,
        estilo: "palcos",
        tela: 0x8e1424,
        centro: [2, 9],
        mejor: "G14",
        corto: "ballet",
      },
      ribas: {
        id: "ribas",
        nombre: "Sala José Félix Ribas",
        lugar: "Teatro Teresa Carreño",
        soloEn: "Teatro Teresa Carreño",
        detalle:
          "Sala semicircular para 440 personas, pensada para la música de cámara. Sobre el público, las Pirámides vibrantes de su techo acústico.",
        filas: 11,
        bloques: [5, 12, 5],
        ancho: 0.58,
        pasillo: 1,
        paso: 1,
        sube: 0.3,
        primera: 4.4,
        pantalla: 9.2,
        hondo: 3.8,
        curva: 0.034,
        estilo: "piramides",
        tela: 0x6c1a26,
        centro: [2, 7],
        mejor: "E11",
        corto: "orquesta",
      },
      trasnocho: {
        id: "trasnocho",
        nombre: "Teatro Trasnocho",
        lugar: "Trasnocho Cultural · Las Mercedes",
        soloEn: "Trasnocho Cultural",
        detalle:
          "El teatro del Trasnocho Cultural, en el C.C. Paseo Las Mercedes: una sala íntima, de telón rojo, con el escenario a pocos pasos.",
        filas: 10,
        bloques: [3, 10, 3],
        ancho: 0.6,
        pasillo: 1.05,
        paso: 1.06,
        sube: 0.33,
        primera: 4.3,
        pantalla: 8.2,
        hondo: 3.5,
        estilo: "telon",
        tela: 0xb0142c,
        centro: [3, 6],
        mejor: "E8",
        corto: "saludo",
      },
    },
    dl = "11 de diciembre de 2026",
    Fe = [
      {
        id: "el-cascanueces",
        titulo: "El Cascanueces",
        sub: "30 aniversario",
        genero: "Ballet",
        clasif: "Desde 4 años",
        idioma: "Orquesta en vivo",
        yt: "6193D-3MnuE",
        canal: "Teatro Teresa Carreño",
        nota: "temporada 2021",
        sala: "riosreyna",
        tono: ["#5b1823", "#1b0709"],
        elenco:
          "Ballet Teresa Carreño y Orquesta Sinfónica Venezuela. Coreografía de Vicente Nebrada; música de Chaikovski.",
        sinopsis:
          "La versión de Vicente Nebrada cumple 30 años en la Sala Ríos Reyna, con la Orquesta Sinfónica Venezuela tocando en vivo.",
        fuente: ["MakeTicket", "https://maketicket.online/el-cascanueces-30-aniversario.html"],
        fechas: {
          "2026-12-11": [["3:00 p. m.", "Agotada"]],
          "2026-12-12": ["11:00 a. m.", "5:00 p. m."],
          "2026-12-13": ["11:00 a. m.", "5:00 p. m."],
          "2026-12-16": ["11:00 a. m.", "5:00 p. m."],
          "2026-12-17": ["11:00 a. m.", "5:00 p. m."],
          "2026-12-18": ["11:00 a. m.", "5:00 p. m."],
          "2026-12-19": ["11:00 a. m.", "5:00 p. m."],
          "2026-12-20": ["11:00 a. m.", "5:00 p. m."],
        },
        zonas: [
          { n: "Patio Central Bajo", p: 50, f: [0, 4], b: [1] },
          { n: "Patio Central Alto I", p: 45, f: [5, 9], b: [1] },
          { n: "Patio Central Alto II", p: 40, f: [10, 15], b: [1] },
          { n: "Patio Lateral", p: 40, f: [0, 11], b: [0, 2] },
          { n: "Patio Lateral, vista limitada", p: 35, f: [12, 15], b: [0, 2] },
        ],
        balcon: "Balcón, de $5 a $25 según la zona (no está en este plano).",
      },
      {
        id: "sonidos-de-nuestra-navidad",
        titulo: "Sonidos de Nuestra Navidad",
        genero: "Concierto",
        clasif: "Todo público",
        idioma: "Aguinaldos y música venezolana",
        video: "orquesta",
        sala: "ribas",
        tono: ["#1d3a35", "#08130f"],
        elenco:
          "Orquesta Típica Nacional y Coro Vicente Emilio Sojo, con los maestros Ángel Pérez y Ángel Rengifo Mendoza. Solistas: Ana Cecilia Loyo y Virgilio «Chusmita» Tirado.",
        sinopsis:
          "La Orquesta Típica Nacional cierra su temporada 2026 con el Coro Vicente Emilio Sojo como invitado.",
        precio: 10,
        desde: !0,
        fuente: ["MakeTicket", "https://maketicket.online/"],
        fechas: { "2026-12-12": ["3:00 p. m."] },
      },
      {
        id: "una-tarde-vienesa",
        titulo: "Una tarde vienesa",
        sub: "en Caracas",
        genero: "Concierto",
        clasif: "Todo público",
        idioma: "Valses y polkas",
        video: "orquesta",
        sala: "ribas",
        tono: ["#3d2f14", "#140f05"],
        elenco:
          "Orquesta de Cámara Simón Bolívar, bajo la dirección de Joshua Dos Santos.",
        sinopsis:
          "Valses y polkas de Johann Strauss II, Eduard Strauss y Josef Strauss. El concierto se trasladó a esta sala por logística.",
        precio: null,
        fuente: ["El Sistema", "https://elsistema.org.ve/"],
        fechas: { "2026-12-13": ["4:00 p. m."] },
      },
      {
        id: "camino-a-belen",
        titulo: "Camino a Belén",
        genero: "Concierto",
        clasif: "Todo público",
        idioma: "Música antigua y navideña",
        video: "escena",
        sala: "ribas",
        tono: ["#2c2346", "#0d0a17"],
        elenco:
          "Camerata de Caracas, bajo la dirección de su fundadora, Isabel Palacios.",
        sinopsis:
          "El concierto navideño de la Camerata de Caracas, en coproducción con la Embajada de España.",
        precio: null,
        fuente: ["Teatro Teresa Carreño", "https://www.teatroteresacarreno.gob.ve/"],
        fechas: {
          "2026-12-18": ["7:00 p. m."],
          "2026-12-19": ["7:00 p. m."],
        },
      },
      {
        id: "la-cenicienta-y-el-principe-vanidoso",
        titulo: "La Cenicienta",
        sub: "y el Príncipe Vanidoso",
        genero: "Teatro infantil",
        clasif: "Para toda la familia",
        idioma: "Comedia musical",
        video: "saludo",
        sala: "trasnocho",
        tono: ["#5a2b4d", "#1c0b17"],
        elenco:
          "Teatro Colibrí, con más de 20 artistas en escena. Dramaturgia de Víctor Hugo Gomes; producción y dirección general de José Manuel Ascensao.",
        sinopsis:
          "Abril vive maltratada por su madrastra, mientras un príncipe arruinado y vanidoso exige un gran baile para elegir esposa. Un hada madrina argentina se encarga del resto.",
        precio: 18,
        fuente: ["Trasnocho Cultural", "https://www.trasnochocultural.com/"],
        fechas: {
          "2026-12-12": ["3:00 p. m."],
          "2026-12-13": ["3:00 p. m."],
        },
      },
    ],
    pa = [
      { id: "ballet", titulo: "Ensayo en escena", salas: {}, recorte: null, tono: ["#2b211b", "#0d0907"] },
      { id: "orquesta", titulo: "La orquesta en escena", salas: {}, recorte: null, tono: ["#3a2a17", "#120c06"] },
      { id: "saludo", titulo: "El saludo final", salas: {}, recorte: null, tono: ["#3b2a18", "#120c07"] },
    ],
    as = [];
  /**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   */ var bu = 0,
    fl = 1,
    Su = 2;
  var Eh = 1,
    Eu = 2,
    Sn = 3,
    Wn = 0,
    Pe = 1,
    an = 2,
    Vn = 0,
    ki = 1,
    Wi = 2,
    pl = 3,
    ml = 4,
    wu = 5,
    ci = 100,
    Tu = 101,
    Au = 102,
    Cu = 103,
    Ru = 104,
    Iu = 200,
    Pu = 201,
    Lu = 202,
    Du = 203,
    Ya = 204,
    Za = 205,
    Uu = 206,
    Nu = 207,
    Fu = 208,
    Ou = 209,
    Bu = 210,
    zu = 211,
    ku = 212,
    Hu = 213,
    Vu = 214,
    Ja = 0,
    Ka = 1,
    ja = 2,
    Xi = 3,
    Qa = 4,
    to = 5,
    eo = 6,
    no = 7,
    yc = 0,
    Gu = 1,
    Wu = 2,
    Gn = 0,
    Xu = 1,
    $u = 2,
    qu = 3,
    Mc = 4,
    Yu = 5,
    Zu = 6,
    Ju = 7;
  var wh = 300,
    $i = 301,
    qi = 302,
    io = 303,
    so = 304,
    jr = 306,
    ro = 1e3,
    ui = 1001,
    ao = 1002,
    ze = 1003,
    Ku = 1004;
  var Js = 1005;
  var qe = 1006,
    ma = 1007;
  var di = 1008;
  var An = 1009,
    Th = 1010,
    Ah = 1011,
    Ms = 1012,
    bc = 1013,
    fi = 1014,
    fn = 1015,
    Ls = 1016,
    Sc = 1017,
    Ec = 1018,
    Yi = 1020,
    Ch = 35902,
    Rh = 1021,
    Ih = 1022,
    on = 1023,
    Ph = 1024,
    Lh = 1025,
    Hi = 1026,
    Zi = 1027,
    wc = 1028,
    Tc = 1029,
    Dh = 1030,
    Ac = 1031;
  var Cc = 1033,
    br = 33776,
    Sr = 33777,
    Er = 33778,
    wr = 33779,
    oo = 35840,
    co = 35841,
    lo = 35842,
    ho = 35843,
    uo = 36196,
    fo = 37492,
    po = 37496,
    mo = 37808,
    go = 37809,
    _o = 37810,
    xo = 37811,
    vo = 37812,
    yo = 37813,
    Mo = 37814,
    bo = 37815,
    So = 37816,
    Eo = 37817,
    wo = 37818,
    To = 37819,
    Ao = 37820,
    Co = 37821,
    Tr = 36492,
    Ro = 36494,
    Io = 36495,
    Uh = 36283,
    Po = 36284,
    Lo = 36285,
    Do = 36286;
  var Ar = 2300,
    Uo = 2301,
    ga = 2302,
    gl = 2400,
    _l = 2401,
    xl = 2402;
  var ju = 3200,
    Qu = 3201;
  var Rc = 0,
    td = 1,
    Hn = "",
    fe = "srgb",
    Qi = "srgb-linear",
    Qr = "linear",
    Kt = "srgb";
  var bi = 7680;
  var vl = 519,
    ed = 512,
    nd = 513,
    id = 514,
    Nh = 515,
    sd = 516,
    rd = 517,
    ad = 518,
    od = 519,
    yl = 35044;
  var Ml = "300 es",
    wn = 2e3,
    Cr = 2001,
    Xn = class {
      addEventListener(t, e) {
        this._listeners === void 0 && (this._listeners = {});
        let n = this._listeners;
        (n[t] === void 0 && (n[t] = []),
          n[t].indexOf(e) === -1 && n[t].push(e));
      }
      hasEventListener(t, e) {
        if (this._listeners === void 0) return !1;
        let n = this._listeners;
        return n[t] !== void 0 && n[t].indexOf(e) !== -1;
      }
      removeEventListener(t, e) {
        if (this._listeners === void 0) return;
        let s = this._listeners[t];
        if (s !== void 0) {
          let r = s.indexOf(e);
          r !== -1 && s.splice(r, 1);
        }
      }
      dispatchEvent(t) {
        if (this._listeners === void 0) return;
        let n = this._listeners[t.type];
        if (n !== void 0) {
          t.target = this;
          let s = n.slice(0);
          for (let r = 0, a = s.length; r < a; r++) s[r].call(this, t);
          t.target = null;
        }
      }
    },
    be = [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "0a",
      "0b",
      "0c",
      "0d",
      "0e",
      "0f",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17",
      "18",
      "19",
      "1a",
      "1b",
      "1c",
      "1d",
      "1e",
      "1f",
      "20",
      "21",
      "22",
      "23",
      "24",
      "25",
      "26",
      "27",
      "28",
      "29",
      "2a",
      "2b",
      "2c",
      "2d",
      "2e",
      "2f",
      "30",
      "31",
      "32",
      "33",
      "34",
      "35",
      "36",
      "37",
      "38",
      "39",
      "3a",
      "3b",
      "3c",
      "3d",
      "3e",
      "3f",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47",
      "48",
      "49",
      "4a",
      "4b",
      "4c",
      "4d",
      "4e",
      "4f",
      "50",
      "51",
      "52",
      "53",
      "54",
      "55",
      "56",
      "57",
      "58",
      "59",
      "5a",
      "5b",
      "5c",
      "5d",
      "5e",
      "5f",
      "60",
      "61",
      "62",
      "63",
      "64",
      "65",
      "66",
      "67",
      "68",
      "69",
      "6a",
      "6b",
      "6c",
      "6d",
      "6e",
      "6f",
      "70",
      "71",
      "72",
      "73",
      "74",
      "75",
      "76",
      "77",
      "78",
      "79",
      "7a",
      "7b",
      "7c",
      "7d",
      "7e",
      "7f",
      "80",
      "81",
      "82",
      "83",
      "84",
      "85",
      "86",
      "87",
      "88",
      "89",
      "8a",
      "8b",
      "8c",
      "8d",
      "8e",
      "8f",
      "90",
      "91",
      "92",
      "93",
      "94",
      "95",
      "96",
      "97",
      "98",
      "99",
      "9a",
      "9b",
      "9c",
      "9d",
      "9e",
      "9f",
      "a0",
      "a1",
      "a2",
      "a3",
      "a4",
      "a5",
      "a6",
      "a7",
      "a8",
      "a9",
      "aa",
      "ab",
      "ac",
      "ad",
      "ae",
      "af",
      "b0",
      "b1",
      "b2",
      "b3",
      "b4",
      "b5",
      "b6",
      "b7",
      "b8",
      "b9",
      "ba",
      "bb",
      "bc",
      "bd",
      "be",
      "bf",
      "c0",
      "c1",
      "c2",
      "c3",
      "c4",
      "c5",
      "c6",
      "c7",
      "c8",
      "c9",
      "ca",
      "cb",
      "cc",
      "cd",
      "ce",
      "cf",
      "d0",
      "d1",
      "d2",
      "d3",
      "d4",
      "d5",
      "d6",
      "d7",
      "d8",
      "d9",
      "da",
      "db",
      "dc",
      "dd",
      "de",
      "df",
      "e0",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "e7",
      "e8",
      "e9",
      "ea",
      "eb",
      "ec",
      "ed",
      "ee",
      "ef",
      "f0",
      "f1",
      "f2",
      "f3",
      "f4",
      "f5",
      "f6",
      "f7",
      "f8",
      "f9",
      "fa",
      "fb",
      "fc",
      "fd",
      "fe",
      "ff",
    ],
    bl = 1234567,
    gs = Math.PI / 180,
    bs = 180 / Math.PI;
  function ts() {
    let i = (Math.random() * 4294967295) | 0,
      t = (Math.random() * 4294967295) | 0,
      e = (Math.random() * 4294967295) | 0,
      n = (Math.random() * 4294967295) | 0;
    return (
      be[i & 255] +
      be[(i >> 8) & 255] +
      be[(i >> 16) & 255] +
      be[(i >> 24) & 255] +
      "-" +
      be[t & 255] +
      be[(t >> 8) & 255] +
      "-" +
      be[((t >> 16) & 15) | 64] +
      be[(t >> 24) & 255] +
      "-" +
      be[(e & 63) | 128] +
      be[(e >> 8) & 255] +
      "-" +
      be[(e >> 16) & 255] +
      be[(e >> 24) & 255] +
      be[n & 255] +
      be[(n >> 8) & 255] +
      be[(n >> 16) & 255] +
      be[(n >> 24) & 255]
    ).toLowerCase();
  }
  function xe(i, t, e) {
    return Math.max(t, Math.min(e, i));
  }
  function Ic(i, t) {
    return ((i % t) + t) % t;
  }
  function cd(i, t, e, n, s) {
    return n + ((i - t) * (s - n)) / (e - t);
  }
  function ld(i, t, e) {
    return i !== t ? (e - i) / (t - i) : 0;
  }
  function _s(i, t, e) {
    return (1 - e) * i + e * t;
  }
  function hd(i, t, e, n) {
    return _s(i, t, 1 - Math.exp(-e * n));
  }
  function ud(i, t = 1) {
    return t - Math.abs(Ic(i, t * 2) - t);
  }
  function dd(i, t, e) {
    return i <= t
      ? 0
      : i >= e
        ? 1
        : ((i = (i - t) / (e - t)), i * i * (3 - 2 * i));
  }
  function fd(i, t, e) {
    return i <= t
      ? 0
      : i >= e
        ? 1
        : ((i = (i - t) / (e - t)), i * i * i * (i * (i * 6 - 15) + 10));
  }
  function pd(i, t) {
    return i + Math.floor(Math.random() * (t - i + 1));
  }
  function md(i, t) {
    return i + Math.random() * (t - i);
  }
  function gd(i) {
    return i * (0.5 - Math.random());
  }
  function _d(i) {
    i !== void 0 && (bl = i);
    let t = (bl += 1831565813);
    return (
      (t = Math.imul(t ^ (t >>> 15), t | 1)),
      (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  }
  function xd(i) {
    return i * gs;
  }
  function vd(i) {
    return i * bs;
  }
  function yd(i) {
    return (i & (i - 1)) === 0 && i !== 0;
  }
  function Md(i) {
    return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
  }
  function bd(i) {
    return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
  }
  function Sd(i, t, e, n, s) {
    let r = Math.cos,
      a = Math.sin,
      o = r(e / 2),
      c = a(e / 2),
      l = r((t + n) / 2),
      h = a((t + n) / 2),
      d = r((t - n) / 2),
      u = a((t - n) / 2),
      f = r((n - t) / 2),
      g = a((n - t) / 2);
    switch (s) {
      case "XYX":
        i.set(o * h, c * d, c * u, o * l);
        break;
      case "YZY":
        i.set(c * u, o * h, c * d, o * l);
        break;
      case "ZXZ":
        i.set(c * d, c * u, o * h, o * l);
        break;
      case "XZX":
        i.set(o * h, c * g, c * f, o * l);
        break;
      case "YXY":
        i.set(c * f, o * h, c * g, o * l);
        break;
      case "ZYZ":
        i.set(c * g, c * f, o * h, o * l);
        break;
      default:
        console.warn(
          "THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " +
            s,
        );
    }
  }
  function Oi(i, t) {
    switch (t.constructor) {
      case Float32Array:
        return i;
      case Uint32Array:
        return i / 4294967295;
      case Uint16Array:
        return i / 65535;
      case Uint8Array:
        return i / 255;
      case Int32Array:
        return Math.max(i / 2147483647, -1);
      case Int16Array:
        return Math.max(i / 32767, -1);
      case Int8Array:
        return Math.max(i / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function Ae(i, t) {
    switch (t.constructor) {
      case Float32Array:
        return i;
      case Uint32Array:
        return Math.round(i * 4294967295);
      case Uint16Array:
        return Math.round(i * 65535);
      case Uint8Array:
        return Math.round(i * 255);
      case Int32Array:
        return Math.round(i * 2147483647);
      case Int16Array:
        return Math.round(i * 32767);
      case Int8Array:
        return Math.round(i * 127);
      default:
        throw new Error("Invalid component type.");
    }
  }
  var Ds = {
      DEG2RAD: gs,
      RAD2DEG: bs,
      generateUUID: ts,
      clamp: xe,
      euclideanModulo: Ic,
      mapLinear: cd,
      inverseLerp: ld,
      lerp: _s,
      damp: hd,
      pingpong: ud,
      smoothstep: dd,
      smootherstep: fd,
      randInt: pd,
      randFloat: md,
      randFloatSpread: gd,
      seededRandom: _d,
      degToRad: xd,
      radToDeg: vd,
      isPowerOfTwo: yd,
      ceilPowerOfTwo: Md,
      floorPowerOfTwo: bd,
      setQuaternionFromProperEuler: Sd,
      normalize: Ae,
      denormalize: Oi,
    },
    pt = class i {
      constructor(t = 0, e = 0) {
        ((i.prototype.isVector2 = !0), (this.x = t), (this.y = e));
      }
      get width() {
        return this.x;
      }
      set width(t) {
        this.x = t;
      }
      get height() {
        return this.y;
      }
      set height(t) {
        this.y = t;
      }
      set(t, e) {
        return ((this.x = t), (this.y = e), this);
      }
      setScalar(t) {
        return ((this.x = t), (this.y = t), this);
      }
      setX(t) {
        return ((this.x = t), this);
      }
      setY(t) {
        return ((this.y = t), this);
      }
      setComponent(t, e) {
        switch (t) {
          case 0:
            this.x = e;
            break;
          case 1:
            this.y = e;
            break;
          default:
            throw new Error("index is out of range: " + t);
        }
        return this;
      }
      getComponent(t) {
        switch (t) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          default:
            throw new Error("index is out of range: " + t);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y);
      }
      copy(t) {
        return ((this.x = t.x), (this.y = t.y), this);
      }
      add(t) {
        return ((this.x += t.x), (this.y += t.y), this);
      }
      addScalar(t) {
        return ((this.x += t), (this.y += t), this);
      }
      addVectors(t, e) {
        return ((this.x = t.x + e.x), (this.y = t.y + e.y), this);
      }
      addScaledVector(t, e) {
        return ((this.x += t.x * e), (this.y += t.y * e), this);
      }
      sub(t) {
        return ((this.x -= t.x), (this.y -= t.y), this);
      }
      subScalar(t) {
        return ((this.x -= t), (this.y -= t), this);
      }
      subVectors(t, e) {
        return ((this.x = t.x - e.x), (this.y = t.y - e.y), this);
      }
      multiply(t) {
        return ((this.x *= t.x), (this.y *= t.y), this);
      }
      multiplyScalar(t) {
        return ((this.x *= t), (this.y *= t), this);
      }
      divide(t) {
        return ((this.x /= t.x), (this.y /= t.y), this);
      }
      divideScalar(t) {
        return this.multiplyScalar(1 / t);
      }
      applyMatrix3(t) {
        let e = this.x,
          n = this.y,
          s = t.elements;
        return (
          (this.x = s[0] * e + s[3] * n + s[6]),
          (this.y = s[1] * e + s[4] * n + s[7]),
          this
        );
      }
      min(t) {
        return (
          (this.x = Math.min(this.x, t.x)),
          (this.y = Math.min(this.y, t.y)),
          this
        );
      }
      max(t) {
        return (
          (this.x = Math.max(this.x, t.x)),
          (this.y = Math.max(this.y, t.y)),
          this
        );
      }
      clamp(t, e) {
        return (
          (this.x = Math.max(t.x, Math.min(e.x, this.x))),
          (this.y = Math.max(t.y, Math.min(e.y, this.y))),
          this
        );
      }
      clampScalar(t, e) {
        return (
          (this.x = Math.max(t, Math.min(e, this.x))),
          (this.y = Math.max(t, Math.min(e, this.y))),
          this
        );
      }
      clampLength(t, e) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(
          Math.max(t, Math.min(e, n)),
        );
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          this
        );
      }
      negate() {
        return ((this.x = -this.x), (this.y = -this.y), this);
      }
      dot(t) {
        return this.x * t.x + this.y * t.y;
      }
      cross(t) {
        return this.x * t.y - this.y * t.x;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      angle() {
        return Math.atan2(-this.y, -this.x) + Math.PI;
      }
      angleTo(t) {
        let e = Math.sqrt(this.lengthSq() * t.lengthSq());
        if (e === 0) return Math.PI / 2;
        let n = this.dot(t) / e;
        return Math.acos(xe(n, -1, 1));
      }
      distanceTo(t) {
        return Math.sqrt(this.distanceToSquared(t));
      }
      distanceToSquared(t) {
        let e = this.x - t.x,
          n = this.y - t.y;
        return e * e + n * n;
      }
      manhattanDistanceTo(t) {
        return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
      }
      setLength(t) {
        return this.normalize().multiplyScalar(t);
      }
      lerp(t, e) {
        return (
          (this.x += (t.x - this.x) * e),
          (this.y += (t.y - this.y) * e),
          this
        );
      }
      lerpVectors(t, e, n) {
        return (
          (this.x = t.x + (e.x - t.x) * n),
          (this.y = t.y + (e.y - t.y) * n),
          this
        );
      }
      equals(t) {
        return t.x === this.x && t.y === this.y;
      }
      fromArray(t, e = 0) {
        return ((this.x = t[e]), (this.y = t[e + 1]), this);
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.x), (t[e + 1] = this.y), t);
      }
      fromBufferAttribute(t, e) {
        return ((this.x = t.getX(e)), (this.y = t.getY(e)), this);
      }
      rotateAround(t, e) {
        let n = Math.cos(e),
          s = Math.sin(e),
          r = this.x - t.x,
          a = this.y - t.y;
        return (
          (this.x = r * n - a * s + t.x),
          (this.y = r * s + a * n + t.y),
          this
        );
      }
      random() {
        return ((this.x = Math.random()), (this.y = Math.random()), this);
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y);
      }
    },
    Dt = class i {
      constructor(t, e, n, s, r, a, o, c, l) {
        ((i.prototype.isMatrix3 = !0),
          (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
          t !== void 0 && this.set(t, e, n, s, r, a, o, c, l));
      }
      set(t, e, n, s, r, a, o, c, l) {
        let h = this.elements;
        return (
          (h[0] = t),
          (h[1] = s),
          (h[2] = o),
          (h[3] = e),
          (h[4] = r),
          (h[5] = c),
          (h[6] = n),
          (h[7] = a),
          (h[8] = l),
          this
        );
      }
      identity() {
        return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
      }
      copy(t) {
        let e = this.elements,
          n = t.elements;
        return (
          (e[0] = n[0]),
          (e[1] = n[1]),
          (e[2] = n[2]),
          (e[3] = n[3]),
          (e[4] = n[4]),
          (e[5] = n[5]),
          (e[6] = n[6]),
          (e[7] = n[7]),
          (e[8] = n[8]),
          this
        );
      }
      extractBasis(t, e, n) {
        return (
          t.setFromMatrix3Column(this, 0),
          e.setFromMatrix3Column(this, 1),
          n.setFromMatrix3Column(this, 2),
          this
        );
      }
      setFromMatrix4(t) {
        let e = t.elements;
        return (
          this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]),
          this
        );
      }
      multiply(t) {
        return this.multiplyMatrices(this, t);
      }
      premultiply(t) {
        return this.multiplyMatrices(t, this);
      }
      multiplyMatrices(t, e) {
        let n = t.elements,
          s = e.elements,
          r = this.elements,
          a = n[0],
          o = n[3],
          c = n[6],
          l = n[1],
          h = n[4],
          d = n[7],
          u = n[2],
          f = n[5],
          g = n[8],
          _ = s[0],
          m = s[3],
          p = s[6],
          E = s[1],
          b = s[4],
          x = s[7],
          C = s[2],
          w = s[5],
          A = s[8];
        return (
          (r[0] = a * _ + o * E + c * C),
          (r[3] = a * m + o * b + c * w),
          (r[6] = a * p + o * x + c * A),
          (r[1] = l * _ + h * E + d * C),
          (r[4] = l * m + h * b + d * w),
          (r[7] = l * p + h * x + d * A),
          (r[2] = u * _ + f * E + g * C),
          (r[5] = u * m + f * b + g * w),
          (r[8] = u * p + f * x + g * A),
          this
        );
      }
      multiplyScalar(t) {
        let e = this.elements;
        return (
          (e[0] *= t),
          (e[3] *= t),
          (e[6] *= t),
          (e[1] *= t),
          (e[4] *= t),
          (e[7] *= t),
          (e[2] *= t),
          (e[5] *= t),
          (e[8] *= t),
          this
        );
      }
      determinant() {
        let t = this.elements,
          e = t[0],
          n = t[1],
          s = t[2],
          r = t[3],
          a = t[4],
          o = t[5],
          c = t[6],
          l = t[7],
          h = t[8];
        return (
          e * a * h - e * o * l - n * r * h + n * o * c + s * r * l - s * a * c
        );
      }
      invert() {
        let t = this.elements,
          e = t[0],
          n = t[1],
          s = t[2],
          r = t[3],
          a = t[4],
          o = t[5],
          c = t[6],
          l = t[7],
          h = t[8],
          d = h * a - o * l,
          u = o * c - h * r,
          f = l * r - a * c,
          g = e * d + n * u + s * f;
        if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        let _ = 1 / g;
        return (
          (t[0] = d * _),
          (t[1] = (s * l - h * n) * _),
          (t[2] = (o * n - s * a) * _),
          (t[3] = u * _),
          (t[4] = (h * e - s * c) * _),
          (t[5] = (s * r - o * e) * _),
          (t[6] = f * _),
          (t[7] = (n * c - l * e) * _),
          (t[8] = (a * e - n * r) * _),
          this
        );
      }
      transpose() {
        let t,
          e = this.elements;
        return (
          (t = e[1]),
          (e[1] = e[3]),
          (e[3] = t),
          (t = e[2]),
          (e[2] = e[6]),
          (e[6] = t),
          (t = e[5]),
          (e[5] = e[7]),
          (e[7] = t),
          this
        );
      }
      getNormalMatrix(t) {
        return this.setFromMatrix4(t).invert().transpose();
      }
      transposeIntoArray(t) {
        let e = this.elements;
        return (
          (t[0] = e[0]),
          (t[1] = e[3]),
          (t[2] = e[6]),
          (t[3] = e[1]),
          (t[4] = e[4]),
          (t[5] = e[7]),
          (t[6] = e[2]),
          (t[7] = e[5]),
          (t[8] = e[8]),
          this
        );
      }
      setUvTransform(t, e, n, s, r, a, o) {
        let c = Math.cos(r),
          l = Math.sin(r);
        return (
          this.set(
            n * c,
            n * l,
            -n * (c * a + l * o) + a + t,
            -s * l,
            s * c,
            -s * (-l * a + c * o) + o + e,
            0,
            0,
            1,
          ),
          this
        );
      }
      scale(t, e) {
        return (this.premultiply(_a.makeScale(t, e)), this);
      }
      rotate(t) {
        return (this.premultiply(_a.makeRotation(-t)), this);
      }
      translate(t, e) {
        return (this.premultiply(_a.makeTranslation(t, e)), this);
      }
      makeTranslation(t, e) {
        return (
          t.isVector2
            ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1)
            : this.set(1, 0, t, 0, 1, e, 0, 0, 1),
          this
        );
      }
      makeRotation(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (this.set(e, -n, 0, n, e, 0, 0, 0, 1), this);
      }
      makeScale(t, e) {
        return (this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this);
      }
      equals(t) {
        let e = this.elements,
          n = t.elements;
        for (let s = 0; s < 9; s++) if (e[s] !== n[s]) return !1;
        return !0;
      }
      fromArray(t, e = 0) {
        for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
        return this;
      }
      toArray(t = [], e = 0) {
        let n = this.elements;
        return (
          (t[e] = n[0]),
          (t[e + 1] = n[1]),
          (t[e + 2] = n[2]),
          (t[e + 3] = n[3]),
          (t[e + 4] = n[4]),
          (t[e + 5] = n[5]),
          (t[e + 6] = n[6]),
          (t[e + 7] = n[7]),
          (t[e + 8] = n[8]),
          t
        );
      }
      clone() {
        return new this.constructor().fromArray(this.elements);
      }
    },
    _a = new Dt();
  function Fh(i) {
    for (let t = i.length - 1; t >= 0; --t) if (i[t] >= 65535) return !0;
    return !1;
  }
  function Rr(i) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", i);
  }
  function Ed() {
    let i = Rr("canvas");
    return ((i.style.display = "block"), i);
  }
  var Sl = {};
  function ps(i) {
    i in Sl || ((Sl[i] = !0), console.warn(i));
  }
  function wd(i, t, e) {
    return new Promise(function (n, s) {
      function r() {
        switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
          case i.WAIT_FAILED:
            s();
            break;
          case i.TIMEOUT_EXPIRED:
            setTimeout(r, e);
            break;
          default:
            n();
        }
      }
      setTimeout(r, e);
    });
  }
  function Td(i) {
    let t = i.elements;
    ((t[2] = 0.5 * t[2] + 0.5 * t[3]),
      (t[6] = 0.5 * t[6] + 0.5 * t[7]),
      (t[10] = 0.5 * t[10] + 0.5 * t[11]),
      (t[14] = 0.5 * t[14] + 0.5 * t[15]));
  }
  function Ad(i) {
    let t = i.elements;
    t[11] === -1
      ? ((t[10] = -t[10] - 1), (t[14] = -t[14]))
      : ((t[10] = -t[10]), (t[14] = -t[14] + 1));
  }
  var Gt = {
    enabled: !0,
    workingColorSpace: Qi,
    spaces: {},
    convert: function (i, t, e) {
      return (
        this.enabled === !1 ||
          t === e ||
          !t ||
          !e ||
          (this.spaces[t].transfer === Kt &&
            ((i.r = Tn(i.r)), (i.g = Tn(i.g)), (i.b = Tn(i.b))),
          this.spaces[t].primaries !== this.spaces[e].primaries &&
            (i.applyMatrix3(this.spaces[t].toXYZ),
            i.applyMatrix3(this.spaces[e].fromXYZ)),
          this.spaces[e].transfer === Kt &&
            ((i.r = Vi(i.r)), (i.g = Vi(i.g)), (i.b = Vi(i.b)))),
        i
      );
    },
    fromWorkingColorSpace: function (i, t) {
      return this.convert(i, this.workingColorSpace, t);
    },
    toWorkingColorSpace: function (i, t) {
      return this.convert(i, t, this.workingColorSpace);
    },
    getPrimaries: function (i) {
      return this.spaces[i].primaries;
    },
    getTransfer: function (i) {
      return i === Hn ? Qr : this.spaces[i].transfer;
    },
    getLuminanceCoefficients: function (i, t = this.workingColorSpace) {
      return i.fromArray(this.spaces[t].luminanceCoefficients);
    },
    define: function (i) {
      Object.assign(this.spaces, i);
    },
    _getMatrix: function (i, t, e) {
      return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ);
    },
    _getDrawingBufferColorSpace: function (i) {
      return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function (i = this.workingColorSpace) {
      return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
    },
  };
  function Tn(i) {
    return i < 0.04045
      ? i * 0.0773993808
      : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
  }
  function Vi(i) {
    return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
  }
  var El = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    wl = [0.2126, 0.7152, 0.0722],
    Tl = [0.3127, 0.329],
    Al = new Dt().set(
      0.4123908,
      0.3575843,
      0.1804808,
      0.212639,
      0.7151687,
      0.0721923,
      0.0193308,
      0.1191948,
      0.9505322,
    ),
    Cl = new Dt().set(
      3.2409699,
      -1.5373832,
      -0.4986108,
      -0.9692436,
      1.8759675,
      0.0415551,
      0.0556301,
      -0.203977,
      1.0569715,
    );
  Gt.define({
    [Qi]: {
      primaries: El,
      whitePoint: Tl,
      transfer: Qr,
      toXYZ: Al,
      fromXYZ: Cl,
      luminanceCoefficients: wl,
      workingColorSpaceConfig: { unpackColorSpace: fe },
      outputColorSpaceConfig: { drawingBufferColorSpace: fe },
    },
    [fe]: {
      primaries: El,
      whitePoint: Tl,
      transfer: Kt,
      toXYZ: Al,
      fromXYZ: Cl,
      luminanceCoefficients: wl,
      outputColorSpaceConfig: { drawingBufferColorSpace: fe },
    },
  });
  var Si,
    No = class {
      static getDataURL(t) {
        if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
          return t.src;
        let e;
        if (t instanceof HTMLCanvasElement) e = t;
        else {
          (Si === void 0 && (Si = Rr("canvas")),
            (Si.width = t.width),
            (Si.height = t.height));
          let n = Si.getContext("2d");
          (t instanceof ImageData
            ? n.putImageData(t, 0, 0)
            : n.drawImage(t, 0, 0, t.width, t.height),
            (e = Si));
        }
        return e.width > 2048 || e.height > 2048
          ? (console.warn(
              "THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",
              t,
            ),
            e.toDataURL("image/jpeg", 0.6))
          : e.toDataURL("image/png");
      }
      static sRGBToLinear(t) {
        if (
          (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && t instanceof ImageBitmap)
        ) {
          let e = Rr("canvas");
          ((e.width = t.width), (e.height = t.height));
          let n = e.getContext("2d");
          n.drawImage(t, 0, 0, t.width, t.height);
          let s = n.getImageData(0, 0, t.width, t.height),
            r = s.data;
          for (let a = 0; a < r.length; a++) r[a] = Tn(r[a] / 255) * 255;
          return (n.putImageData(s, 0, 0), e);
        } else if (t.data) {
          let e = t.data.slice(0);
          for (let n = 0; n < e.length; n++)
            e instanceof Uint8Array || e instanceof Uint8ClampedArray
              ? (e[n] = Math.floor(Tn(e[n] / 255) * 255))
              : (e[n] = Tn(e[n]));
          return { data: e, width: t.width, height: t.height };
        } else
          return (
            console.warn(
              "THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.",
            ),
            t
          );
      }
    },
    Cd = 0,
    Ir = class {
      constructor(t = null) {
        ((this.isSource = !0),
          Object.defineProperty(this, "id", { value: Cd++ }),
          (this.uuid = ts()),
          (this.data = t),
          (this.dataReady = !0),
          (this.version = 0));
      }
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
        let n = { uuid: this.uuid, url: "" },
          s = this.data;
        if (s !== null) {
          let r;
          if (Array.isArray(s)) {
            r = [];
            for (let a = 0, o = s.length; a < o; a++)
              s[a].isDataTexture ? r.push(xa(s[a].image)) : r.push(xa(s[a]));
          } else r = xa(s);
          n.url = r;
        }
        return (e || (t.images[this.uuid] = n), n);
      }
    };
  function xa(i) {
    return (typeof HTMLImageElement < "u" && i instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && i instanceof ImageBitmap)
      ? No.getDataURL(i)
      : i.data
        ? {
            data: Array.from(i.data),
            width: i.width,
            height: i.height,
            type: i.data.constructor.name,
          }
        : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var Rd = 0,
    Re = class i extends Xn {
      constructor(
        t = i.DEFAULT_IMAGE,
        e = i.DEFAULT_MAPPING,
        n = ui,
        s = ui,
        r = qe,
        a = di,
        o = on,
        c = An,
        l = i.DEFAULT_ANISOTROPY,
        h = Hn,
      ) {
        (super(),
          (this.isTexture = !0),
          Object.defineProperty(this, "id", { value: Rd++ }),
          (this.uuid = ts()),
          (this.name = ""),
          (this.source = new Ir(t)),
          (this.mipmaps = []),
          (this.mapping = e),
          (this.channel = 0),
          (this.wrapS = n),
          (this.wrapT = s),
          (this.magFilter = r),
          (this.minFilter = a),
          (this.anisotropy = l),
          (this.format = o),
          (this.internalFormat = null),
          (this.type = c),
          (this.offset = new pt(0, 0)),
          (this.repeat = new pt(1, 1)),
          (this.center = new pt(0, 0)),
          (this.rotation = 0),
          (this.matrixAutoUpdate = !0),
          (this.matrix = new Dt()),
          (this.generateMipmaps = !0),
          (this.premultiplyAlpha = !1),
          (this.flipY = !0),
          (this.unpackAlignment = 4),
          (this.colorSpace = h),
          (this.userData = {}),
          (this.version = 0),
          (this.onUpdate = null),
          (this.isRenderTargetTexture = !1),
          (this.pmremVersion = 0));
      }
      get image() {
        return this.source.data;
      }
      set image(t = null) {
        this.source.data = t;
      }
      updateMatrix() {
        this.matrix.setUvTransform(
          this.offset.x,
          this.offset.y,
          this.repeat.x,
          this.repeat.y,
          this.rotation,
          this.center.x,
          this.center.y,
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return (
          (this.name = t.name),
          (this.source = t.source),
          (this.mipmaps = t.mipmaps.slice(0)),
          (this.mapping = t.mapping),
          (this.channel = t.channel),
          (this.wrapS = t.wrapS),
          (this.wrapT = t.wrapT),
          (this.magFilter = t.magFilter),
          (this.minFilter = t.minFilter),
          (this.anisotropy = t.anisotropy),
          (this.format = t.format),
          (this.internalFormat = t.internalFormat),
          (this.type = t.type),
          this.offset.copy(t.offset),
          this.repeat.copy(t.repeat),
          this.center.copy(t.center),
          (this.rotation = t.rotation),
          (this.matrixAutoUpdate = t.matrixAutoUpdate),
          this.matrix.copy(t.matrix),
          (this.generateMipmaps = t.generateMipmaps),
          (this.premultiplyAlpha = t.premultiplyAlpha),
          (this.flipY = t.flipY),
          (this.unpackAlignment = t.unpackAlignment),
          (this.colorSpace = t.colorSpace),
          (this.userData = JSON.parse(JSON.stringify(t.userData))),
          (this.needsUpdate = !0),
          this
        );
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        if (!e && t.textures[this.uuid] !== void 0)
          return t.textures[this.uuid];
        let n = {
          metadata: {
            version: 4.6,
            type: "Texture",
            generator: "Texture.toJSON",
          },
          uuid: this.uuid,
          name: this.name,
          image: this.source.toJSON(t).uuid,
          mapping: this.mapping,
          channel: this.channel,
          repeat: [this.repeat.x, this.repeat.y],
          offset: [this.offset.x, this.offset.y],
          center: [this.center.x, this.center.y],
          rotation: this.rotation,
          wrap: [this.wrapS, this.wrapT],
          format: this.format,
          internalFormat: this.internalFormat,
          type: this.type,
          colorSpace: this.colorSpace,
          minFilter: this.minFilter,
          magFilter: this.magFilter,
          anisotropy: this.anisotropy,
          flipY: this.flipY,
          generateMipmaps: this.generateMipmaps,
          premultiplyAlpha: this.premultiplyAlpha,
          unpackAlignment: this.unpackAlignment,
        };
        return (
          Object.keys(this.userData).length > 0 && (n.userData = this.userData),
          e || (t.textures[this.uuid] = n),
          n
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      transformUv(t) {
        if (this.mapping !== wh) return t;
        if ((t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1))
          switch (this.wrapS) {
            case ro:
              t.x = t.x - Math.floor(t.x);
              break;
            case ui:
              t.x = t.x < 0 ? 0 : 1;
              break;
            case ao:
              Math.abs(Math.floor(t.x) % 2) === 1
                ? (t.x = Math.ceil(t.x) - t.x)
                : (t.x = t.x - Math.floor(t.x));
              break;
          }
        if (t.y < 0 || t.y > 1)
          switch (this.wrapT) {
            case ro:
              t.y = t.y - Math.floor(t.y);
              break;
            case ui:
              t.y = t.y < 0 ? 0 : 1;
              break;
            case ao:
              Math.abs(Math.floor(t.y) % 2) === 1
                ? (t.y = Math.ceil(t.y) - t.y)
                : (t.y = t.y - Math.floor(t.y));
              break;
          }
        return (this.flipY && (t.y = 1 - t.y), t);
      }
      set needsUpdate(t) {
        t === !0 && (this.version++, (this.source.needsUpdate = !0));
      }
      set needsPMREMUpdate(t) {
        t === !0 && this.pmremVersion++;
      }
    };
  Re.DEFAULT_IMAGE = null;
  Re.DEFAULT_MAPPING = wh;
  Re.DEFAULT_ANISOTROPY = 1;
  var qt = class i {
      constructor(t = 0, e = 0, n = 0, s = 1) {
        ((i.prototype.isVector4 = !0),
          (this.x = t),
          (this.y = e),
          (this.z = n),
          (this.w = s));
      }
      get width() {
        return this.z;
      }
      set width(t) {
        this.z = t;
      }
      get height() {
        return this.w;
      }
      set height(t) {
        this.w = t;
      }
      set(t, e, n, s) {
        return ((this.x = t), (this.y = e), (this.z = n), (this.w = s), this);
      }
      setScalar(t) {
        return ((this.x = t), (this.y = t), (this.z = t), (this.w = t), this);
      }
      setX(t) {
        return ((this.x = t), this);
      }
      setY(t) {
        return ((this.y = t), this);
      }
      setZ(t) {
        return ((this.z = t), this);
      }
      setW(t) {
        return ((this.w = t), this);
      }
      setComponent(t, e) {
        switch (t) {
          case 0:
            this.x = e;
            break;
          case 1:
            this.y = e;
            break;
          case 2:
            this.z = e;
            break;
          case 3:
            this.w = e;
            break;
          default:
            throw new Error("index is out of range: " + t);
        }
        return this;
      }
      getComponent(t) {
        switch (t) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          case 3:
            return this.w;
          default:
            throw new Error("index is out of range: " + t);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z, this.w);
      }
      copy(t) {
        return (
          (this.x = t.x),
          (this.y = t.y),
          (this.z = t.z),
          (this.w = t.w !== void 0 ? t.w : 1),
          this
        );
      }
      add(t) {
        return (
          (this.x += t.x),
          (this.y += t.y),
          (this.z += t.z),
          (this.w += t.w),
          this
        );
      }
      addScalar(t) {
        return (
          (this.x += t),
          (this.y += t),
          (this.z += t),
          (this.w += t),
          this
        );
      }
      addVectors(t, e) {
        return (
          (this.x = t.x + e.x),
          (this.y = t.y + e.y),
          (this.z = t.z + e.z),
          (this.w = t.w + e.w),
          this
        );
      }
      addScaledVector(t, e) {
        return (
          (this.x += t.x * e),
          (this.y += t.y * e),
          (this.z += t.z * e),
          (this.w += t.w * e),
          this
        );
      }
      sub(t) {
        return (
          (this.x -= t.x),
          (this.y -= t.y),
          (this.z -= t.z),
          (this.w -= t.w),
          this
        );
      }
      subScalar(t) {
        return (
          (this.x -= t),
          (this.y -= t),
          (this.z -= t),
          (this.w -= t),
          this
        );
      }
      subVectors(t, e) {
        return (
          (this.x = t.x - e.x),
          (this.y = t.y - e.y),
          (this.z = t.z - e.z),
          (this.w = t.w - e.w),
          this
        );
      }
      multiply(t) {
        return (
          (this.x *= t.x),
          (this.y *= t.y),
          (this.z *= t.z),
          (this.w *= t.w),
          this
        );
      }
      multiplyScalar(t) {
        return (
          (this.x *= t),
          (this.y *= t),
          (this.z *= t),
          (this.w *= t),
          this
        );
      }
      applyMatrix4(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = this.w,
          a = t.elements;
        return (
          (this.x = a[0] * e + a[4] * n + a[8] * s + a[12] * r),
          (this.y = a[1] * e + a[5] * n + a[9] * s + a[13] * r),
          (this.z = a[2] * e + a[6] * n + a[10] * s + a[14] * r),
          (this.w = a[3] * e + a[7] * n + a[11] * s + a[15] * r),
          this
        );
      }
      divide(t) {
        return (
          (this.x /= t.x),
          (this.y /= t.y),
          (this.z /= t.z),
          (this.w /= t.w),
          this
        );
      }
      divideScalar(t) {
        return this.multiplyScalar(1 / t);
      }
      setAxisAngleFromQuaternion(t) {
        this.w = 2 * Math.acos(t.w);
        let e = Math.sqrt(1 - t.w * t.w);
        return (
          e < 1e-4
            ? ((this.x = 1), (this.y = 0), (this.z = 0))
            : ((this.x = t.x / e), (this.y = t.y / e), (this.z = t.z / e)),
          this
        );
      }
      setAxisAngleFromRotationMatrix(t) {
        let e,
          n,
          s,
          r,
          c = t.elements,
          l = c[0],
          h = c[4],
          d = c[8],
          u = c[1],
          f = c[5],
          g = c[9],
          _ = c[2],
          m = c[6],
          p = c[10];
        if (
          Math.abs(h - u) < 0.01 &&
          Math.abs(d - _) < 0.01 &&
          Math.abs(g - m) < 0.01
        ) {
          if (
            Math.abs(h + u) < 0.1 &&
            Math.abs(d + _) < 0.1 &&
            Math.abs(g + m) < 0.1 &&
            Math.abs(l + f + p - 3) < 0.1
          )
            return (this.set(1, 0, 0, 0), this);
          e = Math.PI;
          let b = (l + 1) / 2,
            x = (f + 1) / 2,
            C = (p + 1) / 2,
            w = (h + u) / 4,
            A = (d + _) / 4,
            R = (g + m) / 4;
          return (
            b > x && b > C
              ? b < 0.01
                ? ((n = 0), (s = 0.707106781), (r = 0.707106781))
                : ((n = Math.sqrt(b)), (s = w / n), (r = A / n))
              : x > C
                ? x < 0.01
                  ? ((n = 0.707106781), (s = 0), (r = 0.707106781))
                  : ((s = Math.sqrt(x)), (n = w / s), (r = R / s))
                : C < 0.01
                  ? ((n = 0.707106781), (s = 0.707106781), (r = 0))
                  : ((r = Math.sqrt(C)), (n = A / r), (s = R / r)),
            this.set(n, s, r, e),
            this
          );
        }
        let E = Math.sqrt(
          (m - g) * (m - g) + (d - _) * (d - _) + (u - h) * (u - h),
        );
        return (
          Math.abs(E) < 0.001 && (E = 1),
          (this.x = (m - g) / E),
          (this.y = (d - _) / E),
          (this.z = (u - h) / E),
          (this.w = Math.acos((l + f + p - 1) / 2)),
          this
        );
      }
      setFromMatrixPosition(t) {
        let e = t.elements;
        return (
          (this.x = e[12]),
          (this.y = e[13]),
          (this.z = e[14]),
          (this.w = e[15]),
          this
        );
      }
      min(t) {
        return (
          (this.x = Math.min(this.x, t.x)),
          (this.y = Math.min(this.y, t.y)),
          (this.z = Math.min(this.z, t.z)),
          (this.w = Math.min(this.w, t.w)),
          this
        );
      }
      max(t) {
        return (
          (this.x = Math.max(this.x, t.x)),
          (this.y = Math.max(this.y, t.y)),
          (this.z = Math.max(this.z, t.z)),
          (this.w = Math.max(this.w, t.w)),
          this
        );
      }
      clamp(t, e) {
        return (
          (this.x = Math.max(t.x, Math.min(e.x, this.x))),
          (this.y = Math.max(t.y, Math.min(e.y, this.y))),
          (this.z = Math.max(t.z, Math.min(e.z, this.z))),
          (this.w = Math.max(t.w, Math.min(e.w, this.w))),
          this
        );
      }
      clampScalar(t, e) {
        return (
          (this.x = Math.max(t, Math.min(e, this.x))),
          (this.y = Math.max(t, Math.min(e, this.y))),
          (this.z = Math.max(t, Math.min(e, this.z))),
          (this.w = Math.max(t, Math.min(e, this.w))),
          this
        );
      }
      clampLength(t, e) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(
          Math.max(t, Math.min(e, n)),
        );
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          (this.z = Math.floor(this.z)),
          (this.w = Math.floor(this.w)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          (this.z = Math.ceil(this.z)),
          (this.w = Math.ceil(this.w)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          (this.z = Math.round(this.z)),
          (this.w = Math.round(this.w)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          (this.z = Math.trunc(this.z)),
          (this.w = Math.trunc(this.w)),
          this
        );
      }
      negate() {
        return (
          (this.x = -this.x),
          (this.y = -this.y),
          (this.z = -this.z),
          (this.w = -this.w),
          this
        );
      }
      dot(t) {
        return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
      }
      lengthSq() {
        return (
          this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
        );
      }
      length() {
        return Math.sqrt(
          this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w,
        );
      }
      manhattanLength() {
        return (
          Math.abs(this.x) +
          Math.abs(this.y) +
          Math.abs(this.z) +
          Math.abs(this.w)
        );
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(t) {
        return this.normalize().multiplyScalar(t);
      }
      lerp(t, e) {
        return (
          (this.x += (t.x - this.x) * e),
          (this.y += (t.y - this.y) * e),
          (this.z += (t.z - this.z) * e),
          (this.w += (t.w - this.w) * e),
          this
        );
      }
      lerpVectors(t, e, n) {
        return (
          (this.x = t.x + (e.x - t.x) * n),
          (this.y = t.y + (e.y - t.y) * n),
          (this.z = t.z + (e.z - t.z) * n),
          (this.w = t.w + (e.w - t.w) * n),
          this
        );
      }
      equals(t) {
        return (
          t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w
        );
      }
      fromArray(t, e = 0) {
        return (
          (this.x = t[e]),
          (this.y = t[e + 1]),
          (this.z = t[e + 2]),
          (this.w = t[e + 3]),
          this
        );
      }
      toArray(t = [], e = 0) {
        return (
          (t[e] = this.x),
          (t[e + 1] = this.y),
          (t[e + 2] = this.z),
          (t[e + 3] = this.w),
          t
        );
      }
      fromBufferAttribute(t, e) {
        return (
          (this.x = t.getX(e)),
          (this.y = t.getY(e)),
          (this.z = t.getZ(e)),
          (this.w = t.getW(e)),
          this
        );
      }
      random() {
        return (
          (this.x = Math.random()),
          (this.y = Math.random()),
          (this.z = Math.random()),
          (this.w = Math.random()),
          this
        );
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z, yield this.w);
      }
    },
    Fo = class extends Xn {
      constructor(t = 1, e = 1, n = {}) {
        (super(),
          (this.isRenderTarget = !0),
          (this.width = t),
          (this.height = e),
          (this.depth = 1),
          (this.scissor = new qt(0, 0, t, e)),
          (this.scissorTest = !1),
          (this.viewport = new qt(0, 0, t, e)));
        let s = { width: t, height: e, depth: 1 };
        n = Object.assign(
          {
            generateMipmaps: !1,
            internalFormat: null,
            minFilter: qe,
            depthBuffer: !0,
            stencilBuffer: !1,
            resolveDepthBuffer: !0,
            resolveStencilBuffer: !0,
            depthTexture: null,
            samples: 0,
            count: 1,
          },
          n,
        );
        let r = new Re(
          s,
          n.mapping,
          n.wrapS,
          n.wrapT,
          n.magFilter,
          n.minFilter,
          n.format,
          n.type,
          n.anisotropy,
          n.colorSpace,
        );
        ((r.flipY = !1),
          (r.generateMipmaps = n.generateMipmaps),
          (r.internalFormat = n.internalFormat),
          (this.textures = []));
        let a = n.count;
        for (let o = 0; o < a; o++)
          ((this.textures[o] = r.clone()),
            (this.textures[o].isRenderTargetTexture = !0));
        ((this.depthBuffer = n.depthBuffer),
          (this.stencilBuffer = n.stencilBuffer),
          (this.resolveDepthBuffer = n.resolveDepthBuffer),
          (this.resolveStencilBuffer = n.resolveStencilBuffer),
          (this.depthTexture = n.depthTexture),
          (this.samples = n.samples));
      }
      get texture() {
        return this.textures[0];
      }
      set texture(t) {
        this.textures[0] = t;
      }
      setSize(t, e, n = 1) {
        if (this.width !== t || this.height !== e || this.depth !== n) {
          ((this.width = t), (this.height = e), (this.depth = n));
          for (let s = 0, r = this.textures.length; s < r; s++)
            ((this.textures[s].image.width = t),
              (this.textures[s].image.height = e),
              (this.textures[s].image.depth = n));
          this.dispose();
        }
        (this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        ((this.width = t.width),
          (this.height = t.height),
          (this.depth = t.depth),
          this.scissor.copy(t.scissor),
          (this.scissorTest = t.scissorTest),
          this.viewport.copy(t.viewport),
          (this.textures.length = 0));
        for (let n = 0, s = t.textures.length; n < s; n++)
          ((this.textures[n] = t.textures[n].clone()),
            (this.textures[n].isRenderTargetTexture = !0));
        let e = Object.assign({}, t.texture.image);
        return (
          (this.texture.source = new Ir(e)),
          (this.depthBuffer = t.depthBuffer),
          (this.stencilBuffer = t.stencilBuffer),
          (this.resolveDepthBuffer = t.resolveDepthBuffer),
          (this.resolveStencilBuffer = t.resolveStencilBuffer),
          t.depthTexture !== null &&
            (this.depthTexture = t.depthTexture.clone()),
          (this.samples = t.samples),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    Cn = class extends Fo {
      constructor(t = 1, e = 1, n = {}) {
        (super(t, e, n), (this.isWebGLRenderTarget = !0));
      }
    },
    Pr = class extends Re {
      constructor(t = null, e = 1, n = 1, s = 1) {
        (super(null),
          (this.isDataArrayTexture = !0),
          (this.image = { data: t, width: e, height: n, depth: s }),
          (this.magFilter = ze),
          (this.minFilter = ze),
          (this.wrapR = ui),
          (this.generateMipmaps = !1),
          (this.flipY = !1),
          (this.unpackAlignment = 1),
          (this.layerUpdates = new Set()));
      }
      addLayerUpdate(t) {
        this.layerUpdates.add(t);
      }
      clearLayerUpdates() {
        this.layerUpdates.clear();
      }
    };
  var Oo = class extends Re {
    constructor(t = null, e = 1, n = 1, s = 1) {
      (super(null),
        (this.isData3DTexture = !0),
        (this.image = { data: t, width: e, height: n, depth: s }),
        (this.magFilter = ze),
        (this.minFilter = ze),
        (this.wrapR = ui),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1));
    }
  };
  var $n = class {
      constructor(t = 0, e = 0, n = 0, s = 1) {
        ((this.isQuaternion = !0),
          (this._x = t),
          (this._y = e),
          (this._z = n),
          (this._w = s));
      }
      static slerpFlat(t, e, n, s, r, a, o) {
        let c = n[s + 0],
          l = n[s + 1],
          h = n[s + 2],
          d = n[s + 3],
          u = r[a + 0],
          f = r[a + 1],
          g = r[a + 2],
          _ = r[a + 3];
        if (o === 0) {
          ((t[e + 0] = c), (t[e + 1] = l), (t[e + 2] = h), (t[e + 3] = d));
          return;
        }
        if (o === 1) {
          ((t[e + 0] = u), (t[e + 1] = f), (t[e + 2] = g), (t[e + 3] = _));
          return;
        }
        if (d !== _ || c !== u || l !== f || h !== g) {
          let m = 1 - o,
            p = c * u + l * f + h * g + d * _,
            E = p >= 0 ? 1 : -1,
            b = 1 - p * p;
          if (b > Number.EPSILON) {
            let C = Math.sqrt(b),
              w = Math.atan2(C, p * E);
            ((m = Math.sin(m * w) / C), (o = Math.sin(o * w) / C));
          }
          let x = o * E;
          if (
            ((c = c * m + u * x),
            (l = l * m + f * x),
            (h = h * m + g * x),
            (d = d * m + _ * x),
            m === 1 - o)
          ) {
            let C = 1 / Math.sqrt(c * c + l * l + h * h + d * d);
            ((c *= C), (l *= C), (h *= C), (d *= C));
          }
        }
        ((t[e] = c), (t[e + 1] = l), (t[e + 2] = h), (t[e + 3] = d));
      }
      static multiplyQuaternionsFlat(t, e, n, s, r, a) {
        let o = n[s],
          c = n[s + 1],
          l = n[s + 2],
          h = n[s + 3],
          d = r[a],
          u = r[a + 1],
          f = r[a + 2],
          g = r[a + 3];
        return (
          (t[e] = o * g + h * d + c * f - l * u),
          (t[e + 1] = c * g + h * u + l * d - o * f),
          (t[e + 2] = l * g + h * f + o * u - c * d),
          (t[e + 3] = h * g - o * d - c * u - l * f),
          t
        );
      }
      get x() {
        return this._x;
      }
      set x(t) {
        ((this._x = t), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(t) {
        ((this._y = t), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(t) {
        ((this._z = t), this._onChangeCallback());
      }
      get w() {
        return this._w;
      }
      set w(t) {
        ((this._w = t), this._onChangeCallback());
      }
      set(t, e, n, s) {
        return (
          (this._x = t),
          (this._y = e),
          (this._z = n),
          (this._w = s),
          this._onChangeCallback(),
          this
        );
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._w);
      }
      copy(t) {
        return (
          (this._x = t.x),
          (this._y = t.y),
          (this._z = t.z),
          (this._w = t.w),
          this._onChangeCallback(),
          this
        );
      }
      setFromEuler(t, e = !0) {
        let n = t._x,
          s = t._y,
          r = t._z,
          a = t._order,
          o = Math.cos,
          c = Math.sin,
          l = o(n / 2),
          h = o(s / 2),
          d = o(r / 2),
          u = c(n / 2),
          f = c(s / 2),
          g = c(r / 2);
        switch (a) {
          case "XYZ":
            ((this._x = u * h * d + l * f * g),
              (this._y = l * f * d - u * h * g),
              (this._z = l * h * g + u * f * d),
              (this._w = l * h * d - u * f * g));
            break;
          case "YXZ":
            ((this._x = u * h * d + l * f * g),
              (this._y = l * f * d - u * h * g),
              (this._z = l * h * g - u * f * d),
              (this._w = l * h * d + u * f * g));
            break;
          case "ZXY":
            ((this._x = u * h * d - l * f * g),
              (this._y = l * f * d + u * h * g),
              (this._z = l * h * g + u * f * d),
              (this._w = l * h * d - u * f * g));
            break;
          case "ZYX":
            ((this._x = u * h * d - l * f * g),
              (this._y = l * f * d + u * h * g),
              (this._z = l * h * g - u * f * d),
              (this._w = l * h * d + u * f * g));
            break;
          case "YZX":
            ((this._x = u * h * d + l * f * g),
              (this._y = l * f * d + u * h * g),
              (this._z = l * h * g - u * f * d),
              (this._w = l * h * d - u * f * g));
            break;
          case "XZY":
            ((this._x = u * h * d - l * f * g),
              (this._y = l * f * d - u * h * g),
              (this._z = l * h * g + u * f * d),
              (this._w = l * h * d + u * f * g));
            break;
          default:
            console.warn(
              "THREE.Quaternion: .setFromEuler() encountered an unknown order: " +
                a,
            );
        }
        return (e === !0 && this._onChangeCallback(), this);
      }
      setFromAxisAngle(t, e) {
        let n = e / 2,
          s = Math.sin(n);
        return (
          (this._x = t.x * s),
          (this._y = t.y * s),
          (this._z = t.z * s),
          (this._w = Math.cos(n)),
          this._onChangeCallback(),
          this
        );
      }
      setFromRotationMatrix(t) {
        let e = t.elements,
          n = e[0],
          s = e[4],
          r = e[8],
          a = e[1],
          o = e[5],
          c = e[9],
          l = e[2],
          h = e[6],
          d = e[10],
          u = n + o + d;
        if (u > 0) {
          let f = 0.5 / Math.sqrt(u + 1);
          ((this._w = 0.25 / f),
            (this._x = (h - c) * f),
            (this._y = (r - l) * f),
            (this._z = (a - s) * f));
        } else if (n > o && n > d) {
          let f = 2 * Math.sqrt(1 + n - o - d);
          ((this._w = (h - c) / f),
            (this._x = 0.25 * f),
            (this._y = (s + a) / f),
            (this._z = (r + l) / f));
        } else if (o > d) {
          let f = 2 * Math.sqrt(1 + o - n - d);
          ((this._w = (r - l) / f),
            (this._x = (s + a) / f),
            (this._y = 0.25 * f),
            (this._z = (c + h) / f));
        } else {
          let f = 2 * Math.sqrt(1 + d - n - o);
          ((this._w = (a - s) / f),
            (this._x = (r + l) / f),
            (this._y = (c + h) / f),
            (this._z = 0.25 * f));
        }
        return (this._onChangeCallback(), this);
      }
      setFromUnitVectors(t, e) {
        let n = t.dot(e) + 1;
        return (
          n < Number.EPSILON
            ? ((n = 0),
              Math.abs(t.x) > Math.abs(t.z)
                ? ((this._x = -t.y),
                  (this._y = t.x),
                  (this._z = 0),
                  (this._w = n))
                : ((this._x = 0),
                  (this._y = -t.z),
                  (this._z = t.y),
                  (this._w = n)))
            : ((this._x = t.y * e.z - t.z * e.y),
              (this._y = t.z * e.x - t.x * e.z),
              (this._z = t.x * e.y - t.y * e.x),
              (this._w = n)),
          this.normalize()
        );
      }
      angleTo(t) {
        return 2 * Math.acos(Math.abs(xe(this.dot(t), -1, 1)));
      }
      rotateTowards(t, e) {
        let n = this.angleTo(t);
        if (n === 0) return this;
        let s = Math.min(1, e / n);
        return (this.slerp(t, s), this);
      }
      identity() {
        return this.set(0, 0, 0, 1);
      }
      invert() {
        return this.conjugate();
      }
      conjugate() {
        return (
          (this._x *= -1),
          (this._y *= -1),
          (this._z *= -1),
          this._onChangeCallback(),
          this
        );
      }
      dot(t) {
        return (
          this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w
        );
      }
      lengthSq() {
        return (
          this._x * this._x +
          this._y * this._y +
          this._z * this._z +
          this._w * this._w
        );
      }
      length() {
        return Math.sqrt(
          this._x * this._x +
            this._y * this._y +
            this._z * this._z +
            this._w * this._w,
        );
      }
      normalize() {
        let t = this.length();
        return (
          t === 0
            ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
            : ((t = 1 / t),
              (this._x = this._x * t),
              (this._y = this._y * t),
              (this._z = this._z * t),
              (this._w = this._w * t)),
          this._onChangeCallback(),
          this
        );
      }
      multiply(t) {
        return this.multiplyQuaternions(this, t);
      }
      premultiply(t) {
        return this.multiplyQuaternions(t, this);
      }
      multiplyQuaternions(t, e) {
        let n = t._x,
          s = t._y,
          r = t._z,
          a = t._w,
          o = e._x,
          c = e._y,
          l = e._z,
          h = e._w;
        return (
          (this._x = n * h + a * o + s * l - r * c),
          (this._y = s * h + a * c + r * o - n * l),
          (this._z = r * h + a * l + n * c - s * o),
          (this._w = a * h - n * o - s * c - r * l),
          this._onChangeCallback(),
          this
        );
      }
      slerp(t, e) {
        if (e === 0) return this;
        if (e === 1) return this.copy(t);
        let n = this._x,
          s = this._y,
          r = this._z,
          a = this._w,
          o = a * t._w + n * t._x + s * t._y + r * t._z;
        if (
          (o < 0
            ? ((this._w = -t._w),
              (this._x = -t._x),
              (this._y = -t._y),
              (this._z = -t._z),
              (o = -o))
            : this.copy(t),
          o >= 1)
        )
          return (
            (this._w = a),
            (this._x = n),
            (this._y = s),
            (this._z = r),
            this
          );
        let c = 1 - o * o;
        if (c <= Number.EPSILON) {
          let f = 1 - e;
          return (
            (this._w = f * a + e * this._w),
            (this._x = f * n + e * this._x),
            (this._y = f * s + e * this._y),
            (this._z = f * r + e * this._z),
            this.normalize(),
            this
          );
        }
        let l = Math.sqrt(c),
          h = Math.atan2(l, o),
          d = Math.sin((1 - e) * h) / l,
          u = Math.sin(e * h) / l;
        return (
          (this._w = a * d + this._w * u),
          (this._x = n * d + this._x * u),
          (this._y = s * d + this._y * u),
          (this._z = r * d + this._z * u),
          this._onChangeCallback(),
          this
        );
      }
      slerpQuaternions(t, e, n) {
        return this.copy(t).slerp(e, n);
      }
      random() {
        let t = 2 * Math.PI * Math.random(),
          e = 2 * Math.PI * Math.random(),
          n = Math.random(),
          s = Math.sqrt(1 - n),
          r = Math.sqrt(n);
        return this.set(
          s * Math.sin(t),
          s * Math.cos(t),
          r * Math.sin(e),
          r * Math.cos(e),
        );
      }
      equals(t) {
        return (
          t._x === this._x &&
          t._y === this._y &&
          t._z === this._z &&
          t._w === this._w
        );
      }
      fromArray(t, e = 0) {
        return (
          (this._x = t[e]),
          (this._y = t[e + 1]),
          (this._z = t[e + 2]),
          (this._w = t[e + 3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(t = [], e = 0) {
        return (
          (t[e] = this._x),
          (t[e + 1] = this._y),
          (t[e + 2] = this._z),
          (t[e + 3] = this._w),
          t
        );
      }
      fromBufferAttribute(t, e) {
        return (
          (this._x = t.getX(e)),
          (this._y = t.getY(e)),
          (this._z = t.getZ(e)),
          (this._w = t.getW(e)),
          this._onChangeCallback(),
          this
        );
      }
      toJSON() {
        return this.toArray();
      }
      _onChange(t) {
        return ((this._onChangeCallback = t), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._w);
      }
    },
    I = class i {
      constructor(t = 0, e = 0, n = 0) {
        ((i.prototype.isVector3 = !0),
          (this.x = t),
          (this.y = e),
          (this.z = n));
      }
      set(t, e, n) {
        return (
          n === void 0 && (n = this.z),
          (this.x = t),
          (this.y = e),
          (this.z = n),
          this
        );
      }
      setScalar(t) {
        return ((this.x = t), (this.y = t), (this.z = t), this);
      }
      setX(t) {
        return ((this.x = t), this);
      }
      setY(t) {
        return ((this.y = t), this);
      }
      setZ(t) {
        return ((this.z = t), this);
      }
      setComponent(t, e) {
        switch (t) {
          case 0:
            this.x = e;
            break;
          case 1:
            this.y = e;
            break;
          case 2:
            this.z = e;
            break;
          default:
            throw new Error("index is out of range: " + t);
        }
        return this;
      }
      getComponent(t) {
        switch (t) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          default:
            throw new Error("index is out of range: " + t);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z);
      }
      copy(t) {
        return ((this.x = t.x), (this.y = t.y), (this.z = t.z), this);
      }
      add(t) {
        return ((this.x += t.x), (this.y += t.y), (this.z += t.z), this);
      }
      addScalar(t) {
        return ((this.x += t), (this.y += t), (this.z += t), this);
      }
      addVectors(t, e) {
        return (
          (this.x = t.x + e.x),
          (this.y = t.y + e.y),
          (this.z = t.z + e.z),
          this
        );
      }
      addScaledVector(t, e) {
        return (
          (this.x += t.x * e),
          (this.y += t.y * e),
          (this.z += t.z * e),
          this
        );
      }
      sub(t) {
        return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), this);
      }
      subScalar(t) {
        return ((this.x -= t), (this.y -= t), (this.z -= t), this);
      }
      subVectors(t, e) {
        return (
          (this.x = t.x - e.x),
          (this.y = t.y - e.y),
          (this.z = t.z - e.z),
          this
        );
      }
      multiply(t) {
        return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), this);
      }
      multiplyScalar(t) {
        return ((this.x *= t), (this.y *= t), (this.z *= t), this);
      }
      multiplyVectors(t, e) {
        return (
          (this.x = t.x * e.x),
          (this.y = t.y * e.y),
          (this.z = t.z * e.z),
          this
        );
      }
      applyEuler(t) {
        return this.applyQuaternion(Rl.setFromEuler(t));
      }
      applyAxisAngle(t, e) {
        return this.applyQuaternion(Rl.setFromAxisAngle(t, e));
      }
      applyMatrix3(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.elements;
        return (
          (this.x = r[0] * e + r[3] * n + r[6] * s),
          (this.y = r[1] * e + r[4] * n + r[7] * s),
          (this.z = r[2] * e + r[5] * n + r[8] * s),
          this
        );
      }
      applyNormalMatrix(t) {
        return this.applyMatrix3(t).normalize();
      }
      applyMatrix4(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.elements,
          a = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
        return (
          (this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * a),
          (this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * a),
          (this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * a),
          this
        );
      }
      applyQuaternion(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.x,
          a = t.y,
          o = t.z,
          c = t.w,
          l = 2 * (a * s - o * n),
          h = 2 * (o * e - r * s),
          d = 2 * (r * n - a * e);
        return (
          (this.x = e + c * l + a * d - o * h),
          (this.y = n + c * h + o * l - r * d),
          (this.z = s + c * d + r * h - a * l),
          this
        );
      }
      project(t) {
        return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(
          t.projectionMatrix,
        );
      }
      unproject(t) {
        return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(
          t.matrixWorld,
        );
      }
      transformDirection(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.elements;
        return (
          (this.x = r[0] * e + r[4] * n + r[8] * s),
          (this.y = r[1] * e + r[5] * n + r[9] * s),
          (this.z = r[2] * e + r[6] * n + r[10] * s),
          this.normalize()
        );
      }
      divide(t) {
        return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), this);
      }
      divideScalar(t) {
        return this.multiplyScalar(1 / t);
      }
      min(t) {
        return (
          (this.x = Math.min(this.x, t.x)),
          (this.y = Math.min(this.y, t.y)),
          (this.z = Math.min(this.z, t.z)),
          this
        );
      }
      max(t) {
        return (
          (this.x = Math.max(this.x, t.x)),
          (this.y = Math.max(this.y, t.y)),
          (this.z = Math.max(this.z, t.z)),
          this
        );
      }
      clamp(t, e) {
        return (
          (this.x = Math.max(t.x, Math.min(e.x, this.x))),
          (this.y = Math.max(t.y, Math.min(e.y, this.y))),
          (this.z = Math.max(t.z, Math.min(e.z, this.z))),
          this
        );
      }
      clampScalar(t, e) {
        return (
          (this.x = Math.max(t, Math.min(e, this.x))),
          (this.y = Math.max(t, Math.min(e, this.y))),
          (this.z = Math.max(t, Math.min(e, this.z))),
          this
        );
      }
      clampLength(t, e) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(
          Math.max(t, Math.min(e, n)),
        );
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          (this.z = Math.floor(this.z)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          (this.z = Math.ceil(this.z)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          (this.z = Math.round(this.z)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          (this.z = Math.trunc(this.z)),
          this
        );
      }
      negate() {
        return (
          (this.x = -this.x),
          (this.y = -this.y),
          (this.z = -this.z),
          this
        );
      }
      dot(t) {
        return this.x * t.x + this.y * t.y + this.z * t.z;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(t) {
        return this.normalize().multiplyScalar(t);
      }
      lerp(t, e) {
        return (
          (this.x += (t.x - this.x) * e),
          (this.y += (t.y - this.y) * e),
          (this.z += (t.z - this.z) * e),
          this
        );
      }
      lerpVectors(t, e, n) {
        return (
          (this.x = t.x + (e.x - t.x) * n),
          (this.y = t.y + (e.y - t.y) * n),
          (this.z = t.z + (e.z - t.z) * n),
          this
        );
      }
      cross(t) {
        return this.crossVectors(this, t);
      }
      crossVectors(t, e) {
        let n = t.x,
          s = t.y,
          r = t.z,
          a = e.x,
          o = e.y,
          c = e.z;
        return (
          (this.x = s * c - r * o),
          (this.y = r * a - n * c),
          (this.z = n * o - s * a),
          this
        );
      }
      projectOnVector(t) {
        let e = t.lengthSq();
        if (e === 0) return this.set(0, 0, 0);
        let n = t.dot(this) / e;
        return this.copy(t).multiplyScalar(n);
      }
      projectOnPlane(t) {
        return (va.copy(this).projectOnVector(t), this.sub(va));
      }
      reflect(t) {
        return this.sub(va.copy(t).multiplyScalar(2 * this.dot(t)));
      }
      angleTo(t) {
        let e = Math.sqrt(this.lengthSq() * t.lengthSq());
        if (e === 0) return Math.PI / 2;
        let n = this.dot(t) / e;
        return Math.acos(xe(n, -1, 1));
      }
      distanceTo(t) {
        return Math.sqrt(this.distanceToSquared(t));
      }
      distanceToSquared(t) {
        let e = this.x - t.x,
          n = this.y - t.y,
          s = this.z - t.z;
        return e * e + n * n + s * s;
      }
      manhattanDistanceTo(t) {
        return (
          Math.abs(this.x - t.x) +
          Math.abs(this.y - t.y) +
          Math.abs(this.z - t.z)
        );
      }
      setFromSpherical(t) {
        return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
      }
      setFromSphericalCoords(t, e, n) {
        let s = Math.sin(e) * t;
        return (
          (this.x = s * Math.sin(n)),
          (this.y = Math.cos(e) * t),
          (this.z = s * Math.cos(n)),
          this
        );
      }
      setFromCylindrical(t) {
        return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
      }
      setFromCylindricalCoords(t, e, n) {
        return (
          (this.x = t * Math.sin(e)),
          (this.y = n),
          (this.z = t * Math.cos(e)),
          this
        );
      }
      setFromMatrixPosition(t) {
        let e = t.elements;
        return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), this);
      }
      setFromMatrixScale(t) {
        let e = this.setFromMatrixColumn(t, 0).length(),
          n = this.setFromMatrixColumn(t, 1).length(),
          s = this.setFromMatrixColumn(t, 2).length();
        return ((this.x = e), (this.y = n), (this.z = s), this);
      }
      setFromMatrixColumn(t, e) {
        return this.fromArray(t.elements, e * 4);
      }
      setFromMatrix3Column(t, e) {
        return this.fromArray(t.elements, e * 3);
      }
      setFromEuler(t) {
        return ((this.x = t._x), (this.y = t._y), (this.z = t._z), this);
      }
      setFromColor(t) {
        return ((this.x = t.r), (this.y = t.g), (this.z = t.b), this);
      }
      equals(t) {
        return t.x === this.x && t.y === this.y && t.z === this.z;
      }
      fromArray(t, e = 0) {
        return (
          (this.x = t[e]),
          (this.y = t[e + 1]),
          (this.z = t[e + 2]),
          this
        );
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), t);
      }
      fromBufferAttribute(t, e) {
        return (
          (this.x = t.getX(e)),
          (this.y = t.getY(e)),
          (this.z = t.getZ(e)),
          this
        );
      }
      random() {
        return (
          (this.x = Math.random()),
          (this.y = Math.random()),
          (this.z = Math.random()),
          this
        );
      }
      randomDirection() {
        let t = Math.random() * Math.PI * 2,
          e = Math.random() * 2 - 1,
          n = Math.sqrt(1 - e * e);
        return (
          (this.x = n * Math.cos(t)),
          (this.y = e),
          (this.z = n * Math.sin(t)),
          this
        );
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z);
      }
    },
    va = new I(),
    Rl = new $n(),
    Rn = class {
      constructor(
        t = new I(1 / 0, 1 / 0, 1 / 0),
        e = new I(-1 / 0, -1 / 0, -1 / 0),
      ) {
        ((this.isBox3 = !0), (this.min = t), (this.max = e));
      }
      set(t, e) {
        return (this.min.copy(t), this.max.copy(e), this);
      }
      setFromArray(t) {
        this.makeEmpty();
        for (let e = 0, n = t.length; e < n; e += 3)
          this.expandByPoint(nn.fromArray(t, e));
        return this;
      }
      setFromBufferAttribute(t) {
        this.makeEmpty();
        for (let e = 0, n = t.count; e < n; e++)
          this.expandByPoint(nn.fromBufferAttribute(t, e));
        return this;
      }
      setFromPoints(t) {
        this.makeEmpty();
        for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
        return this;
      }
      setFromCenterAndSize(t, e) {
        let n = nn.copy(e).multiplyScalar(0.5);
        return (this.min.copy(t).sub(n), this.max.copy(t).add(n), this);
      }
      setFromObject(t, e = !1) {
        return (this.makeEmpty(), this.expandByObject(t, e));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return (this.min.copy(t.min), this.max.copy(t.max), this);
      }
      makeEmpty() {
        return (
          (this.min.x = this.min.y = this.min.z = 1 / 0),
          (this.max.x = this.max.y = this.max.z = -1 / 0),
          this
        );
      }
      isEmpty() {
        return (
          this.max.x < this.min.x ||
          this.max.y < this.min.y ||
          this.max.z < this.min.z
        );
      }
      getCenter(t) {
        return this.isEmpty()
          ? t.set(0, 0, 0)
          : t.addVectors(this.min, this.max).multiplyScalar(0.5);
      }
      getSize(t) {
        return this.isEmpty()
          ? t.set(0, 0, 0)
          : t.subVectors(this.max, this.min);
      }
      expandByPoint(t) {
        return (this.min.min(t), this.max.max(t), this);
      }
      expandByVector(t) {
        return (this.min.sub(t), this.max.add(t), this);
      }
      expandByScalar(t) {
        return (this.min.addScalar(-t), this.max.addScalar(t), this);
      }
      expandByObject(t, e = !1) {
        t.updateWorldMatrix(!1, !1);
        let n = t.geometry;
        if (n !== void 0) {
          let r = n.getAttribute("position");
          if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
            for (let a = 0, o = r.count; a < o; a++)
              (t.isMesh === !0
                ? t.getVertexPosition(a, nn)
                : nn.fromBufferAttribute(r, a),
                nn.applyMatrix4(t.matrixWorld),
                this.expandByPoint(nn));
          else
            (t.boundingBox !== void 0
              ? (t.boundingBox === null && t.computeBoundingBox(),
                Ks.copy(t.boundingBox))
              : (n.boundingBox === null && n.computeBoundingBox(),
                Ks.copy(n.boundingBox)),
              Ks.applyMatrix4(t.matrixWorld),
              this.union(Ks));
        }
        let s = t.children;
        for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], e);
        return this;
      }
      containsPoint(t) {
        return (
          t.x >= this.min.x &&
          t.x <= this.max.x &&
          t.y >= this.min.y &&
          t.y <= this.max.y &&
          t.z >= this.min.z &&
          t.z <= this.max.z
        );
      }
      containsBox(t) {
        return (
          this.min.x <= t.min.x &&
          t.max.x <= this.max.x &&
          this.min.y <= t.min.y &&
          t.max.y <= this.max.y &&
          this.min.z <= t.min.z &&
          t.max.z <= this.max.z
        );
      }
      getParameter(t, e) {
        return e.set(
          (t.x - this.min.x) / (this.max.x - this.min.x),
          (t.y - this.min.y) / (this.max.y - this.min.y),
          (t.z - this.min.z) / (this.max.z - this.min.z),
        );
      }
      intersectsBox(t) {
        return (
          t.max.x >= this.min.x &&
          t.min.x <= this.max.x &&
          t.max.y >= this.min.y &&
          t.min.y <= this.max.y &&
          t.max.z >= this.min.z &&
          t.min.z <= this.max.z
        );
      }
      intersectsSphere(t) {
        return (
          this.clampPoint(t.center, nn),
          nn.distanceToSquared(t.center) <= t.radius * t.radius
        );
      }
      intersectsPlane(t) {
        let e, n;
        return (
          t.normal.x > 0
            ? ((e = t.normal.x * this.min.x), (n = t.normal.x * this.max.x))
            : ((e = t.normal.x * this.max.x), (n = t.normal.x * this.min.x)),
          t.normal.y > 0
            ? ((e += t.normal.y * this.min.y), (n += t.normal.y * this.max.y))
            : ((e += t.normal.y * this.max.y), (n += t.normal.y * this.min.y)),
          t.normal.z > 0
            ? ((e += t.normal.z * this.min.z), (n += t.normal.z * this.max.z))
            : ((e += t.normal.z * this.max.z), (n += t.normal.z * this.min.z)),
          e <= -t.constant && n >= -t.constant
        );
      }
      intersectsTriangle(t) {
        if (this.isEmpty()) return !1;
        (this.getCenter(os),
          js.subVectors(this.max, os),
          Ei.subVectors(t.a, os),
          wi.subVectors(t.b, os),
          Ti.subVectors(t.c, os),
          Nn.subVectors(wi, Ei),
          Fn.subVectors(Ti, wi),
          ei.subVectors(Ei, Ti));
        let e = [
          0,
          -Nn.z,
          Nn.y,
          0,
          -Fn.z,
          Fn.y,
          0,
          -ei.z,
          ei.y,
          Nn.z,
          0,
          -Nn.x,
          Fn.z,
          0,
          -Fn.x,
          ei.z,
          0,
          -ei.x,
          -Nn.y,
          Nn.x,
          0,
          -Fn.y,
          Fn.x,
          0,
          -ei.y,
          ei.x,
          0,
        ];
        return !ya(e, Ei, wi, Ti, js) ||
          ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !ya(e, Ei, wi, Ti, js))
          ? !1
          : (Qs.crossVectors(Nn, Fn),
            (e = [Qs.x, Qs.y, Qs.z]),
            ya(e, Ei, wi, Ti, js));
      }
      clampPoint(t, e) {
        return e.copy(t).clamp(this.min, this.max);
      }
      distanceToPoint(t) {
        return this.clampPoint(t, nn).distanceTo(t);
      }
      getBoundingSphere(t) {
        return (
          this.isEmpty()
            ? t.makeEmpty()
            : (this.getCenter(t.center),
              (t.radius = this.getSize(nn).length() * 0.5)),
          t
        );
      }
      intersect(t) {
        return (
          this.min.max(t.min),
          this.max.min(t.max),
          this.isEmpty() && this.makeEmpty(),
          this
        );
      }
      union(t) {
        return (this.min.min(t.min), this.max.max(t.max), this);
      }
      applyMatrix4(t) {
        return this.isEmpty()
          ? this
          : (xn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t),
            xn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
            xn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t),
            xn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t),
            xn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t),
            xn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t),
            xn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
            xn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t),
            this.setFromPoints(xn),
            this);
      }
      translate(t) {
        return (this.min.add(t), this.max.add(t), this);
      }
      equals(t) {
        return t.min.equals(this.min) && t.max.equals(this.max);
      }
    },
    xn = [
      new I(),
      new I(),
      new I(),
      new I(),
      new I(),
      new I(),
      new I(),
      new I(),
    ],
    nn = new I(),
    Ks = new Rn(),
    Ei = new I(),
    wi = new I(),
    Ti = new I(),
    Nn = new I(),
    Fn = new I(),
    ei = new I(),
    os = new I(),
    js = new I(),
    Qs = new I(),
    ni = new I();
  function ya(i, t, e, n, s) {
    for (let r = 0, a = i.length - 3; r <= a; r += 3) {
      ni.fromArray(i, r);
      let o =
          s.x * Math.abs(ni.x) + s.y * Math.abs(ni.y) + s.z * Math.abs(ni.z),
        c = t.dot(ni),
        l = e.dot(ni),
        h = n.dot(ni);
      if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > o) return !1;
    }
    return !0;
  }
  var Id = new Rn(),
    cs = new I(),
    Ma = new I(),
    qn = class {
      constructor(t = new I(), e = -1) {
        ((this.isSphere = !0), (this.center = t), (this.radius = e));
      }
      set(t, e) {
        return (this.center.copy(t), (this.radius = e), this);
      }
      setFromPoints(t, e) {
        let n = this.center;
        e !== void 0 ? n.copy(e) : Id.setFromPoints(t).getCenter(n);
        let s = 0;
        for (let r = 0, a = t.length; r < a; r++)
          s = Math.max(s, n.distanceToSquared(t[r]));
        return ((this.radius = Math.sqrt(s)), this);
      }
      copy(t) {
        return (this.center.copy(t.center), (this.radius = t.radius), this);
      }
      isEmpty() {
        return this.radius < 0;
      }
      makeEmpty() {
        return (this.center.set(0, 0, 0), (this.radius = -1), this);
      }
      containsPoint(t) {
        return t.distanceToSquared(this.center) <= this.radius * this.radius;
      }
      distanceToPoint(t) {
        return t.distanceTo(this.center) - this.radius;
      }
      intersectsSphere(t) {
        let e = this.radius + t.radius;
        return t.center.distanceToSquared(this.center) <= e * e;
      }
      intersectsBox(t) {
        return t.intersectsSphere(this);
      }
      intersectsPlane(t) {
        return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
      }
      clampPoint(t, e) {
        let n = this.center.distanceToSquared(t);
        return (
          e.copy(t),
          n > this.radius * this.radius &&
            (e.sub(this.center).normalize(),
            e.multiplyScalar(this.radius).add(this.center)),
          e
        );
      }
      getBoundingBox(t) {
        return this.isEmpty()
          ? (t.makeEmpty(), t)
          : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
      }
      applyMatrix4(t) {
        return (
          this.center.applyMatrix4(t),
          (this.radius = this.radius * t.getMaxScaleOnAxis()),
          this
        );
      }
      translate(t) {
        return (this.center.add(t), this);
      }
      expandByPoint(t) {
        if (this.isEmpty())
          return (this.center.copy(t), (this.radius = 0), this);
        cs.subVectors(t, this.center);
        let e = cs.lengthSq();
        if (e > this.radius * this.radius) {
          let n = Math.sqrt(e),
            s = (n - this.radius) * 0.5;
          (this.center.addScaledVector(cs, s / n), (this.radius += s));
        }
        return this;
      }
      union(t) {
        return t.isEmpty()
          ? this
          : this.isEmpty()
            ? (this.copy(t), this)
            : (this.center.equals(t.center) === !0
                ? (this.radius = Math.max(this.radius, t.radius))
                : (Ma.subVectors(t.center, this.center).setLength(t.radius),
                  this.expandByPoint(cs.copy(t.center).add(Ma)),
                  this.expandByPoint(cs.copy(t.center).sub(Ma))),
              this);
      }
      equals(t) {
        return t.center.equals(this.center) && t.radius === this.radius;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    vn = new I(),
    ba = new I(),
    tr = new I(),
    On = new I(),
    Sa = new I(),
    er = new I(),
    Ea = new I(),
    Ss = class {
      constructor(t = new I(), e = new I(0, 0, -1)) {
        ((this.origin = t), (this.direction = e));
      }
      set(t, e) {
        return (this.origin.copy(t), this.direction.copy(e), this);
      }
      copy(t) {
        return (
          this.origin.copy(t.origin),
          this.direction.copy(t.direction),
          this
        );
      }
      at(t, e) {
        return e.copy(this.origin).addScaledVector(this.direction, t);
      }
      lookAt(t) {
        return (this.direction.copy(t).sub(this.origin).normalize(), this);
      }
      recast(t) {
        return (this.origin.copy(this.at(t, vn)), this);
      }
      closestPointToPoint(t, e) {
        e.subVectors(t, this.origin);
        let n = e.dot(this.direction);
        return n < 0
          ? e.copy(this.origin)
          : e.copy(this.origin).addScaledVector(this.direction, n);
      }
      distanceToPoint(t) {
        return Math.sqrt(this.distanceSqToPoint(t));
      }
      distanceSqToPoint(t) {
        let e = vn.subVectors(t, this.origin).dot(this.direction);
        return e < 0
          ? this.origin.distanceToSquared(t)
          : (vn.copy(this.origin).addScaledVector(this.direction, e),
            vn.distanceToSquared(t));
      }
      distanceSqToSegment(t, e, n, s) {
        (ba.copy(t).add(e).multiplyScalar(0.5),
          tr.copy(e).sub(t).normalize(),
          On.copy(this.origin).sub(ba));
        let r = t.distanceTo(e) * 0.5,
          a = -this.direction.dot(tr),
          o = On.dot(this.direction),
          c = -On.dot(tr),
          l = On.lengthSq(),
          h = Math.abs(1 - a * a),
          d,
          u,
          f,
          g;
        if (h > 0)
          if (((d = a * c - o), (u = a * o - c), (g = r * h), d >= 0))
            if (u >= -g)
              if (u <= g) {
                let _ = 1 / h;
                ((d *= _),
                  (u *= _),
                  (f = d * (d + a * u + 2 * o) + u * (a * d + u + 2 * c) + l));
              } else
                ((u = r),
                  (d = Math.max(0, -(a * u + o))),
                  (f = -d * d + u * (u + 2 * c) + l));
            else
              ((u = -r),
                (d = Math.max(0, -(a * u + o))),
                (f = -d * d + u * (u + 2 * c) + l));
          else
            u <= -g
              ? ((d = Math.max(0, -(-a * r + o))),
                (u = d > 0 ? -r : Math.min(Math.max(-r, -c), r)),
                (f = -d * d + u * (u + 2 * c) + l))
              : u <= g
                ? ((d = 0),
                  (u = Math.min(Math.max(-r, -c), r)),
                  (f = u * (u + 2 * c) + l))
                : ((d = Math.max(0, -(a * r + o))),
                  (u = d > 0 ? r : Math.min(Math.max(-r, -c), r)),
                  (f = -d * d + u * (u + 2 * c) + l));
        else
          ((u = a > 0 ? -r : r),
            (d = Math.max(0, -(a * u + o))),
            (f = -d * d + u * (u + 2 * c) + l));
        return (
          n && n.copy(this.origin).addScaledVector(this.direction, d),
          s && s.copy(ba).addScaledVector(tr, u),
          f
        );
      }
      intersectSphere(t, e) {
        vn.subVectors(t.center, this.origin);
        let n = vn.dot(this.direction),
          s = vn.dot(vn) - n * n,
          r = t.radius * t.radius;
        if (s > r) return null;
        let a = Math.sqrt(r - s),
          o = n - a,
          c = n + a;
        return c < 0 ? null : o < 0 ? this.at(c, e) : this.at(o, e);
      }
      intersectsSphere(t) {
        return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
      }
      distanceToPlane(t) {
        let e = t.normal.dot(this.direction);
        if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
        let n = -(this.origin.dot(t.normal) + t.constant) / e;
        return n >= 0 ? n : null;
      }
      intersectPlane(t, e) {
        let n = this.distanceToPlane(t);
        return n === null ? null : this.at(n, e);
      }
      intersectsPlane(t) {
        let e = t.distanceToPoint(this.origin);
        return e === 0 || t.normal.dot(this.direction) * e < 0;
      }
      intersectBox(t, e) {
        let n,
          s,
          r,
          a,
          o,
          c,
          l = 1 / this.direction.x,
          h = 1 / this.direction.y,
          d = 1 / this.direction.z,
          u = this.origin;
        return (
          l >= 0
            ? ((n = (t.min.x - u.x) * l), (s = (t.max.x - u.x) * l))
            : ((n = (t.max.x - u.x) * l), (s = (t.min.x - u.x) * l)),
          h >= 0
            ? ((r = (t.min.y - u.y) * h), (a = (t.max.y - u.y) * h))
            : ((r = (t.max.y - u.y) * h), (a = (t.min.y - u.y) * h)),
          n > a ||
          r > s ||
          ((r > n || isNaN(n)) && (n = r),
          (a < s || isNaN(s)) && (s = a),
          d >= 0
            ? ((o = (t.min.z - u.z) * d), (c = (t.max.z - u.z) * d))
            : ((o = (t.max.z - u.z) * d), (c = (t.min.z - u.z) * d)),
          n > c || o > s) ||
          ((o > n || n !== n) && (n = o), (c < s || s !== s) && (s = c), s < 0)
            ? null
            : this.at(n >= 0 ? n : s, e)
        );
      }
      intersectsBox(t) {
        return this.intersectBox(t, vn) !== null;
      }
      intersectTriangle(t, e, n, s, r) {
        (Sa.subVectors(e, t), er.subVectors(n, t), Ea.crossVectors(Sa, er));
        let a = this.direction.dot(Ea),
          o;
        if (a > 0) {
          if (s) return null;
          o = 1;
        } else if (a < 0) ((o = -1), (a = -a));
        else return null;
        On.subVectors(this.origin, t);
        let c = o * this.direction.dot(er.crossVectors(On, er));
        if (c < 0) return null;
        let l = o * this.direction.dot(Sa.cross(On));
        if (l < 0 || c + l > a) return null;
        let h = -o * On.dot(Ea);
        return h < 0 ? null : this.at(h / a, r);
      }
      applyMatrix4(t) {
        return (
          this.origin.applyMatrix4(t),
          this.direction.transformDirection(t),
          this
        );
      }
      equals(t) {
        return (
          t.origin.equals(this.origin) && t.direction.equals(this.direction)
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    Yt = class i {
      constructor(t, e, n, s, r, a, o, c, l, h, d, u, f, g, _, m) {
        ((i.prototype.isMatrix4 = !0),
          (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
          t !== void 0 &&
            this.set(t, e, n, s, r, a, o, c, l, h, d, u, f, g, _, m));
      }
      set(t, e, n, s, r, a, o, c, l, h, d, u, f, g, _, m) {
        let p = this.elements;
        return (
          (p[0] = t),
          (p[4] = e),
          (p[8] = n),
          (p[12] = s),
          (p[1] = r),
          (p[5] = a),
          (p[9] = o),
          (p[13] = c),
          (p[2] = l),
          (p[6] = h),
          (p[10] = d),
          (p[14] = u),
          (p[3] = f),
          (p[7] = g),
          (p[11] = _),
          (p[15] = m),
          this
        );
      }
      identity() {
        return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
      }
      clone() {
        return new i().fromArray(this.elements);
      }
      copy(t) {
        let e = this.elements,
          n = t.elements;
        return (
          (e[0] = n[0]),
          (e[1] = n[1]),
          (e[2] = n[2]),
          (e[3] = n[3]),
          (e[4] = n[4]),
          (e[5] = n[5]),
          (e[6] = n[6]),
          (e[7] = n[7]),
          (e[8] = n[8]),
          (e[9] = n[9]),
          (e[10] = n[10]),
          (e[11] = n[11]),
          (e[12] = n[12]),
          (e[13] = n[13]),
          (e[14] = n[14]),
          (e[15] = n[15]),
          this
        );
      }
      copyPosition(t) {
        let e = this.elements,
          n = t.elements;
        return ((e[12] = n[12]), (e[13] = n[13]), (e[14] = n[14]), this);
      }
      setFromMatrix3(t) {
        let e = t.elements;
        return (
          this.set(
            e[0],
            e[3],
            e[6],
            0,
            e[1],
            e[4],
            e[7],
            0,
            e[2],
            e[5],
            e[8],
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      extractBasis(t, e, n) {
        return (
          t.setFromMatrixColumn(this, 0),
          e.setFromMatrixColumn(this, 1),
          n.setFromMatrixColumn(this, 2),
          this
        );
      }
      makeBasis(t, e, n) {
        return (
          this.set(
            t.x,
            e.x,
            n.x,
            0,
            t.y,
            e.y,
            n.y,
            0,
            t.z,
            e.z,
            n.z,
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      extractRotation(t) {
        let e = this.elements,
          n = t.elements,
          s = 1 / Ai.setFromMatrixColumn(t, 0).length(),
          r = 1 / Ai.setFromMatrixColumn(t, 1).length(),
          a = 1 / Ai.setFromMatrixColumn(t, 2).length();
        return (
          (e[0] = n[0] * s),
          (e[1] = n[1] * s),
          (e[2] = n[2] * s),
          (e[3] = 0),
          (e[4] = n[4] * r),
          (e[5] = n[5] * r),
          (e[6] = n[6] * r),
          (e[7] = 0),
          (e[8] = n[8] * a),
          (e[9] = n[9] * a),
          (e[10] = n[10] * a),
          (e[11] = 0),
          (e[12] = 0),
          (e[13] = 0),
          (e[14] = 0),
          (e[15] = 1),
          this
        );
      }
      makeRotationFromEuler(t) {
        let e = this.elements,
          n = t.x,
          s = t.y,
          r = t.z,
          a = Math.cos(n),
          o = Math.sin(n),
          c = Math.cos(s),
          l = Math.sin(s),
          h = Math.cos(r),
          d = Math.sin(r);
        if (t.order === "XYZ") {
          let u = a * h,
            f = a * d,
            g = o * h,
            _ = o * d;
          ((e[0] = c * h),
            (e[4] = -c * d),
            (e[8] = l),
            (e[1] = f + g * l),
            (e[5] = u - _ * l),
            (e[9] = -o * c),
            (e[2] = _ - u * l),
            (e[6] = g + f * l),
            (e[10] = a * c));
        } else if (t.order === "YXZ") {
          let u = c * h,
            f = c * d,
            g = l * h,
            _ = l * d;
          ((e[0] = u + _ * o),
            (e[4] = g * o - f),
            (e[8] = a * l),
            (e[1] = a * d),
            (e[5] = a * h),
            (e[9] = -o),
            (e[2] = f * o - g),
            (e[6] = _ + u * o),
            (e[10] = a * c));
        } else if (t.order === "ZXY") {
          let u = c * h,
            f = c * d,
            g = l * h,
            _ = l * d;
          ((e[0] = u - _ * o),
            (e[4] = -a * d),
            (e[8] = g + f * o),
            (e[1] = f + g * o),
            (e[5] = a * h),
            (e[9] = _ - u * o),
            (e[2] = -a * l),
            (e[6] = o),
            (e[10] = a * c));
        } else if (t.order === "ZYX") {
          let u = a * h,
            f = a * d,
            g = o * h,
            _ = o * d;
          ((e[0] = c * h),
            (e[4] = g * l - f),
            (e[8] = u * l + _),
            (e[1] = c * d),
            (e[5] = _ * l + u),
            (e[9] = f * l - g),
            (e[2] = -l),
            (e[6] = o * c),
            (e[10] = a * c));
        } else if (t.order === "YZX") {
          let u = a * c,
            f = a * l,
            g = o * c,
            _ = o * l;
          ((e[0] = c * h),
            (e[4] = _ - u * d),
            (e[8] = g * d + f),
            (e[1] = d),
            (e[5] = a * h),
            (e[9] = -o * h),
            (e[2] = -l * h),
            (e[6] = f * d + g),
            (e[10] = u - _ * d));
        } else if (t.order === "XZY") {
          let u = a * c,
            f = a * l,
            g = o * c,
            _ = o * l;
          ((e[0] = c * h),
            (e[4] = -d),
            (e[8] = l * h),
            (e[1] = u * d + _),
            (e[5] = a * h),
            (e[9] = f * d - g),
            (e[2] = g * d - f),
            (e[6] = o * h),
            (e[10] = _ * d + u));
        }
        return (
          (e[3] = 0),
          (e[7] = 0),
          (e[11] = 0),
          (e[12] = 0),
          (e[13] = 0),
          (e[14] = 0),
          (e[15] = 1),
          this
        );
      }
      makeRotationFromQuaternion(t) {
        return this.compose(Pd, t, Ld);
      }
      lookAt(t, e, n) {
        let s = this.elements;
        return (
          Oe.subVectors(t, e),
          Oe.lengthSq() === 0 && (Oe.z = 1),
          Oe.normalize(),
          Bn.crossVectors(n, Oe),
          Bn.lengthSq() === 0 &&
            (Math.abs(n.z) === 1 ? (Oe.x += 1e-4) : (Oe.z += 1e-4),
            Oe.normalize(),
            Bn.crossVectors(n, Oe)),
          Bn.normalize(),
          nr.crossVectors(Oe, Bn),
          (s[0] = Bn.x),
          (s[4] = nr.x),
          (s[8] = Oe.x),
          (s[1] = Bn.y),
          (s[5] = nr.y),
          (s[9] = Oe.y),
          (s[2] = Bn.z),
          (s[6] = nr.z),
          (s[10] = Oe.z),
          this
        );
      }
      multiply(t) {
        return this.multiplyMatrices(this, t);
      }
      premultiply(t) {
        return this.multiplyMatrices(t, this);
      }
      multiplyMatrices(t, e) {
        let n = t.elements,
          s = e.elements,
          r = this.elements,
          a = n[0],
          o = n[4],
          c = n[8],
          l = n[12],
          h = n[1],
          d = n[5],
          u = n[9],
          f = n[13],
          g = n[2],
          _ = n[6],
          m = n[10],
          p = n[14],
          E = n[3],
          b = n[7],
          x = n[11],
          C = n[15],
          w = s[0],
          A = s[4],
          R = s[8],
          S = s[12],
          y = s[1],
          P = s[5],
          k = s[9],
          O = s[13],
          H = s[2],
          J = s[6],
          W = s[10],
          tt = s[14],
          G = s[3],
          st = s[7],
          ht = s[11],
          Mt = s[15];
        return (
          (r[0] = a * w + o * y + c * H + l * G),
          (r[4] = a * A + o * P + c * J + l * st),
          (r[8] = a * R + o * k + c * W + l * ht),
          (r[12] = a * S + o * O + c * tt + l * Mt),
          (r[1] = h * w + d * y + u * H + f * G),
          (r[5] = h * A + d * P + u * J + f * st),
          (r[9] = h * R + d * k + u * W + f * ht),
          (r[13] = h * S + d * O + u * tt + f * Mt),
          (r[2] = g * w + _ * y + m * H + p * G),
          (r[6] = g * A + _ * P + m * J + p * st),
          (r[10] = g * R + _ * k + m * W + p * ht),
          (r[14] = g * S + _ * O + m * tt + p * Mt),
          (r[3] = E * w + b * y + x * H + C * G),
          (r[7] = E * A + b * P + x * J + C * st),
          (r[11] = E * R + b * k + x * W + C * ht),
          (r[15] = E * S + b * O + x * tt + C * Mt),
          this
        );
      }
      multiplyScalar(t) {
        let e = this.elements;
        return (
          (e[0] *= t),
          (e[4] *= t),
          (e[8] *= t),
          (e[12] *= t),
          (e[1] *= t),
          (e[5] *= t),
          (e[9] *= t),
          (e[13] *= t),
          (e[2] *= t),
          (e[6] *= t),
          (e[10] *= t),
          (e[14] *= t),
          (e[3] *= t),
          (e[7] *= t),
          (e[11] *= t),
          (e[15] *= t),
          this
        );
      }
      determinant() {
        let t = this.elements,
          e = t[0],
          n = t[4],
          s = t[8],
          r = t[12],
          a = t[1],
          o = t[5],
          c = t[9],
          l = t[13],
          h = t[2],
          d = t[6],
          u = t[10],
          f = t[14],
          g = t[3],
          _ = t[7],
          m = t[11],
          p = t[15];
        return (
          g *
            (+r * c * d -
              s * l * d -
              r * o * u +
              n * l * u +
              s * o * f -
              n * c * f) +
          _ *
            (+e * c * f -
              e * l * u +
              r * a * u -
              s * a * f +
              s * l * h -
              r * c * h) +
          m *
            (+e * l * d -
              e * o * f -
              r * a * d +
              n * a * f +
              r * o * h -
              n * l * h) +
          p *
            (-s * o * h -
              e * c * d +
              e * o * u +
              s * a * d -
              n * a * u +
              n * c * h)
        );
      }
      transpose() {
        let t = this.elements,
          e;
        return (
          (e = t[1]),
          (t[1] = t[4]),
          (t[4] = e),
          (e = t[2]),
          (t[2] = t[8]),
          (t[8] = e),
          (e = t[6]),
          (t[6] = t[9]),
          (t[9] = e),
          (e = t[3]),
          (t[3] = t[12]),
          (t[12] = e),
          (e = t[7]),
          (t[7] = t[13]),
          (t[13] = e),
          (e = t[11]),
          (t[11] = t[14]),
          (t[14] = e),
          this
        );
      }
      setPosition(t, e, n) {
        let s = this.elements;
        return (
          t.isVector3
            ? ((s[12] = t.x), (s[13] = t.y), (s[14] = t.z))
            : ((s[12] = t), (s[13] = e), (s[14] = n)),
          this
        );
      }
      invert() {
        let t = this.elements,
          e = t[0],
          n = t[1],
          s = t[2],
          r = t[3],
          a = t[4],
          o = t[5],
          c = t[6],
          l = t[7],
          h = t[8],
          d = t[9],
          u = t[10],
          f = t[11],
          g = t[12],
          _ = t[13],
          m = t[14],
          p = t[15],
          E =
            d * m * l -
            _ * u * l +
            _ * c * f -
            o * m * f -
            d * c * p +
            o * u * p,
          b =
            g * u * l -
            h * m * l -
            g * c * f +
            a * m * f +
            h * c * p -
            a * u * p,
          x =
            h * _ * l -
            g * d * l +
            g * o * f -
            a * _ * f -
            h * o * p +
            a * d * p,
          C =
            g * d * c -
            h * _ * c -
            g * o * u +
            a * _ * u +
            h * o * m -
            a * d * m,
          w = e * E + n * b + s * x + r * C;
        if (w === 0)
          return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        let A = 1 / w;
        return (
          (t[0] = E * A),
          (t[1] =
            (_ * u * r -
              d * m * r -
              _ * s * f +
              n * m * f +
              d * s * p -
              n * u * p) *
            A),
          (t[2] =
            (o * m * r -
              _ * c * r +
              _ * s * l -
              n * m * l -
              o * s * p +
              n * c * p) *
            A),
          (t[3] =
            (d * c * r -
              o * u * r -
              d * s * l +
              n * u * l +
              o * s * f -
              n * c * f) *
            A),
          (t[4] = b * A),
          (t[5] =
            (h * m * r -
              g * u * r +
              g * s * f -
              e * m * f -
              h * s * p +
              e * u * p) *
            A),
          (t[6] =
            (g * c * r -
              a * m * r -
              g * s * l +
              e * m * l +
              a * s * p -
              e * c * p) *
            A),
          (t[7] =
            (a * u * r -
              h * c * r +
              h * s * l -
              e * u * l -
              a * s * f +
              e * c * f) *
            A),
          (t[8] = x * A),
          (t[9] =
            (g * d * r -
              h * _ * r -
              g * n * f +
              e * _ * f +
              h * n * p -
              e * d * p) *
            A),
          (t[10] =
            (a * _ * r -
              g * o * r +
              g * n * l -
              e * _ * l -
              a * n * p +
              e * o * p) *
            A),
          (t[11] =
            (h * o * r -
              a * d * r -
              h * n * l +
              e * d * l +
              a * n * f -
              e * o * f) *
            A),
          (t[12] = C * A),
          (t[13] =
            (h * _ * s -
              g * d * s +
              g * n * u -
              e * _ * u -
              h * n * m +
              e * d * m) *
            A),
          (t[14] =
            (g * o * s -
              a * _ * s -
              g * n * c +
              e * _ * c +
              a * n * m -
              e * o * m) *
            A),
          (t[15] =
            (a * d * s -
              h * o * s +
              h * n * c -
              e * d * c -
              a * n * u +
              e * o * u) *
            A),
          this
        );
      }
      scale(t) {
        let e = this.elements,
          n = t.x,
          s = t.y,
          r = t.z;
        return (
          (e[0] *= n),
          (e[4] *= s),
          (e[8] *= r),
          (e[1] *= n),
          (e[5] *= s),
          (e[9] *= r),
          (e[2] *= n),
          (e[6] *= s),
          (e[10] *= r),
          (e[3] *= n),
          (e[7] *= s),
          (e[11] *= r),
          this
        );
      }
      getMaxScaleOnAxis() {
        let t = this.elements,
          e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
          n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
          s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
        return Math.sqrt(Math.max(e, n, s));
      }
      makeTranslation(t, e, n) {
        return (
          t.isVector3
            ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1)
            : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1),
          this
        );
      }
      makeRotationX(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (
          this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1),
          this
        );
      }
      makeRotationY(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (
          this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1),
          this
        );
      }
      makeRotationZ(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (
          this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1),
          this
        );
      }
      makeRotationAxis(t, e) {
        let n = Math.cos(e),
          s = Math.sin(e),
          r = 1 - n,
          a = t.x,
          o = t.y,
          c = t.z,
          l = r * a,
          h = r * o;
        return (
          this.set(
            l * a + n,
            l * o - s * c,
            l * c + s * o,
            0,
            l * o + s * c,
            h * o + n,
            h * c - s * a,
            0,
            l * c - s * o,
            h * c + s * a,
            r * c * c + n,
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      makeScale(t, e, n) {
        return (this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this);
      }
      makeShear(t, e, n, s, r, a) {
        return (this.set(1, n, r, 0, t, 1, a, 0, e, s, 1, 0, 0, 0, 0, 1), this);
      }
      compose(t, e, n) {
        let s = this.elements,
          r = e._x,
          a = e._y,
          o = e._z,
          c = e._w,
          l = r + r,
          h = a + a,
          d = o + o,
          u = r * l,
          f = r * h,
          g = r * d,
          _ = a * h,
          m = a * d,
          p = o * d,
          E = c * l,
          b = c * h,
          x = c * d,
          C = n.x,
          w = n.y,
          A = n.z;
        return (
          (s[0] = (1 - (_ + p)) * C),
          (s[1] = (f + x) * C),
          (s[2] = (g - b) * C),
          (s[3] = 0),
          (s[4] = (f - x) * w),
          (s[5] = (1 - (u + p)) * w),
          (s[6] = (m + E) * w),
          (s[7] = 0),
          (s[8] = (g + b) * A),
          (s[9] = (m - E) * A),
          (s[10] = (1 - (u + _)) * A),
          (s[11] = 0),
          (s[12] = t.x),
          (s[13] = t.y),
          (s[14] = t.z),
          (s[15] = 1),
          this
        );
      }
      decompose(t, e, n) {
        let s = this.elements,
          r = Ai.set(s[0], s[1], s[2]).length(),
          a = Ai.set(s[4], s[5], s[6]).length(),
          o = Ai.set(s[8], s[9], s[10]).length();
        (this.determinant() < 0 && (r = -r),
          (t.x = s[12]),
          (t.y = s[13]),
          (t.z = s[14]),
          sn.copy(this));
        let l = 1 / r,
          h = 1 / a,
          d = 1 / o;
        return (
          (sn.elements[0] *= l),
          (sn.elements[1] *= l),
          (sn.elements[2] *= l),
          (sn.elements[4] *= h),
          (sn.elements[5] *= h),
          (sn.elements[6] *= h),
          (sn.elements[8] *= d),
          (sn.elements[9] *= d),
          (sn.elements[10] *= d),
          e.setFromRotationMatrix(sn),
          (n.x = r),
          (n.y = a),
          (n.z = o),
          this
        );
      }
      makePerspective(t, e, n, s, r, a, o = wn) {
        let c = this.elements,
          l = (2 * r) / (e - t),
          h = (2 * r) / (n - s),
          d = (e + t) / (e - t),
          u = (n + s) / (n - s),
          f,
          g;
        if (o === wn) ((f = -(a + r) / (a - r)), (g = (-2 * a * r) / (a - r)));
        else if (o === Cr) ((f = -a / (a - r)), (g = (-a * r) / (a - r)));
        else
          throw new Error(
            "THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o,
          );
        return (
          (c[0] = l),
          (c[4] = 0),
          (c[8] = d),
          (c[12] = 0),
          (c[1] = 0),
          (c[5] = h),
          (c[9] = u),
          (c[13] = 0),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = f),
          (c[14] = g),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = -1),
          (c[15] = 0),
          this
        );
      }
      makeOrthographic(t, e, n, s, r, a, o = wn) {
        let c = this.elements,
          l = 1 / (e - t),
          h = 1 / (n - s),
          d = 1 / (a - r),
          u = (e + t) * l,
          f = (n + s) * h,
          g,
          _;
        if (o === wn) ((g = (a + r) * d), (_ = -2 * d));
        else if (o === Cr) ((g = r * d), (_ = -1 * d));
        else
          throw new Error(
            "THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o,
          );
        return (
          (c[0] = 2 * l),
          (c[4] = 0),
          (c[8] = 0),
          (c[12] = -u),
          (c[1] = 0),
          (c[5] = 2 * h),
          (c[9] = 0),
          (c[13] = -f),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = _),
          (c[14] = -g),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = 0),
          (c[15] = 1),
          this
        );
      }
      equals(t) {
        let e = this.elements,
          n = t.elements;
        for (let s = 0; s < 16; s++) if (e[s] !== n[s]) return !1;
        return !0;
      }
      fromArray(t, e = 0) {
        for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
        return this;
      }
      toArray(t = [], e = 0) {
        let n = this.elements;
        return (
          (t[e] = n[0]),
          (t[e + 1] = n[1]),
          (t[e + 2] = n[2]),
          (t[e + 3] = n[3]),
          (t[e + 4] = n[4]),
          (t[e + 5] = n[5]),
          (t[e + 6] = n[6]),
          (t[e + 7] = n[7]),
          (t[e + 8] = n[8]),
          (t[e + 9] = n[9]),
          (t[e + 10] = n[10]),
          (t[e + 11] = n[11]),
          (t[e + 12] = n[12]),
          (t[e + 13] = n[13]),
          (t[e + 14] = n[14]),
          (t[e + 15] = n[15]),
          t
        );
      }
    },
    Ai = new I(),
    sn = new Yt(),
    Pd = new I(0, 0, 0),
    Ld = new I(1, 1, 1),
    Bn = new I(),
    nr = new I(),
    Oe = new I(),
    Il = new Yt(),
    Pl = new $n(),
    ke = class i {
      constructor(t = 0, e = 0, n = 0, s = i.DEFAULT_ORDER) {
        ((this.isEuler = !0),
          (this._x = t),
          (this._y = e),
          (this._z = n),
          (this._order = s));
      }
      get x() {
        return this._x;
      }
      set x(t) {
        ((this._x = t), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(t) {
        ((this._y = t), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(t) {
        ((this._z = t), this._onChangeCallback());
      }
      get order() {
        return this._order;
      }
      set order(t) {
        ((this._order = t), this._onChangeCallback());
      }
      set(t, e, n, s = this._order) {
        return (
          (this._x = t),
          (this._y = e),
          (this._z = n),
          (this._order = s),
          this._onChangeCallback(),
          this
        );
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._order);
      }
      copy(t) {
        return (
          (this._x = t._x),
          (this._y = t._y),
          (this._z = t._z),
          (this._order = t._order),
          this._onChangeCallback(),
          this
        );
      }
      setFromRotationMatrix(t, e = this._order, n = !0) {
        let s = t.elements,
          r = s[0],
          a = s[4],
          o = s[8],
          c = s[1],
          l = s[5],
          h = s[9],
          d = s[2],
          u = s[6],
          f = s[10];
        switch (e) {
          case "XYZ":
            ((this._y = Math.asin(xe(o, -1, 1))),
              Math.abs(o) < 0.9999999
                ? ((this._x = Math.atan2(-h, f)), (this._z = Math.atan2(-a, r)))
                : ((this._x = Math.atan2(u, l)), (this._z = 0)));
            break;
          case "YXZ":
            ((this._x = Math.asin(-xe(h, -1, 1))),
              Math.abs(h) < 0.9999999
                ? ((this._y = Math.atan2(o, f)), (this._z = Math.atan2(c, l)))
                : ((this._y = Math.atan2(-d, r)), (this._z = 0)));
            break;
          case "ZXY":
            ((this._x = Math.asin(xe(u, -1, 1))),
              Math.abs(u) < 0.9999999
                ? ((this._y = Math.atan2(-d, f)), (this._z = Math.atan2(-a, l)))
                : ((this._y = 0), (this._z = Math.atan2(c, r))));
            break;
          case "ZYX":
            ((this._y = Math.asin(-xe(d, -1, 1))),
              Math.abs(d) < 0.9999999
                ? ((this._x = Math.atan2(u, f)), (this._z = Math.atan2(c, r)))
                : ((this._x = 0), (this._z = Math.atan2(-a, l))));
            break;
          case "YZX":
            ((this._z = Math.asin(xe(c, -1, 1))),
              Math.abs(c) < 0.9999999
                ? ((this._x = Math.atan2(-h, l)), (this._y = Math.atan2(-d, r)))
                : ((this._x = 0), (this._y = Math.atan2(o, f))));
            break;
          case "XZY":
            ((this._z = Math.asin(-xe(a, -1, 1))),
              Math.abs(a) < 0.9999999
                ? ((this._x = Math.atan2(u, l)), (this._y = Math.atan2(o, r)))
                : ((this._x = Math.atan2(-h, f)), (this._y = 0)));
            break;
          default:
            console.warn(
              "THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " +
                e,
            );
        }
        return ((this._order = e), n === !0 && this._onChangeCallback(), this);
      }
      setFromQuaternion(t, e, n) {
        return (
          Il.makeRotationFromQuaternion(t),
          this.setFromRotationMatrix(Il, e, n)
        );
      }
      setFromVector3(t, e = this._order) {
        return this.set(t.x, t.y, t.z, e);
      }
      reorder(t) {
        return (Pl.setFromEuler(this), this.setFromQuaternion(Pl, t));
      }
      equals(t) {
        return (
          t._x === this._x &&
          t._y === this._y &&
          t._z === this._z &&
          t._order === this._order
        );
      }
      fromArray(t) {
        return (
          (this._x = t[0]),
          (this._y = t[1]),
          (this._z = t[2]),
          t[3] !== void 0 && (this._order = t[3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(t = [], e = 0) {
        return (
          (t[e] = this._x),
          (t[e + 1] = this._y),
          (t[e + 2] = this._z),
          (t[e + 3] = this._order),
          t
        );
      }
      _onChange(t) {
        return ((this._onChangeCallback = t), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._order);
      }
    };
  ke.DEFAULT_ORDER = "XYZ";
  var Es = class {
      constructor() {
        this.mask = 1;
      }
      set(t) {
        this.mask = ((1 << t) | 0) >>> 0;
      }
      enable(t) {
        this.mask |= (1 << t) | 0;
      }
      enableAll() {
        this.mask = -1;
      }
      toggle(t) {
        this.mask ^= (1 << t) | 0;
      }
      disable(t) {
        this.mask &= ~((1 << t) | 0);
      }
      disableAll() {
        this.mask = 0;
      }
      test(t) {
        return (this.mask & t.mask) !== 0;
      }
      isEnabled(t) {
        return (this.mask & ((1 << t) | 0)) !== 0;
      }
    },
    Dd = 0,
    Ll = new I(),
    Ci = new $n(),
    yn = new Yt(),
    ir = new I(),
    ls = new I(),
    Ud = new I(),
    Nd = new $n(),
    Dl = new I(1, 0, 0),
    Ul = new I(0, 1, 0),
    Nl = new I(0, 0, 1),
    Fl = { type: "added" },
    Fd = { type: "removed" },
    Ri = { type: "childadded", child: null },
    wa = { type: "childremoved", child: null },
    de = class i extends Xn {
      constructor() {
        (super(),
          (this.isObject3D = !0),
          Object.defineProperty(this, "id", { value: Dd++ }),
          (this.uuid = ts()),
          (this.name = ""),
          (this.type = "Object3D"),
          (this.parent = null),
          (this.children = []),
          (this.up = i.DEFAULT_UP.clone()));
        let t = new I(),
          e = new ke(),
          n = new $n(),
          s = new I(1, 1, 1);
        function r() {
          n.setFromEuler(e, !1);
        }
        function a() {
          e.setFromQuaternion(n, void 0, !1);
        }
        (e._onChange(r),
          n._onChange(a),
          Object.defineProperties(this, {
            position: { configurable: !0, enumerable: !0, value: t },
            rotation: { configurable: !0, enumerable: !0, value: e },
            quaternion: { configurable: !0, enumerable: !0, value: n },
            scale: { configurable: !0, enumerable: !0, value: s },
            modelViewMatrix: { value: new Yt() },
            normalMatrix: { value: new Dt() },
          }),
          (this.matrix = new Yt()),
          (this.matrixWorld = new Yt()),
          (this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE),
          (this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
          (this.matrixWorldNeedsUpdate = !1),
          (this.layers = new Es()),
          (this.visible = !0),
          (this.castShadow = !1),
          (this.receiveShadow = !1),
          (this.frustumCulled = !0),
          (this.renderOrder = 0),
          (this.animations = []),
          (this.userData = {}));
      }
      onBeforeShadow() {}
      onAfterShadow() {}
      onBeforeRender() {}
      onAfterRender() {}
      applyMatrix4(t) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          this.matrix.premultiply(t),
          this.matrix.decompose(this.position, this.quaternion, this.scale));
      }
      applyQuaternion(t) {
        return (this.quaternion.premultiply(t), this);
      }
      setRotationFromAxisAngle(t, e) {
        this.quaternion.setFromAxisAngle(t, e);
      }
      setRotationFromEuler(t) {
        this.quaternion.setFromEuler(t, !0);
      }
      setRotationFromMatrix(t) {
        this.quaternion.setFromRotationMatrix(t);
      }
      setRotationFromQuaternion(t) {
        this.quaternion.copy(t);
      }
      rotateOnAxis(t, e) {
        return (Ci.setFromAxisAngle(t, e), this.quaternion.multiply(Ci), this);
      }
      rotateOnWorldAxis(t, e) {
        return (
          Ci.setFromAxisAngle(t, e),
          this.quaternion.premultiply(Ci),
          this
        );
      }
      rotateX(t) {
        return this.rotateOnAxis(Dl, t);
      }
      rotateY(t) {
        return this.rotateOnAxis(Ul, t);
      }
      rotateZ(t) {
        return this.rotateOnAxis(Nl, t);
      }
      translateOnAxis(t, e) {
        return (
          Ll.copy(t).applyQuaternion(this.quaternion),
          this.position.add(Ll.multiplyScalar(e)),
          this
        );
      }
      translateX(t) {
        return this.translateOnAxis(Dl, t);
      }
      translateY(t) {
        return this.translateOnAxis(Ul, t);
      }
      translateZ(t) {
        return this.translateOnAxis(Nl, t);
      }
      localToWorld(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          t.applyMatrix4(this.matrixWorld)
        );
      }
      worldToLocal(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          t.applyMatrix4(yn.copy(this.matrixWorld).invert())
        );
      }
      lookAt(t, e, n) {
        t.isVector3 ? ir.copy(t) : ir.set(t, e, n);
        let s = this.parent;
        (this.updateWorldMatrix(!0, !1),
          ls.setFromMatrixPosition(this.matrixWorld),
          this.isCamera || this.isLight
            ? yn.lookAt(ls, ir, this.up)
            : yn.lookAt(ir, ls, this.up),
          this.quaternion.setFromRotationMatrix(yn),
          s &&
            (yn.extractRotation(s.matrixWorld),
            Ci.setFromRotationMatrix(yn),
            this.quaternion.premultiply(Ci.invert())));
      }
      add(t) {
        if (arguments.length > 1) {
          for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
          return this;
        }
        return t === this
          ? (console.error(
              "THREE.Object3D.add: object can't be added as a child of itself.",
              t,
            ),
            this)
          : (t && t.isObject3D
              ? (t.removeFromParent(),
                (t.parent = this),
                this.children.push(t),
                t.dispatchEvent(Fl),
                (Ri.child = t),
                this.dispatchEvent(Ri),
                (Ri.child = null))
              : console.error(
                  "THREE.Object3D.add: object not an instance of THREE.Object3D.",
                  t,
                ),
            this);
      }
      remove(t) {
        if (arguments.length > 1) {
          for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
          return this;
        }
        let e = this.children.indexOf(t);
        return (
          e !== -1 &&
            ((t.parent = null),
            this.children.splice(e, 1),
            t.dispatchEvent(Fd),
            (wa.child = t),
            this.dispatchEvent(wa),
            (wa.child = null)),
          this
        );
      }
      removeFromParent() {
        let t = this.parent;
        return (t !== null && t.remove(this), this);
      }
      clear() {
        return this.remove(...this.children);
      }
      attach(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          yn.copy(this.matrixWorld).invert(),
          t.parent !== null &&
            (t.parent.updateWorldMatrix(!0, !1),
            yn.multiply(t.parent.matrixWorld)),
          t.applyMatrix4(yn),
          t.removeFromParent(),
          (t.parent = this),
          this.children.push(t),
          t.updateWorldMatrix(!1, !0),
          t.dispatchEvent(Fl),
          (Ri.child = t),
          this.dispatchEvent(Ri),
          (Ri.child = null),
          this
        );
      }
      getObjectById(t) {
        return this.getObjectByProperty("id", t);
      }
      getObjectByName(t) {
        return this.getObjectByProperty("name", t);
      }
      getObjectByProperty(t, e) {
        if (this[t] === e) return this;
        for (let n = 0, s = this.children.length; n < s; n++) {
          let a = this.children[n].getObjectByProperty(t, e);
          if (a !== void 0) return a;
        }
      }
      getObjectsByProperty(t, e, n = []) {
        this[t] === e && n.push(this);
        let s = this.children;
        for (let r = 0, a = s.length; r < a; r++)
          s[r].getObjectsByProperty(t, e, n);
        return n;
      }
      getWorldPosition(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          t.setFromMatrixPosition(this.matrixWorld)
        );
      }
      getWorldQuaternion(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          this.matrixWorld.decompose(ls, t, Ud),
          t
        );
      }
      getWorldScale(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          this.matrixWorld.decompose(ls, Nd, t),
          t
        );
      }
      getWorldDirection(t) {
        this.updateWorldMatrix(!0, !1);
        let e = this.matrixWorld.elements;
        return t.set(e[8], e[9], e[10]).normalize();
      }
      raycast() {}
      traverse(t) {
        t(this);
        let e = this.children;
        for (let n = 0, s = e.length; n < s; n++) e[n].traverse(t);
      }
      traverseVisible(t) {
        if (this.visible === !1) return;
        t(this);
        let e = this.children;
        for (let n = 0, s = e.length; n < s; n++) e[n].traverseVisible(t);
      }
      traverseAncestors(t) {
        let e = this.parent;
        e !== null && (t(e), e.traverseAncestors(t));
      }
      updateMatrix() {
        (this.matrix.compose(this.position, this.quaternion, this.scale),
          (this.matrixWorldNeedsUpdate = !0));
      }
      updateMatrixWorld(t) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          (this.matrixWorldNeedsUpdate || t) &&
            (this.matrixWorldAutoUpdate === !0 &&
              (this.parent === null
                ? this.matrixWorld.copy(this.matrix)
                : this.matrixWorld.multiplyMatrices(
                    this.parent.matrixWorld,
                    this.matrix,
                  )),
            (this.matrixWorldNeedsUpdate = !1),
            (t = !0)));
        let e = this.children;
        for (let n = 0, s = e.length; n < s; n++) e[n].updateMatrixWorld(t);
      }
      updateWorldMatrix(t, e) {
        let n = this.parent;
        if (
          (t === !0 && n !== null && n.updateWorldMatrix(!0, !1),
          this.matrixAutoUpdate && this.updateMatrix(),
          this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(
                  this.parent.matrixWorld,
                  this.matrix,
                )),
          e === !0)
        ) {
          let s = this.children;
          for (let r = 0, a = s.length; r < a; r++)
            s[r].updateWorldMatrix(!1, !0);
        }
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string",
          n = {};
        e &&
          ((t = {
            geometries: {},
            materials: {},
            textures: {},
            images: {},
            shapes: {},
            skeletons: {},
            animations: {},
            nodes: {},
          }),
          (n.metadata = {
            version: 4.6,
            type: "Object",
            generator: "Object3D.toJSON",
          }));
        let s = {};
        ((s.uuid = this.uuid),
          (s.type = this.type),
          this.name !== "" && (s.name = this.name),
          this.castShadow === !0 && (s.castShadow = !0),
          this.receiveShadow === !0 && (s.receiveShadow = !0),
          this.visible === !1 && (s.visible = !1),
          this.frustumCulled === !1 && (s.frustumCulled = !1),
          this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
          Object.keys(this.userData).length > 0 && (s.userData = this.userData),
          (s.layers = this.layers.mask),
          (s.matrix = this.matrix.toArray()),
          (s.up = this.up.toArray()),
          this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1),
          this.isInstancedMesh &&
            ((s.type = "InstancedMesh"),
            (s.count = this.count),
            (s.instanceMatrix = this.instanceMatrix.toJSON()),
            this.instanceColor !== null &&
              (s.instanceColor = this.instanceColor.toJSON())),
          this.isBatchedMesh &&
            ((s.type = "BatchedMesh"),
            (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
            (s.sortObjects = this.sortObjects),
            (s.drawRanges = this._drawRanges),
            (s.reservedRanges = this._reservedRanges),
            (s.visibility = this._visibility),
            (s.active = this._active),
            (s.bounds = this._bounds.map((o) => ({
              boxInitialized: o.boxInitialized,
              boxMin: o.box.min.toArray(),
              boxMax: o.box.max.toArray(),
              sphereInitialized: o.sphereInitialized,
              sphereRadius: o.sphere.radius,
              sphereCenter: o.sphere.center.toArray(),
            }))),
            (s.maxInstanceCount = this._maxInstanceCount),
            (s.maxVertexCount = this._maxVertexCount),
            (s.maxIndexCount = this._maxIndexCount),
            (s.geometryInitialized = this._geometryInitialized),
            (s.geometryCount = this._geometryCount),
            (s.matricesTexture = this._matricesTexture.toJSON(t)),
            this._colorsTexture !== null &&
              (s.colorsTexture = this._colorsTexture.toJSON(t)),
            this.boundingSphere !== null &&
              (s.boundingSphere = {
                center: s.boundingSphere.center.toArray(),
                radius: s.boundingSphere.radius,
              }),
            this.boundingBox !== null &&
              (s.boundingBox = {
                min: s.boundingBox.min.toArray(),
                max: s.boundingBox.max.toArray(),
              })));
        function r(o, c) {
          return (o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(t)), c.uuid);
        }
        if (this.isScene)
          (this.background &&
            (this.background.isColor
              ? (s.background = this.background.toJSON())
              : this.background.isTexture &&
                (s.background = this.background.toJSON(t).uuid)),
            this.environment &&
              this.environment.isTexture &&
              this.environment.isRenderTargetTexture !== !0 &&
              (s.environment = this.environment.toJSON(t).uuid));
        else if (this.isMesh || this.isLine || this.isPoints) {
          s.geometry = r(t.geometries, this.geometry);
          let o = this.geometry.parameters;
          if (o !== void 0 && o.shapes !== void 0) {
            let c = o.shapes;
            if (Array.isArray(c))
              for (let l = 0, h = c.length; l < h; l++) {
                let d = c[l];
                r(t.shapes, d);
              }
            else r(t.shapes, c);
          }
        }
        if (
          (this.isSkinnedMesh &&
            ((s.bindMode = this.bindMode),
            (s.bindMatrix = this.bindMatrix.toArray()),
            this.skeleton !== void 0 &&
              (r(t.skeletons, this.skeleton),
              (s.skeleton = this.skeleton.uuid))),
          this.material !== void 0)
        )
          if (Array.isArray(this.material)) {
            let o = [];
            for (let c = 0, l = this.material.length; c < l; c++)
              o.push(r(t.materials, this.material[c]));
            s.material = o;
          } else s.material = r(t.materials, this.material);
        if (this.children.length > 0) {
          s.children = [];
          for (let o = 0; o < this.children.length; o++)
            s.children.push(this.children[o].toJSON(t).object);
        }
        if (this.animations.length > 0) {
          s.animations = [];
          for (let o = 0; o < this.animations.length; o++) {
            let c = this.animations[o];
            s.animations.push(r(t.animations, c));
          }
        }
        if (e) {
          let o = a(t.geometries),
            c = a(t.materials),
            l = a(t.textures),
            h = a(t.images),
            d = a(t.shapes),
            u = a(t.skeletons),
            f = a(t.animations),
            g = a(t.nodes);
          (o.length > 0 && (n.geometries = o),
            c.length > 0 && (n.materials = c),
            l.length > 0 && (n.textures = l),
            h.length > 0 && (n.images = h),
            d.length > 0 && (n.shapes = d),
            u.length > 0 && (n.skeletons = u),
            f.length > 0 && (n.animations = f),
            g.length > 0 && (n.nodes = g));
        }
        return ((n.object = s), n);
        function a(o) {
          let c = [];
          for (let l in o) {
            let h = o[l];
            (delete h.metadata, c.push(h));
          }
          return c;
        }
      }
      clone(t) {
        return new this.constructor().copy(this, t);
      }
      copy(t, e = !0) {
        if (
          ((this.name = t.name),
          this.up.copy(t.up),
          this.position.copy(t.position),
          (this.rotation.order = t.rotation.order),
          this.quaternion.copy(t.quaternion),
          this.scale.copy(t.scale),
          this.matrix.copy(t.matrix),
          this.matrixWorld.copy(t.matrixWorld),
          (this.matrixAutoUpdate = t.matrixAutoUpdate),
          (this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate),
          (this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate),
          (this.layers.mask = t.layers.mask),
          (this.visible = t.visible),
          (this.castShadow = t.castShadow),
          (this.receiveShadow = t.receiveShadow),
          (this.frustumCulled = t.frustumCulled),
          (this.renderOrder = t.renderOrder),
          (this.animations = t.animations.slice()),
          (this.userData = JSON.parse(JSON.stringify(t.userData))),
          e === !0)
        )
          for (let n = 0; n < t.children.length; n++) {
            let s = t.children[n];
            this.add(s.clone());
          }
        return this;
      }
    };
  de.DEFAULT_UP = new I(0, 1, 0);
  de.DEFAULT_MATRIX_AUTO_UPDATE = !0;
  de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
  var rn = new I(),
    Mn = new I(),
    Ta = new I(),
    bn = new I(),
    Ii = new I(),
    Pi = new I(),
    Ol = new I(),
    Aa = new I(),
    Ca = new I(),
    Ra = new I(),
    Ia = new qt(),
    Pa = new qt(),
    La = new qt(),
    li = class i {
      constructor(t = new I(), e = new I(), n = new I()) {
        ((this.a = t), (this.b = e), (this.c = n));
      }
      static getNormal(t, e, n, s) {
        (s.subVectors(n, e), rn.subVectors(t, e), s.cross(rn));
        let r = s.lengthSq();
        return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
      }
      static getBarycoord(t, e, n, s, r) {
        (rn.subVectors(s, e), Mn.subVectors(n, e), Ta.subVectors(t, e));
        let a = rn.dot(rn),
          o = rn.dot(Mn),
          c = rn.dot(Ta),
          l = Mn.dot(Mn),
          h = Mn.dot(Ta),
          d = a * l - o * o;
        if (d === 0) return (r.set(0, 0, 0), null);
        let u = 1 / d,
          f = (l * c - o * h) * u,
          g = (a * h - o * c) * u;
        return r.set(1 - f - g, g, f);
      }
      static containsPoint(t, e, n, s) {
        return this.getBarycoord(t, e, n, s, bn) === null
          ? !1
          : bn.x >= 0 && bn.y >= 0 && bn.x + bn.y <= 1;
      }
      static getInterpolation(t, e, n, s, r, a, o, c) {
        return this.getBarycoord(t, e, n, s, bn) === null
          ? ((c.x = 0),
            (c.y = 0),
            "z" in c && (c.z = 0),
            "w" in c && (c.w = 0),
            null)
          : (c.setScalar(0),
            c.addScaledVector(r, bn.x),
            c.addScaledVector(a, bn.y),
            c.addScaledVector(o, bn.z),
            c);
      }
      static getInterpolatedAttribute(t, e, n, s, r, a) {
        return (
          Ia.setScalar(0),
          Pa.setScalar(0),
          La.setScalar(0),
          Ia.fromBufferAttribute(t, e),
          Pa.fromBufferAttribute(t, n),
          La.fromBufferAttribute(t, s),
          a.setScalar(0),
          a.addScaledVector(Ia, r.x),
          a.addScaledVector(Pa, r.y),
          a.addScaledVector(La, r.z),
          a
        );
      }
      static isFrontFacing(t, e, n, s) {
        return (
          rn.subVectors(n, e),
          Mn.subVectors(t, e),
          rn.cross(Mn).dot(s) < 0
        );
      }
      set(t, e, n) {
        return (this.a.copy(t), this.b.copy(e), this.c.copy(n), this);
      }
      setFromPointsAndIndices(t, e, n, s) {
        return (this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this);
      }
      setFromAttributeAndIndices(t, e, n, s) {
        return (
          this.a.fromBufferAttribute(t, e),
          this.b.fromBufferAttribute(t, n),
          this.c.fromBufferAttribute(t, s),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return (this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this);
      }
      getArea() {
        return (
          rn.subVectors(this.c, this.b),
          Mn.subVectors(this.a, this.b),
          rn.cross(Mn).length() * 0.5
        );
      }
      getMidpoint(t) {
        return t
          .addVectors(this.a, this.b)
          .add(this.c)
          .multiplyScalar(1 / 3);
      }
      getNormal(t) {
        return i.getNormal(this.a, this.b, this.c, t);
      }
      getPlane(t) {
        return t.setFromCoplanarPoints(this.a, this.b, this.c);
      }
      getBarycoord(t, e) {
        return i.getBarycoord(t, this.a, this.b, this.c, e);
      }
      getInterpolation(t, e, n, s, r) {
        return i.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
      }
      containsPoint(t) {
        return i.containsPoint(t, this.a, this.b, this.c);
      }
      isFrontFacing(t) {
        return i.isFrontFacing(this.a, this.b, this.c, t);
      }
      intersectsBox(t) {
        return t.intersectsTriangle(this);
      }
      closestPointToPoint(t, e) {
        let n = this.a,
          s = this.b,
          r = this.c,
          a,
          o;
        (Ii.subVectors(s, n), Pi.subVectors(r, n), Aa.subVectors(t, n));
        let c = Ii.dot(Aa),
          l = Pi.dot(Aa);
        if (c <= 0 && l <= 0) return e.copy(n);
        Ca.subVectors(t, s);
        let h = Ii.dot(Ca),
          d = Pi.dot(Ca);
        if (h >= 0 && d <= h) return e.copy(s);
        let u = c * d - h * l;
        if (u <= 0 && c >= 0 && h <= 0)
          return ((a = c / (c - h)), e.copy(n).addScaledVector(Ii, a));
        Ra.subVectors(t, r);
        let f = Ii.dot(Ra),
          g = Pi.dot(Ra);
        if (g >= 0 && f <= g) return e.copy(r);
        let _ = f * l - c * g;
        if (_ <= 0 && l >= 0 && g <= 0)
          return ((o = l / (l - g)), e.copy(n).addScaledVector(Pi, o));
        let m = h * g - f * d;
        if (m <= 0 && d - h >= 0 && f - g >= 0)
          return (
            Ol.subVectors(r, s),
            (o = (d - h) / (d - h + (f - g))),
            e.copy(s).addScaledVector(Ol, o)
          );
        let p = 1 / (m + _ + u);
        return (
          (a = _ * p),
          (o = u * p),
          e.copy(n).addScaledVector(Ii, a).addScaledVector(Pi, o)
        );
      }
      equals(t) {
        return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
      }
    },
    Oh = {
      aliceblue: 15792383,
      antiquewhite: 16444375,
      aqua: 65535,
      aquamarine: 8388564,
      azure: 15794175,
      beige: 16119260,
      bisque: 16770244,
      black: 0,
      blanchedalmond: 16772045,
      blue: 255,
      blueviolet: 9055202,
      brown: 10824234,
      burlywood: 14596231,
      cadetblue: 6266528,
      chartreuse: 8388352,
      chocolate: 13789470,
      coral: 16744272,
      cornflowerblue: 6591981,
      cornsilk: 16775388,
      crimson: 14423100,
      cyan: 65535,
      darkblue: 139,
      darkcyan: 35723,
      darkgoldenrod: 12092939,
      darkgray: 11119017,
      darkgreen: 25600,
      darkgrey: 11119017,
      darkkhaki: 12433259,
      darkmagenta: 9109643,
      darkolivegreen: 5597999,
      darkorange: 16747520,
      darkorchid: 10040012,
      darkred: 9109504,
      darksalmon: 15308410,
      darkseagreen: 9419919,
      darkslateblue: 4734347,
      darkslategray: 3100495,
      darkslategrey: 3100495,
      darkturquoise: 52945,
      darkviolet: 9699539,
      deeppink: 16716947,
      deepskyblue: 49151,
      dimgray: 6908265,
      dimgrey: 6908265,
      dodgerblue: 2003199,
      firebrick: 11674146,
      floralwhite: 16775920,
      forestgreen: 2263842,
      fuchsia: 16711935,
      gainsboro: 14474460,
      ghostwhite: 16316671,
      gold: 16766720,
      goldenrod: 14329120,
      gray: 8421504,
      green: 32768,
      greenyellow: 11403055,
      grey: 8421504,
      honeydew: 15794160,
      hotpink: 16738740,
      indianred: 13458524,
      indigo: 4915330,
      ivory: 16777200,
      khaki: 15787660,
      lavender: 15132410,
      lavenderblush: 16773365,
      lawngreen: 8190976,
      lemonchiffon: 16775885,
      lightblue: 11393254,
      lightcoral: 15761536,
      lightcyan: 14745599,
      lightgoldenrodyellow: 16448210,
      lightgray: 13882323,
      lightgreen: 9498256,
      lightgrey: 13882323,
      lightpink: 16758465,
      lightsalmon: 16752762,
      lightseagreen: 2142890,
      lightskyblue: 8900346,
      lightslategray: 7833753,
      lightslategrey: 7833753,
      lightsteelblue: 11584734,
      lightyellow: 16777184,
      lime: 65280,
      limegreen: 3329330,
      linen: 16445670,
      magenta: 16711935,
      maroon: 8388608,
      mediumaquamarine: 6737322,
      mediumblue: 205,
      mediumorchid: 12211667,
      mediumpurple: 9662683,
      mediumseagreen: 3978097,
      mediumslateblue: 8087790,
      mediumspringgreen: 64154,
      mediumturquoise: 4772300,
      mediumvioletred: 13047173,
      midnightblue: 1644912,
      mintcream: 16121850,
      mistyrose: 16770273,
      moccasin: 16770229,
      navajowhite: 16768685,
      navy: 128,
      oldlace: 16643558,
      olive: 8421376,
      olivedrab: 7048739,
      orange: 16753920,
      orangered: 16729344,
      orchid: 14315734,
      palegoldenrod: 15657130,
      palegreen: 10025880,
      paleturquoise: 11529966,
      palevioletred: 14381203,
      papayawhip: 16773077,
      peachpuff: 16767673,
      peru: 13468991,
      pink: 16761035,
      plum: 14524637,
      powderblue: 11591910,
      purple: 8388736,
      rebeccapurple: 6697881,
      red: 16711680,
      rosybrown: 12357519,
      royalblue: 4286945,
      saddlebrown: 9127187,
      salmon: 16416882,
      sandybrown: 16032864,
      seagreen: 3050327,
      seashell: 16774638,
      sienna: 10506797,
      silver: 12632256,
      skyblue: 8900331,
      slateblue: 6970061,
      slategray: 7372944,
      slategrey: 7372944,
      snow: 16775930,
      springgreen: 65407,
      steelblue: 4620980,
      tan: 13808780,
      teal: 32896,
      thistle: 14204888,
      tomato: 16737095,
      turquoise: 4251856,
      violet: 15631086,
      wheat: 16113331,
      white: 16777215,
      whitesmoke: 16119285,
      yellow: 16776960,
      yellowgreen: 10145074,
    },
    zn = { h: 0, s: 0, l: 0 },
    sr = { h: 0, s: 0, l: 0 };
  function Da(i, t, e) {
    return (
      e < 0 && (e += 1),
      e > 1 && (e -= 1),
      e < 1 / 6
        ? i + (t - i) * 6 * e
        : e < 1 / 2
          ? t
          : e < 2 / 3
            ? i + (t - i) * 6 * (2 / 3 - e)
            : i
    );
  }
  var Tt = class {
      constructor(t, e, n) {
        return (
          (this.isColor = !0),
          (this.r = 1),
          (this.g = 1),
          (this.b = 1),
          this.set(t, e, n)
        );
      }
      set(t, e, n) {
        if (e === void 0 && n === void 0) {
          let s = t;
          s && s.isColor
            ? this.copy(s)
            : typeof s == "number"
              ? this.setHex(s)
              : typeof s == "string" && this.setStyle(s);
        } else this.setRGB(t, e, n);
        return this;
      }
      setScalar(t) {
        return ((this.r = t), (this.g = t), (this.b = t), this);
      }
      setHex(t, e = fe) {
        return (
          (t = Math.floor(t)),
          (this.r = ((t >> 16) & 255) / 255),
          (this.g = ((t >> 8) & 255) / 255),
          (this.b = (t & 255) / 255),
          Gt.toWorkingColorSpace(this, e),
          this
        );
      }
      setRGB(t, e, n, s = Gt.workingColorSpace) {
        return (
          (this.r = t),
          (this.g = e),
          (this.b = n),
          Gt.toWorkingColorSpace(this, s),
          this
        );
      }
      setHSL(t, e, n, s = Gt.workingColorSpace) {
        if (((t = Ic(t, 1)), (e = xe(e, 0, 1)), (n = xe(n, 0, 1)), e === 0))
          this.r = this.g = this.b = n;
        else {
          let r = n <= 0.5 ? n * (1 + e) : n + e - n * e,
            a = 2 * n - r;
          ((this.r = Da(a, r, t + 1 / 3)),
            (this.g = Da(a, r, t)),
            (this.b = Da(a, r, t - 1 / 3)));
        }
        return (Gt.toWorkingColorSpace(this, s), this);
      }
      setStyle(t, e = fe) {
        function n(r) {
          r !== void 0 &&
            parseFloat(r) < 1 &&
            console.warn(
              "THREE.Color: Alpha component of " + t + " will be ignored.",
            );
        }
        let s;
        if ((s = /^(\w+)\(([^\)]*)\)/.exec(t))) {
          let r,
            a = s[1],
            o = s[2];
          switch (a) {
            case "rgb":
            case "rgba":
              if (
                (r =
                  /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                    o,
                  ))
              )
                return (
                  n(r[4]),
                  this.setRGB(
                    Math.min(255, parseInt(r[1], 10)) / 255,
                    Math.min(255, parseInt(r[2], 10)) / 255,
                    Math.min(255, parseInt(r[3], 10)) / 255,
                    e,
                  )
                );
              if (
                (r =
                  /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                    o,
                  ))
              )
                return (
                  n(r[4]),
                  this.setRGB(
                    Math.min(100, parseInt(r[1], 10)) / 100,
                    Math.min(100, parseInt(r[2], 10)) / 100,
                    Math.min(100, parseInt(r[3], 10)) / 100,
                    e,
                  )
                );
              break;
            case "hsl":
            case "hsla":
              if (
                (r =
                  /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                    o,
                  ))
              )
                return (
                  n(r[4]),
                  this.setHSL(
                    parseFloat(r[1]) / 360,
                    parseFloat(r[2]) / 100,
                    parseFloat(r[3]) / 100,
                    e,
                  )
                );
              break;
            default:
              console.warn("THREE.Color: Unknown color model " + t);
          }
        } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(t))) {
          let r = s[1],
            a = r.length;
          if (a === 3)
            return this.setRGB(
              parseInt(r.charAt(0), 16) / 15,
              parseInt(r.charAt(1), 16) / 15,
              parseInt(r.charAt(2), 16) / 15,
              e,
            );
          if (a === 6) return this.setHex(parseInt(r, 16), e);
          console.warn("THREE.Color: Invalid hex color " + t);
        } else if (t && t.length > 0) return this.setColorName(t, e);
        return this;
      }
      setColorName(t, e = fe) {
        let n = Oh[t.toLowerCase()];
        return (
          n !== void 0
            ? this.setHex(n, e)
            : console.warn("THREE.Color: Unknown color " + t),
          this
        );
      }
      clone() {
        return new this.constructor(this.r, this.g, this.b);
      }
      copy(t) {
        return ((this.r = t.r), (this.g = t.g), (this.b = t.b), this);
      }
      copySRGBToLinear(t) {
        return (
          (this.r = Tn(t.r)),
          (this.g = Tn(t.g)),
          (this.b = Tn(t.b)),
          this
        );
      }
      copyLinearToSRGB(t) {
        return (
          (this.r = Vi(t.r)),
          (this.g = Vi(t.g)),
          (this.b = Vi(t.b)),
          this
        );
      }
      convertSRGBToLinear() {
        return (this.copySRGBToLinear(this), this);
      }
      convertLinearToSRGB() {
        return (this.copyLinearToSRGB(this), this);
      }
      getHex(t = fe) {
        return (
          Gt.fromWorkingColorSpace(Se.copy(this), t),
          Math.round(xe(Se.r * 255, 0, 255)) * 65536 +
            Math.round(xe(Se.g * 255, 0, 255)) * 256 +
            Math.round(xe(Se.b * 255, 0, 255))
        );
      }
      getHexString(t = fe) {
        return ("000000" + this.getHex(t).toString(16)).slice(-6);
      }
      getHSL(t, e = Gt.workingColorSpace) {
        Gt.fromWorkingColorSpace(Se.copy(this), e);
        let n = Se.r,
          s = Se.g,
          r = Se.b,
          a = Math.max(n, s, r),
          o = Math.min(n, s, r),
          c,
          l,
          h = (o + a) / 2;
        if (o === a) ((c = 0), (l = 0));
        else {
          let d = a - o;
          switch (((l = h <= 0.5 ? d / (a + o) : d / (2 - a - o)), a)) {
            case n:
              c = (s - r) / d + (s < r ? 6 : 0);
              break;
            case s:
              c = (r - n) / d + 2;
              break;
            case r:
              c = (n - s) / d + 4;
              break;
          }
          c /= 6;
        }
        return ((t.h = c), (t.s = l), (t.l = h), t);
      }
      getRGB(t, e = Gt.workingColorSpace) {
        return (
          Gt.fromWorkingColorSpace(Se.copy(this), e),
          (t.r = Se.r),
          (t.g = Se.g),
          (t.b = Se.b),
          t
        );
      }
      getStyle(t = fe) {
        Gt.fromWorkingColorSpace(Se.copy(this), t);
        let e = Se.r,
          n = Se.g,
          s = Se.b;
        return t !== fe
          ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`
          : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
      }
      offsetHSL(t, e, n) {
        return (this.getHSL(zn), this.setHSL(zn.h + t, zn.s + e, zn.l + n));
      }
      add(t) {
        return ((this.r += t.r), (this.g += t.g), (this.b += t.b), this);
      }
      addColors(t, e) {
        return (
          (this.r = t.r + e.r),
          (this.g = t.g + e.g),
          (this.b = t.b + e.b),
          this
        );
      }
      addScalar(t) {
        return ((this.r += t), (this.g += t), (this.b += t), this);
      }
      sub(t) {
        return (
          (this.r = Math.max(0, this.r - t.r)),
          (this.g = Math.max(0, this.g - t.g)),
          (this.b = Math.max(0, this.b - t.b)),
          this
        );
      }
      multiply(t) {
        return ((this.r *= t.r), (this.g *= t.g), (this.b *= t.b), this);
      }
      multiplyScalar(t) {
        return ((this.r *= t), (this.g *= t), (this.b *= t), this);
      }
      lerp(t, e) {
        return (
          (this.r += (t.r - this.r) * e),
          (this.g += (t.g - this.g) * e),
          (this.b += (t.b - this.b) * e),
          this
        );
      }
      lerpColors(t, e, n) {
        return (
          (this.r = t.r + (e.r - t.r) * n),
          (this.g = t.g + (e.g - t.g) * n),
          (this.b = t.b + (e.b - t.b) * n),
          this
        );
      }
      lerpHSL(t, e) {
        (this.getHSL(zn), t.getHSL(sr));
        let n = _s(zn.h, sr.h, e),
          s = _s(zn.s, sr.s, e),
          r = _s(zn.l, sr.l, e);
        return (this.setHSL(n, s, r), this);
      }
      setFromVector3(t) {
        return ((this.r = t.x), (this.g = t.y), (this.b = t.z), this);
      }
      applyMatrix3(t) {
        let e = this.r,
          n = this.g,
          s = this.b,
          r = t.elements;
        return (
          (this.r = r[0] * e + r[3] * n + r[6] * s),
          (this.g = r[1] * e + r[4] * n + r[7] * s),
          (this.b = r[2] * e + r[5] * n + r[8] * s),
          this
        );
      }
      equals(t) {
        return t.r === this.r && t.g === this.g && t.b === this.b;
      }
      fromArray(t, e = 0) {
        return (
          (this.r = t[e]),
          (this.g = t[e + 1]),
          (this.b = t[e + 2]),
          this
        );
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.r), (t[e + 1] = this.g), (t[e + 2] = this.b), t);
      }
      fromBufferAttribute(t, e) {
        return (
          (this.r = t.getX(e)),
          (this.g = t.getY(e)),
          (this.b = t.getZ(e)),
          this
        );
      }
      toJSON() {
        return this.getHex();
      }
      *[Symbol.iterator]() {
        (yield this.r, yield this.g, yield this.b);
      }
    },
    Se = new Tt();
  Tt.NAMES = Oh;
  var Od = 0,
    In = class extends Xn {
      static get type() {
        return "Material";
      }
      get type() {
        return this.constructor.type;
      }
      set type(t) {}
      constructor() {
        (super(),
          (this.isMaterial = !0),
          Object.defineProperty(this, "id", { value: Od++ }),
          (this.uuid = ts()),
          (this.name = ""),
          (this.blending = ki),
          (this.side = Wn),
          (this.vertexColors = !1),
          (this.opacity = 1),
          (this.transparent = !1),
          (this.alphaHash = !1),
          (this.blendSrc = Ya),
          (this.blendDst = Za),
          (this.blendEquation = ci),
          (this.blendSrcAlpha = null),
          (this.blendDstAlpha = null),
          (this.blendEquationAlpha = null),
          (this.blendColor = new Tt(0, 0, 0)),
          (this.blendAlpha = 0),
          (this.depthFunc = Xi),
          (this.depthTest = !0),
          (this.depthWrite = !0),
          (this.stencilWriteMask = 255),
          (this.stencilFunc = vl),
          (this.stencilRef = 0),
          (this.stencilFuncMask = 255),
          (this.stencilFail = bi),
          (this.stencilZFail = bi),
          (this.stencilZPass = bi),
          (this.stencilWrite = !1),
          (this.clippingPlanes = null),
          (this.clipIntersection = !1),
          (this.clipShadows = !1),
          (this.shadowSide = null),
          (this.colorWrite = !0),
          (this.precision = null),
          (this.polygonOffset = !1),
          (this.polygonOffsetFactor = 0),
          (this.polygonOffsetUnits = 0),
          (this.dithering = !1),
          (this.alphaToCoverage = !1),
          (this.premultipliedAlpha = !1),
          (this.forceSinglePass = !1),
          (this.visible = !0),
          (this.toneMapped = !0),
          (this.userData = {}),
          (this.version = 0),
          (this._alphaTest = 0));
      }
      get alphaTest() {
        return this._alphaTest;
      }
      set alphaTest(t) {
        (this._alphaTest > 0 != t > 0 && this.version++, (this._alphaTest = t));
      }
      onBeforeRender() {}
      onBeforeCompile() {}
      customProgramCacheKey() {
        return this.onBeforeCompile.toString();
      }
      setValues(t) {
        if (t !== void 0)
          for (let e in t) {
            let n = t[e];
            if (n === void 0) {
              console.warn(
                `THREE.Material: parameter '${e}' has value of undefined.`,
              );
              continue;
            }
            let s = this[e];
            if (s === void 0) {
              console.warn(
                `THREE.Material: '${e}' is not a property of THREE.${this.type}.`,
              );
              continue;
            }
            s && s.isColor
              ? s.set(n)
              : s && s.isVector3 && n && n.isVector3
                ? s.copy(n)
                : (this[e] = n);
          }
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        e && (t = { textures: {}, images: {} });
        let n = {
          metadata: {
            version: 4.6,
            type: "Material",
            generator: "Material.toJSON",
          },
        };
        ((n.uuid = this.uuid),
          (n.type = this.type),
          this.name !== "" && (n.name = this.name),
          this.color && this.color.isColor && (n.color = this.color.getHex()),
          this.roughness !== void 0 && (n.roughness = this.roughness),
          this.metalness !== void 0 && (n.metalness = this.metalness),
          this.sheen !== void 0 && (n.sheen = this.sheen),
          this.sheenColor &&
            this.sheenColor.isColor &&
            (n.sheenColor = this.sheenColor.getHex()),
          this.sheenRoughness !== void 0 &&
            (n.sheenRoughness = this.sheenRoughness),
          this.emissive &&
            this.emissive.isColor &&
            (n.emissive = this.emissive.getHex()),
          this.emissiveIntensity !== void 0 &&
            this.emissiveIntensity !== 1 &&
            (n.emissiveIntensity = this.emissiveIntensity),
          this.specular &&
            this.specular.isColor &&
            (n.specular = this.specular.getHex()),
          this.specularIntensity !== void 0 &&
            (n.specularIntensity = this.specularIntensity),
          this.specularColor &&
            this.specularColor.isColor &&
            (n.specularColor = this.specularColor.getHex()),
          this.shininess !== void 0 && (n.shininess = this.shininess),
          this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
          this.clearcoatRoughness !== void 0 &&
            (n.clearcoatRoughness = this.clearcoatRoughness),
          this.clearcoatMap &&
            this.clearcoatMap.isTexture &&
            (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid),
          this.clearcoatRoughnessMap &&
            this.clearcoatRoughnessMap.isTexture &&
            (n.clearcoatRoughnessMap =
              this.clearcoatRoughnessMap.toJSON(t).uuid),
          this.clearcoatNormalMap &&
            this.clearcoatNormalMap.isTexture &&
            ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid),
            (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
          this.dispersion !== void 0 && (n.dispersion = this.dispersion),
          this.iridescence !== void 0 && (n.iridescence = this.iridescence),
          this.iridescenceIOR !== void 0 &&
            (n.iridescenceIOR = this.iridescenceIOR),
          this.iridescenceThicknessRange !== void 0 &&
            (n.iridescenceThicknessRange = this.iridescenceThicknessRange),
          this.iridescenceMap &&
            this.iridescenceMap.isTexture &&
            (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
          this.iridescenceThicknessMap &&
            this.iridescenceThicknessMap.isTexture &&
            (n.iridescenceThicknessMap =
              this.iridescenceThicknessMap.toJSON(t).uuid),
          this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
          this.anisotropyRotation !== void 0 &&
            (n.anisotropyRotation = this.anisotropyRotation),
          this.anisotropyMap &&
            this.anisotropyMap.isTexture &&
            (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid),
          this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid),
          this.matcap &&
            this.matcap.isTexture &&
            (n.matcap = this.matcap.toJSON(t).uuid),
          this.alphaMap &&
            this.alphaMap.isTexture &&
            (n.alphaMap = this.alphaMap.toJSON(t).uuid),
          this.lightMap &&
            this.lightMap.isTexture &&
            ((n.lightMap = this.lightMap.toJSON(t).uuid),
            (n.lightMapIntensity = this.lightMapIntensity)),
          this.aoMap &&
            this.aoMap.isTexture &&
            ((n.aoMap = this.aoMap.toJSON(t).uuid),
            (n.aoMapIntensity = this.aoMapIntensity)),
          this.bumpMap &&
            this.bumpMap.isTexture &&
            ((n.bumpMap = this.bumpMap.toJSON(t).uuid),
            (n.bumpScale = this.bumpScale)),
          this.normalMap &&
            this.normalMap.isTexture &&
            ((n.normalMap = this.normalMap.toJSON(t).uuid),
            (n.normalMapType = this.normalMapType),
            (n.normalScale = this.normalScale.toArray())),
          this.displacementMap &&
            this.displacementMap.isTexture &&
            ((n.displacementMap = this.displacementMap.toJSON(t).uuid),
            (n.displacementScale = this.displacementScale),
            (n.displacementBias = this.displacementBias)),
          this.roughnessMap &&
            this.roughnessMap.isTexture &&
            (n.roughnessMap = this.roughnessMap.toJSON(t).uuid),
          this.metalnessMap &&
            this.metalnessMap.isTexture &&
            (n.metalnessMap = this.metalnessMap.toJSON(t).uuid),
          this.emissiveMap &&
            this.emissiveMap.isTexture &&
            (n.emissiveMap = this.emissiveMap.toJSON(t).uuid),
          this.specularMap &&
            this.specularMap.isTexture &&
            (n.specularMap = this.specularMap.toJSON(t).uuid),
          this.specularIntensityMap &&
            this.specularIntensityMap.isTexture &&
            (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
          this.specularColorMap &&
            this.specularColorMap.isTexture &&
            (n.specularColorMap = this.specularColorMap.toJSON(t).uuid),
          this.envMap &&
            this.envMap.isTexture &&
            ((n.envMap = this.envMap.toJSON(t).uuid),
            this.combine !== void 0 && (n.combine = this.combine)),
          this.envMapRotation !== void 0 &&
            (n.envMapRotation = this.envMapRotation.toArray()),
          this.envMapIntensity !== void 0 &&
            (n.envMapIntensity = this.envMapIntensity),
          this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
          this.refractionRatio !== void 0 &&
            (n.refractionRatio = this.refractionRatio),
          this.gradientMap &&
            this.gradientMap.isTexture &&
            (n.gradientMap = this.gradientMap.toJSON(t).uuid),
          this.transmission !== void 0 && (n.transmission = this.transmission),
          this.transmissionMap &&
            this.transmissionMap.isTexture &&
            (n.transmissionMap = this.transmissionMap.toJSON(t).uuid),
          this.thickness !== void 0 && (n.thickness = this.thickness),
          this.thicknessMap &&
            this.thicknessMap.isTexture &&
            (n.thicknessMap = this.thicknessMap.toJSON(t).uuid),
          this.attenuationDistance !== void 0 &&
            this.attenuationDistance !== 1 / 0 &&
            (n.attenuationDistance = this.attenuationDistance),
          this.attenuationColor !== void 0 &&
            (n.attenuationColor = this.attenuationColor.getHex()),
          this.size !== void 0 && (n.size = this.size),
          this.shadowSide !== null && (n.shadowSide = this.shadowSide),
          this.sizeAttenuation !== void 0 &&
            (n.sizeAttenuation = this.sizeAttenuation),
          this.blending !== ki && (n.blending = this.blending),
          this.side !== Wn && (n.side = this.side),
          this.vertexColors === !0 && (n.vertexColors = !0),
          this.opacity < 1 && (n.opacity = this.opacity),
          this.transparent === !0 && (n.transparent = !0),
          this.blendSrc !== Ya && (n.blendSrc = this.blendSrc),
          this.blendDst !== Za && (n.blendDst = this.blendDst),
          this.blendEquation !== ci && (n.blendEquation = this.blendEquation),
          this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
          this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha),
          this.blendEquationAlpha !== null &&
            (n.blendEquationAlpha = this.blendEquationAlpha),
          this.blendColor &&
            this.blendColor.isColor &&
            (n.blendColor = this.blendColor.getHex()),
          this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
          this.depthFunc !== Xi && (n.depthFunc = this.depthFunc),
          this.depthTest === !1 && (n.depthTest = this.depthTest),
          this.depthWrite === !1 && (n.depthWrite = this.depthWrite),
          this.colorWrite === !1 && (n.colorWrite = this.colorWrite),
          this.stencilWriteMask !== 255 &&
            (n.stencilWriteMask = this.stencilWriteMask),
          this.stencilFunc !== vl && (n.stencilFunc = this.stencilFunc),
          this.stencilRef !== 0 && (n.stencilRef = this.stencilRef),
          this.stencilFuncMask !== 255 &&
            (n.stencilFuncMask = this.stencilFuncMask),
          this.stencilFail !== bi && (n.stencilFail = this.stencilFail),
          this.stencilZFail !== bi && (n.stencilZFail = this.stencilZFail),
          this.stencilZPass !== bi && (n.stencilZPass = this.stencilZPass),
          this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite),
          this.rotation !== void 0 &&
            this.rotation !== 0 &&
            (n.rotation = this.rotation),
          this.polygonOffset === !0 && (n.polygonOffset = !0),
          this.polygonOffsetFactor !== 0 &&
            (n.polygonOffsetFactor = this.polygonOffsetFactor),
          this.polygonOffsetUnits !== 0 &&
            (n.polygonOffsetUnits = this.polygonOffsetUnits),
          this.linewidth !== void 0 &&
            this.linewidth !== 1 &&
            (n.linewidth = this.linewidth),
          this.dashSize !== void 0 && (n.dashSize = this.dashSize),
          this.gapSize !== void 0 && (n.gapSize = this.gapSize),
          this.scale !== void 0 && (n.scale = this.scale),
          this.dithering === !0 && (n.dithering = !0),
          this.alphaTest > 0 && (n.alphaTest = this.alphaTest),
          this.alphaHash === !0 && (n.alphaHash = !0),
          this.alphaToCoverage === !0 && (n.alphaToCoverage = !0),
          this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0),
          this.forceSinglePass === !0 && (n.forceSinglePass = !0),
          this.wireframe === !0 && (n.wireframe = !0),
          this.wireframeLinewidth > 1 &&
            (n.wireframeLinewidth = this.wireframeLinewidth),
          this.wireframeLinecap !== "round" &&
            (n.wireframeLinecap = this.wireframeLinecap),
          this.wireframeLinejoin !== "round" &&
            (n.wireframeLinejoin = this.wireframeLinejoin),
          this.flatShading === !0 && (n.flatShading = !0),
          this.visible === !1 && (n.visible = !1),
          this.toneMapped === !1 && (n.toneMapped = !1),
          this.fog === !1 && (n.fog = !1),
          Object.keys(this.userData).length > 0 &&
            (n.userData = this.userData));
        function s(r) {
          let a = [];
          for (let o in r) {
            let c = r[o];
            (delete c.metadata, a.push(c));
          }
          return a;
        }
        if (e) {
          let r = s(t.textures),
            a = s(t.images);
          (r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a));
        }
        return n;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        ((this.name = t.name),
          (this.blending = t.blending),
          (this.side = t.side),
          (this.vertexColors = t.vertexColors),
          (this.opacity = t.opacity),
          (this.transparent = t.transparent),
          (this.blendSrc = t.blendSrc),
          (this.blendDst = t.blendDst),
          (this.blendEquation = t.blendEquation),
          (this.blendSrcAlpha = t.blendSrcAlpha),
          (this.blendDstAlpha = t.blendDstAlpha),
          (this.blendEquationAlpha = t.blendEquationAlpha),
          this.blendColor.copy(t.blendColor),
          (this.blendAlpha = t.blendAlpha),
          (this.depthFunc = t.depthFunc),
          (this.depthTest = t.depthTest),
          (this.depthWrite = t.depthWrite),
          (this.stencilWriteMask = t.stencilWriteMask),
          (this.stencilFunc = t.stencilFunc),
          (this.stencilRef = t.stencilRef),
          (this.stencilFuncMask = t.stencilFuncMask),
          (this.stencilFail = t.stencilFail),
          (this.stencilZFail = t.stencilZFail),
          (this.stencilZPass = t.stencilZPass),
          (this.stencilWrite = t.stencilWrite));
        let e = t.clippingPlanes,
          n = null;
        if (e !== null) {
          let s = e.length;
          n = new Array(s);
          for (let r = 0; r !== s; ++r) n[r] = e[r].clone();
        }
        return (
          (this.clippingPlanes = n),
          (this.clipIntersection = t.clipIntersection),
          (this.clipShadows = t.clipShadows),
          (this.shadowSide = t.shadowSide),
          (this.colorWrite = t.colorWrite),
          (this.precision = t.precision),
          (this.polygonOffset = t.polygonOffset),
          (this.polygonOffsetFactor = t.polygonOffsetFactor),
          (this.polygonOffsetUnits = t.polygonOffsetUnits),
          (this.dithering = t.dithering),
          (this.alphaTest = t.alphaTest),
          (this.alphaHash = t.alphaHash),
          (this.alphaToCoverage = t.alphaToCoverage),
          (this.premultipliedAlpha = t.premultipliedAlpha),
          (this.forceSinglePass = t.forceSinglePass),
          (this.visible = t.visible),
          (this.toneMapped = t.toneMapped),
          (this.userData = JSON.parse(JSON.stringify(t.userData))),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
      onBuild() {
        console.warn("Material: onBuild() has been removed.");
      }
    },
    Ye = class extends In {
      static get type() {
        return "MeshBasicMaterial";
      }
      constructor(t) {
        (super(),
          (this.isMeshBasicMaterial = !0),
          (this.color = new Tt(16777215)),
          (this.map = null),
          (this.lightMap = null),
          (this.lightMapIntensity = 1),
          (this.aoMap = null),
          (this.aoMapIntensity = 1),
          (this.specularMap = null),
          (this.alphaMap = null),
          (this.envMap = null),
          (this.envMapRotation = new ke()),
          (this.combine = yc),
          (this.reflectivity = 1),
          (this.refractionRatio = 0.98),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.wireframeLinecap = "round"),
          (this.wireframeLinejoin = "round"),
          (this.fog = !0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          this.color.copy(t.color),
          (this.map = t.map),
          (this.lightMap = t.lightMap),
          (this.lightMapIntensity = t.lightMapIntensity),
          (this.aoMap = t.aoMap),
          (this.aoMapIntensity = t.aoMapIntensity),
          (this.specularMap = t.specularMap),
          (this.alphaMap = t.alphaMap),
          (this.envMap = t.envMap),
          this.envMapRotation.copy(t.envMapRotation),
          (this.combine = t.combine),
          (this.reflectivity = t.reflectivity),
          (this.refractionRatio = t.refractionRatio),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          (this.wireframeLinecap = t.wireframeLinecap),
          (this.wireframeLinejoin = t.wireframeLinejoin),
          (this.fog = t.fog),
          this
        );
      }
    };
  var ue = new I(),
    rr = new pt(),
    ve = class {
      constructor(t, e, n = !1) {
        if (Array.isArray(t))
          throw new TypeError(
            "THREE.BufferAttribute: array should be a Typed Array.",
          );
        ((this.isBufferAttribute = !0),
          (this.name = ""),
          (this.array = t),
          (this.itemSize = e),
          (this.count = t !== void 0 ? t.length / e : 0),
          (this.normalized = n),
          (this.usage = yl),
          (this.updateRanges = []),
          (this.gpuType = fn),
          (this.version = 0));
      }
      onUploadCallback() {}
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
      setUsage(t) {
        return ((this.usage = t), this);
      }
      addUpdateRange(t, e) {
        this.updateRanges.push({ start: t, count: e });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(t) {
        return (
          (this.name = t.name),
          (this.array = new t.array.constructor(t.array)),
          (this.itemSize = t.itemSize),
          (this.count = t.count),
          (this.normalized = t.normalized),
          (this.usage = t.usage),
          (this.gpuType = t.gpuType),
          this
        );
      }
      copyAt(t, e, n) {
        ((t *= this.itemSize), (n *= e.itemSize));
        for (let s = 0, r = this.itemSize; s < r; s++)
          this.array[t + s] = e.array[n + s];
        return this;
      }
      copyArray(t) {
        return (this.array.set(t), this);
      }
      applyMatrix3(t) {
        if (this.itemSize === 2)
          for (let e = 0, n = this.count; e < n; e++)
            (rr.fromBufferAttribute(this, e),
              rr.applyMatrix3(t),
              this.setXY(e, rr.x, rr.y));
        else if (this.itemSize === 3)
          for (let e = 0, n = this.count; e < n; e++)
            (ue.fromBufferAttribute(this, e),
              ue.applyMatrix3(t),
              this.setXYZ(e, ue.x, ue.y, ue.z));
        return this;
      }
      applyMatrix4(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (ue.fromBufferAttribute(this, e),
            ue.applyMatrix4(t),
            this.setXYZ(e, ue.x, ue.y, ue.z));
        return this;
      }
      applyNormalMatrix(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (ue.fromBufferAttribute(this, e),
            ue.applyNormalMatrix(t),
            this.setXYZ(e, ue.x, ue.y, ue.z));
        return this;
      }
      transformDirection(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (ue.fromBufferAttribute(this, e),
            ue.transformDirection(t),
            this.setXYZ(e, ue.x, ue.y, ue.z));
        return this;
      }
      set(t, e = 0) {
        return (this.array.set(t, e), this);
      }
      getComponent(t, e) {
        let n = this.array[t * this.itemSize + e];
        return (this.normalized && (n = Oi(n, this.array)), n);
      }
      setComponent(t, e, n) {
        return (
          this.normalized && (n = Ae(n, this.array)),
          (this.array[t * this.itemSize + e] = n),
          this
        );
      }
      getX(t) {
        let e = this.array[t * this.itemSize];
        return (this.normalized && (e = Oi(e, this.array)), e);
      }
      setX(t, e) {
        return (
          this.normalized && (e = Ae(e, this.array)),
          (this.array[t * this.itemSize] = e),
          this
        );
      }
      getY(t) {
        let e = this.array[t * this.itemSize + 1];
        return (this.normalized && (e = Oi(e, this.array)), e);
      }
      setY(t, e) {
        return (
          this.normalized && (e = Ae(e, this.array)),
          (this.array[t * this.itemSize + 1] = e),
          this
        );
      }
      getZ(t) {
        let e = this.array[t * this.itemSize + 2];
        return (this.normalized && (e = Oi(e, this.array)), e);
      }
      setZ(t, e) {
        return (
          this.normalized && (e = Ae(e, this.array)),
          (this.array[t * this.itemSize + 2] = e),
          this
        );
      }
      getW(t) {
        let e = this.array[t * this.itemSize + 3];
        return (this.normalized && (e = Oi(e, this.array)), e);
      }
      setW(t, e) {
        return (
          this.normalized && (e = Ae(e, this.array)),
          (this.array[t * this.itemSize + 3] = e),
          this
        );
      }
      setXY(t, e, n) {
        return (
          (t *= this.itemSize),
          this.normalized && ((e = Ae(e, this.array)), (n = Ae(n, this.array))),
          (this.array[t + 0] = e),
          (this.array[t + 1] = n),
          this
        );
      }
      setXYZ(t, e, n, s) {
        return (
          (t *= this.itemSize),
          this.normalized &&
            ((e = Ae(e, this.array)),
            (n = Ae(n, this.array)),
            (s = Ae(s, this.array))),
          (this.array[t + 0] = e),
          (this.array[t + 1] = n),
          (this.array[t + 2] = s),
          this
        );
      }
      setXYZW(t, e, n, s, r) {
        return (
          (t *= this.itemSize),
          this.normalized &&
            ((e = Ae(e, this.array)),
            (n = Ae(n, this.array)),
            (s = Ae(s, this.array)),
            (r = Ae(r, this.array))),
          (this.array[t + 0] = e),
          (this.array[t + 1] = n),
          (this.array[t + 2] = s),
          (this.array[t + 3] = r),
          this
        );
      }
      onUpload(t) {
        return ((this.onUploadCallback = t), this);
      }
      clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
      }
      toJSON() {
        let t = {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: Array.from(this.array),
          normalized: this.normalized,
        };
        return (
          this.name !== "" && (t.name = this.name),
          this.usage !== yl && (t.usage = this.usage),
          t
        );
      }
    };
  var Lr = class extends ve {
    constructor(t, e, n) {
      super(new Uint16Array(t), e, n);
    }
  };
  var Dr = class extends ve {
    constructor(t, e, n) {
      super(new Uint32Array(t), e, n);
    }
  };
  var ce = class extends ve {
      constructor(t, e, n) {
        super(new Float32Array(t), e, n);
      }
    },
    Bd = 0,
    $e = new Yt(),
    Ua = new de(),
    Li = new I(),
    Be = new Rn(),
    hs = new Rn(),
    _e = new I(),
    we = class i extends Xn {
      constructor() {
        (super(),
          (this.isBufferGeometry = !0),
          Object.defineProperty(this, "id", { value: Bd++ }),
          (this.uuid = ts()),
          (this.name = ""),
          (this.type = "BufferGeometry"),
          (this.index = null),
          (this.indirect = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.morphTargetsRelative = !1),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null),
          (this.drawRange = { start: 0, count: 1 / 0 }),
          (this.userData = {}));
      }
      getIndex() {
        return this.index;
      }
      setIndex(t) {
        return (
          Array.isArray(t)
            ? (this.index = new (Fh(t) ? Dr : Lr)(t, 1))
            : (this.index = t),
          this
        );
      }
      setIndirect(t) {
        return ((this.indirect = t), this);
      }
      getIndirect() {
        return this.indirect;
      }
      getAttribute(t) {
        return this.attributes[t];
      }
      setAttribute(t, e) {
        return ((this.attributes[t] = e), this);
      }
      deleteAttribute(t) {
        return (delete this.attributes[t], this);
      }
      hasAttribute(t) {
        return this.attributes[t] !== void 0;
      }
      addGroup(t, e, n = 0) {
        this.groups.push({ start: t, count: e, materialIndex: n });
      }
      clearGroups() {
        this.groups = [];
      }
      setDrawRange(t, e) {
        ((this.drawRange.start = t), (this.drawRange.count = e));
      }
      applyMatrix4(t) {
        let e = this.attributes.position;
        e !== void 0 && (e.applyMatrix4(t), (e.needsUpdate = !0));
        let n = this.attributes.normal;
        if (n !== void 0) {
          let r = new Dt().getNormalMatrix(t);
          (n.applyNormalMatrix(r), (n.needsUpdate = !0));
        }
        let s = this.attributes.tangent;
        return (
          s !== void 0 && (s.transformDirection(t), (s.needsUpdate = !0)),
          this.boundingBox !== null && this.computeBoundingBox(),
          this.boundingSphere !== null && this.computeBoundingSphere(),
          this
        );
      }
      applyQuaternion(t) {
        return ($e.makeRotationFromQuaternion(t), this.applyMatrix4($e), this);
      }
      rotateX(t) {
        return ($e.makeRotationX(t), this.applyMatrix4($e), this);
      }
      rotateY(t) {
        return ($e.makeRotationY(t), this.applyMatrix4($e), this);
      }
      rotateZ(t) {
        return ($e.makeRotationZ(t), this.applyMatrix4($e), this);
      }
      translate(t, e, n) {
        return ($e.makeTranslation(t, e, n), this.applyMatrix4($e), this);
      }
      scale(t, e, n) {
        return ($e.makeScale(t, e, n), this.applyMatrix4($e), this);
      }
      lookAt(t) {
        return (
          Ua.lookAt(t),
          Ua.updateMatrix(),
          this.applyMatrix4(Ua.matrix),
          this
        );
      }
      center() {
        return (
          this.computeBoundingBox(),
          this.boundingBox.getCenter(Li).negate(),
          this.translate(Li.x, Li.y, Li.z),
          this
        );
      }
      setFromPoints(t) {
        let e = this.getAttribute("position");
        if (e === void 0) {
          let n = [];
          for (let s = 0, r = t.length; s < r; s++) {
            let a = t[s];
            n.push(a.x, a.y, a.z || 0);
          }
          this.setAttribute("position", new ce(n, 3));
        } else {
          for (let n = 0, s = e.count; n < s; n++) {
            let r = t[n];
            e.setXYZ(n, r.x, r.y, r.z || 0);
          }
          (t.length > e.count &&
            console.warn(
              "THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
            ),
            (e.needsUpdate = !0));
        }
        return this;
      }
      computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new Rn());
        let t = this.attributes.position,
          e = this.morphAttributes.position;
        if (t && t.isGLBufferAttribute) {
          (console.error(
            "THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
            this,
          ),
            this.boundingBox.set(
              new I(-1 / 0, -1 / 0, -1 / 0),
              new I(1 / 0, 1 / 0, 1 / 0),
            ));
          return;
        }
        if (t !== void 0) {
          if ((this.boundingBox.setFromBufferAttribute(t), e))
            for (let n = 0, s = e.length; n < s; n++) {
              let r = e[n];
              (Be.setFromBufferAttribute(r),
                this.morphTargetsRelative
                  ? (_e.addVectors(this.boundingBox.min, Be.min),
                    this.boundingBox.expandByPoint(_e),
                    _e.addVectors(this.boundingBox.max, Be.max),
                    this.boundingBox.expandByPoint(_e))
                  : (this.boundingBox.expandByPoint(Be.min),
                    this.boundingBox.expandByPoint(Be.max)));
            }
        } else this.boundingBox.makeEmpty();
        (isNaN(this.boundingBox.min.x) ||
          isNaN(this.boundingBox.min.y) ||
          isNaN(this.boundingBox.min.z)) &&
          console.error(
            'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
            this,
          );
      }
      computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new qn());
        let t = this.attributes.position,
          e = this.morphAttributes.position;
        if (t && t.isGLBufferAttribute) {
          (console.error(
            "THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
            this,
          ),
            this.boundingSphere.set(new I(), 1 / 0));
          return;
        }
        if (t) {
          let n = this.boundingSphere.center;
          if ((Be.setFromBufferAttribute(t), e))
            for (let r = 0, a = e.length; r < a; r++) {
              let o = e[r];
              (hs.setFromBufferAttribute(o),
                this.morphTargetsRelative
                  ? (_e.addVectors(Be.min, hs.min),
                    Be.expandByPoint(_e),
                    _e.addVectors(Be.max, hs.max),
                    Be.expandByPoint(_e))
                  : (Be.expandByPoint(hs.min), Be.expandByPoint(hs.max)));
            }
          Be.getCenter(n);
          let s = 0;
          for (let r = 0, a = t.count; r < a; r++)
            (_e.fromBufferAttribute(t, r),
              (s = Math.max(s, n.distanceToSquared(_e))));
          if (e)
            for (let r = 0, a = e.length; r < a; r++) {
              let o = e[r],
                c = this.morphTargetsRelative;
              for (let l = 0, h = o.count; l < h; l++)
                (_e.fromBufferAttribute(o, l),
                  c && (Li.fromBufferAttribute(t, l), _e.add(Li)),
                  (s = Math.max(s, n.distanceToSquared(_e))));
            }
          ((this.boundingSphere.radius = Math.sqrt(s)),
            isNaN(this.boundingSphere.radius) &&
              console.error(
                'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
                this,
              ));
        }
      }
      computeTangents() {
        let t = this.index,
          e = this.attributes;
        if (
          t === null ||
          e.position === void 0 ||
          e.normal === void 0 ||
          e.uv === void 0
        ) {
          console.error(
            "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
          );
          return;
        }
        let n = e.position,
          s = e.normal,
          r = e.uv;
        this.hasAttribute("tangent") === !1 &&
          this.setAttribute(
            "tangent",
            new ve(new Float32Array(4 * n.count), 4),
          );
        let a = this.getAttribute("tangent"),
          o = [],
          c = [];
        for (let R = 0; R < n.count; R++) ((o[R] = new I()), (c[R] = new I()));
        let l = new I(),
          h = new I(),
          d = new I(),
          u = new pt(),
          f = new pt(),
          g = new pt(),
          _ = new I(),
          m = new I();
        function p(R, S, y) {
          (l.fromBufferAttribute(n, R),
            h.fromBufferAttribute(n, S),
            d.fromBufferAttribute(n, y),
            u.fromBufferAttribute(r, R),
            f.fromBufferAttribute(r, S),
            g.fromBufferAttribute(r, y),
            h.sub(l),
            d.sub(l),
            f.sub(u),
            g.sub(u));
          let P = 1 / (f.x * g.y - g.x * f.y);
          isFinite(P) &&
            (_.copy(h)
              .multiplyScalar(g.y)
              .addScaledVector(d, -f.y)
              .multiplyScalar(P),
            m
              .copy(d)
              .multiplyScalar(f.x)
              .addScaledVector(h, -g.x)
              .multiplyScalar(P),
            o[R].add(_),
            o[S].add(_),
            o[y].add(_),
            c[R].add(m),
            c[S].add(m),
            c[y].add(m));
        }
        let E = this.groups;
        E.length === 0 && (E = [{ start: 0, count: t.count }]);
        for (let R = 0, S = E.length; R < S; ++R) {
          let y = E[R],
            P = y.start,
            k = y.count;
          for (let O = P, H = P + k; O < H; O += 3)
            p(t.getX(O + 0), t.getX(O + 1), t.getX(O + 2));
        }
        let b = new I(),
          x = new I(),
          C = new I(),
          w = new I();
        function A(R) {
          (C.fromBufferAttribute(s, R), w.copy(C));
          let S = o[R];
          (b.copy(S),
            b.sub(C.multiplyScalar(C.dot(S))).normalize(),
            x.crossVectors(w, S));
          let P = x.dot(c[R]) < 0 ? -1 : 1;
          a.setXYZW(R, b.x, b.y, b.z, P);
        }
        for (let R = 0, S = E.length; R < S; ++R) {
          let y = E[R],
            P = y.start,
            k = y.count;
          for (let O = P, H = P + k; O < H; O += 3)
            (A(t.getX(O + 0)), A(t.getX(O + 1)), A(t.getX(O + 2)));
        }
      }
      computeVertexNormals() {
        let t = this.index,
          e = this.getAttribute("position");
        if (e !== void 0) {
          let n = this.getAttribute("normal");
          if (n === void 0)
            ((n = new ve(new Float32Array(e.count * 3), 3)),
              this.setAttribute("normal", n));
          else for (let u = 0, f = n.count; u < f; u++) n.setXYZ(u, 0, 0, 0);
          let s = new I(),
            r = new I(),
            a = new I(),
            o = new I(),
            c = new I(),
            l = new I(),
            h = new I(),
            d = new I();
          if (t)
            for (let u = 0, f = t.count; u < f; u += 3) {
              let g = t.getX(u + 0),
                _ = t.getX(u + 1),
                m = t.getX(u + 2);
              (s.fromBufferAttribute(e, g),
                r.fromBufferAttribute(e, _),
                a.fromBufferAttribute(e, m),
                h.subVectors(a, r),
                d.subVectors(s, r),
                h.cross(d),
                o.fromBufferAttribute(n, g),
                c.fromBufferAttribute(n, _),
                l.fromBufferAttribute(n, m),
                o.add(h),
                c.add(h),
                l.add(h),
                n.setXYZ(g, o.x, o.y, o.z),
                n.setXYZ(_, c.x, c.y, c.z),
                n.setXYZ(m, l.x, l.y, l.z));
            }
          else
            for (let u = 0, f = e.count; u < f; u += 3)
              (s.fromBufferAttribute(e, u + 0),
                r.fromBufferAttribute(e, u + 1),
                a.fromBufferAttribute(e, u + 2),
                h.subVectors(a, r),
                d.subVectors(s, r),
                h.cross(d),
                n.setXYZ(u + 0, h.x, h.y, h.z),
                n.setXYZ(u + 1, h.x, h.y, h.z),
                n.setXYZ(u + 2, h.x, h.y, h.z));
          (this.normalizeNormals(), (n.needsUpdate = !0));
        }
      }
      normalizeNormals() {
        let t = this.attributes.normal;
        for (let e = 0, n = t.count; e < n; e++)
          (_e.fromBufferAttribute(t, e),
            _e.normalize(),
            t.setXYZ(e, _e.x, _e.y, _e.z));
      }
      toNonIndexed() {
        function t(o, c) {
          let l = o.array,
            h = o.itemSize,
            d = o.normalized,
            u = new l.constructor(c.length * h),
            f = 0,
            g = 0;
          for (let _ = 0, m = c.length; _ < m; _++) {
            o.isInterleavedBufferAttribute
              ? (f = c[_] * o.data.stride + o.offset)
              : (f = c[_] * h);
            for (let p = 0; p < h; p++) u[g++] = l[f++];
          }
          return new ve(u, h, d);
        }
        if (this.index === null)
          return (
            console.warn(
              "THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.",
            ),
            this
          );
        let e = new i(),
          n = this.index.array,
          s = this.attributes;
        for (let o in s) {
          let c = s[o],
            l = t(c, n);
          e.setAttribute(o, l);
        }
        let r = this.morphAttributes;
        for (let o in r) {
          let c = [],
            l = r[o];
          for (let h = 0, d = l.length; h < d; h++) {
            let u = l[h],
              f = t(u, n);
            c.push(f);
          }
          e.morphAttributes[o] = c;
        }
        e.morphTargetsRelative = this.morphTargetsRelative;
        let a = this.groups;
        for (let o = 0, c = a.length; o < c; o++) {
          let l = a[o];
          e.addGroup(l.start, l.count, l.materialIndex);
        }
        return e;
      }
      toJSON() {
        let t = {
          metadata: {
            version: 4.6,
            type: "BufferGeometry",
            generator: "BufferGeometry.toJSON",
          },
        };
        if (
          ((t.uuid = this.uuid),
          (t.type = this.type),
          this.name !== "" && (t.name = this.name),
          Object.keys(this.userData).length > 0 && (t.userData = this.userData),
          this.parameters !== void 0)
        ) {
          let c = this.parameters;
          for (let l in c) c[l] !== void 0 && (t[l] = c[l]);
          return t;
        }
        t.data = { attributes: {} };
        let e = this.index;
        e !== null &&
          (t.data.index = {
            type: e.array.constructor.name,
            array: Array.prototype.slice.call(e.array),
          });
        let n = this.attributes;
        for (let c in n) {
          let l = n[c];
          t.data.attributes[c] = l.toJSON(t.data);
        }
        let s = {},
          r = !1;
        for (let c in this.morphAttributes) {
          let l = this.morphAttributes[c],
            h = [];
          for (let d = 0, u = l.length; d < u; d++) {
            let f = l[d];
            h.push(f.toJSON(t.data));
          }
          h.length > 0 && ((s[c] = h), (r = !0));
        }
        r &&
          ((t.data.morphAttributes = s),
          (t.data.morphTargetsRelative = this.morphTargetsRelative));
        let a = this.groups;
        a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
        let o = this.boundingSphere;
        return (
          o !== null &&
            (t.data.boundingSphere = {
              center: o.center.toArray(),
              radius: o.radius,
            }),
          t
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        ((this.index = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null));
        let e = {};
        this.name = t.name;
        let n = t.index;
        n !== null && this.setIndex(n.clone(e));
        let s = t.attributes;
        for (let l in s) {
          let h = s[l];
          this.setAttribute(l, h.clone(e));
        }
        let r = t.morphAttributes;
        for (let l in r) {
          let h = [],
            d = r[l];
          for (let u = 0, f = d.length; u < f; u++) h.push(d[u].clone(e));
          this.morphAttributes[l] = h;
        }
        this.morphTargetsRelative = t.morphTargetsRelative;
        let a = t.groups;
        for (let l = 0, h = a.length; l < h; l++) {
          let d = a[l];
          this.addGroup(d.start, d.count, d.materialIndex);
        }
        let o = t.boundingBox;
        o !== null && (this.boundingBox = o.clone());
        let c = t.boundingSphere;
        return (
          c !== null && (this.boundingSphere = c.clone()),
          (this.drawRange.start = t.drawRange.start),
          (this.drawRange.count = t.drawRange.count),
          (this.userData = t.userData),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    Bl = new Yt(),
    ii = new Ss(),
    ar = new qn(),
    zl = new I(),
    or = new I(),
    cr = new I(),
    lr = new I(),
    Na = new I(),
    hr = new I(),
    kl = new I(),
    ur = new I(),
    ye = class extends de {
      constructor(t = new we(), e = new Ye()) {
        (super(),
          (this.isMesh = !0),
          (this.type = "Mesh"),
          (this.geometry = t),
          (this.material = e),
          this.updateMorphTargets());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          t.morphTargetInfluences !== void 0 &&
            (this.morphTargetInfluences = t.morphTargetInfluences.slice()),
          t.morphTargetDictionary !== void 0 &&
            (this.morphTargetDictionary = Object.assign(
              {},
              t.morphTargetDictionary,
            )),
          (this.material = Array.isArray(t.material)
            ? t.material.slice()
            : t.material),
          (this.geometry = t.geometry),
          this
        );
      }
      updateMorphTargets() {
        let e = this.geometry.morphAttributes,
          n = Object.keys(e);
        if (n.length > 0) {
          let s = e[n[0]];
          if (s !== void 0) {
            ((this.morphTargetInfluences = []),
              (this.morphTargetDictionary = {}));
            for (let r = 0, a = s.length; r < a; r++) {
              let o = s[r].name || String(r);
              (this.morphTargetInfluences.push(0),
                (this.morphTargetDictionary[o] = r));
            }
          }
        }
      }
      getVertexPosition(t, e) {
        let n = this.geometry,
          s = n.attributes.position,
          r = n.morphAttributes.position,
          a = n.morphTargetsRelative;
        e.fromBufferAttribute(s, t);
        let o = this.morphTargetInfluences;
        if (r && o) {
          hr.set(0, 0, 0);
          for (let c = 0, l = r.length; c < l; c++) {
            let h = o[c],
              d = r[c];
            h !== 0 &&
              (Na.fromBufferAttribute(d, t),
              a ? hr.addScaledVector(Na, h) : hr.addScaledVector(Na.sub(e), h));
          }
          e.add(hr);
        }
        return e;
      }
      raycast(t, e) {
        let n = this.geometry,
          s = this.material,
          r = this.matrixWorld;
        s !== void 0 &&
          (n.boundingSphere === null && n.computeBoundingSphere(),
          ar.copy(n.boundingSphere),
          ar.applyMatrix4(r),
          ii.copy(t.ray).recast(t.near),
          !(
            ar.containsPoint(ii.origin) === !1 &&
            (ii.intersectSphere(ar, zl) === null ||
              ii.origin.distanceToSquared(zl) > (t.far - t.near) ** 2)
          ) &&
            (Bl.copy(r).invert(),
            ii.copy(t.ray).applyMatrix4(Bl),
            !(
              n.boundingBox !== null && ii.intersectsBox(n.boundingBox) === !1
            ) && this._computeIntersections(t, e, ii)));
      }
      _computeIntersections(t, e, n) {
        let s,
          r = this.geometry,
          a = this.material,
          o = r.index,
          c = r.attributes.position,
          l = r.attributes.uv,
          h = r.attributes.uv1,
          d = r.attributes.normal,
          u = r.groups,
          f = r.drawRange;
        if (o !== null)
          if (Array.isArray(a))
            for (let g = 0, _ = u.length; g < _; g++) {
              let m = u[g],
                p = a[m.materialIndex],
                E = Math.max(m.start, f.start),
                b = Math.min(
                  o.count,
                  Math.min(m.start + m.count, f.start + f.count),
                );
              for (let x = E, C = b; x < C; x += 3) {
                let w = o.getX(x),
                  A = o.getX(x + 1),
                  R = o.getX(x + 2);
                ((s = dr(this, p, t, n, l, h, d, w, A, R)),
                  s &&
                    ((s.faceIndex = Math.floor(x / 3)),
                    (s.face.materialIndex = m.materialIndex),
                    e.push(s)));
              }
            }
          else {
            let g = Math.max(0, f.start),
              _ = Math.min(o.count, f.start + f.count);
            for (let m = g, p = _; m < p; m += 3) {
              let E = o.getX(m),
                b = o.getX(m + 1),
                x = o.getX(m + 2);
              ((s = dr(this, a, t, n, l, h, d, E, b, x)),
                s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
            }
          }
        else if (c !== void 0)
          if (Array.isArray(a))
            for (let g = 0, _ = u.length; g < _; g++) {
              let m = u[g],
                p = a[m.materialIndex],
                E = Math.max(m.start, f.start),
                b = Math.min(
                  c.count,
                  Math.min(m.start + m.count, f.start + f.count),
                );
              for (let x = E, C = b; x < C; x += 3) {
                let w = x,
                  A = x + 1,
                  R = x + 2;
                ((s = dr(this, p, t, n, l, h, d, w, A, R)),
                  s &&
                    ((s.faceIndex = Math.floor(x / 3)),
                    (s.face.materialIndex = m.materialIndex),
                    e.push(s)));
              }
            }
          else {
            let g = Math.max(0, f.start),
              _ = Math.min(c.count, f.start + f.count);
            for (let m = g, p = _; m < p; m += 3) {
              let E = m,
                b = m + 1,
                x = m + 2;
              ((s = dr(this, a, t, n, l, h, d, E, b, x)),
                s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
            }
          }
      }
    };
  function zd(i, t, e, n, s, r, a, o) {
    let c;
    if (
      (t.side === Pe
        ? (c = n.intersectTriangle(a, r, s, !0, o))
        : (c = n.intersectTriangle(s, r, a, t.side === Wn, o)),
      c === null)
    )
      return null;
    (ur.copy(o), ur.applyMatrix4(i.matrixWorld));
    let l = e.ray.origin.distanceTo(ur);
    return l < e.near || l > e.far
      ? null
      : { distance: l, point: ur.clone(), object: i };
  }
  function dr(i, t, e, n, s, r, a, o, c, l) {
    (i.getVertexPosition(o, or),
      i.getVertexPosition(c, cr),
      i.getVertexPosition(l, lr));
    let h = zd(i, t, e, n, or, cr, lr, kl);
    if (h) {
      let d = new I();
      (li.getBarycoord(kl, or, cr, lr, d),
        s && (h.uv = li.getInterpolatedAttribute(s, o, c, l, d, new pt())),
        r && (h.uv1 = li.getInterpolatedAttribute(r, o, c, l, d, new pt())),
        a &&
          ((h.normal = li.getInterpolatedAttribute(a, o, c, l, d, new I())),
          h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1)));
      let u = { a: o, b: c, c: l, normal: new I(), materialIndex: 0 };
      (li.getNormal(or, cr, lr, u.normal), (h.face = u), (h.barycoord = d));
    }
    return h;
  }
  var pe = class i extends we {
    constructor(t = 1, e = 1, n = 1, s = 1, r = 1, a = 1) {
      (super(),
        (this.type = "BoxGeometry"),
        (this.parameters = {
          width: t,
          height: e,
          depth: n,
          widthSegments: s,
          heightSegments: r,
          depthSegments: a,
        }));
      let o = this;
      ((s = Math.floor(s)), (r = Math.floor(r)), (a = Math.floor(a)));
      let c = [],
        l = [],
        h = [],
        d = [],
        u = 0,
        f = 0;
      (g("z", "y", "x", -1, -1, n, e, t, a, r, 0),
        g("z", "y", "x", 1, -1, n, e, -t, a, r, 1),
        g("x", "z", "y", 1, 1, t, n, e, s, a, 2),
        g("x", "z", "y", 1, -1, t, n, -e, s, a, 3),
        g("x", "y", "z", 1, -1, t, e, n, s, r, 4),
        g("x", "y", "z", -1, -1, t, e, -n, s, r, 5),
        this.setIndex(c),
        this.setAttribute("position", new ce(l, 3)),
        this.setAttribute("normal", new ce(h, 3)),
        this.setAttribute("uv", new ce(d, 2)));
      function g(_, m, p, E, b, x, C, w, A, R, S) {
        let y = x / A,
          P = C / R,
          k = x / 2,
          O = C / 2,
          H = w / 2,
          J = A + 1,
          W = R + 1,
          tt = 0,
          G = 0,
          st = new I();
        for (let ht = 0; ht < W; ht++) {
          let Mt = ht * P - O;
          for (let Ft = 0; Ft < J; Ft++) {
            let jt = Ft * y - k;
            ((st[_] = jt * E),
              (st[m] = Mt * b),
              (st[p] = H),
              l.push(st.x, st.y, st.z),
              (st[_] = 0),
              (st[m] = 0),
              (st[p] = w > 0 ? 1 : -1),
              h.push(st.x, st.y, st.z),
              d.push(Ft / A),
              d.push(1 - ht / R),
              (tt += 1));
          }
        }
        for (let ht = 0; ht < R; ht++)
          for (let Mt = 0; Mt < A; Mt++) {
            let Ft = u + Mt + J * ht,
              jt = u + Mt + J * (ht + 1),
              q = u + (Mt + 1) + J * (ht + 1),
              et = u + (Mt + 1) + J * ht;
            (c.push(Ft, jt, et), c.push(jt, q, et), (G += 6));
          }
        (o.addGroup(f, G, S), (f += G), (u += tt));
      }
    }
    copy(t) {
      return (
        super.copy(t),
        (this.parameters = Object.assign({}, t.parameters)),
        this
      );
    }
    static fromJSON(t) {
      return new i(
        t.width,
        t.height,
        t.depth,
        t.widthSegments,
        t.heightSegments,
        t.depthSegments,
      );
    }
  };
  function Ji(i) {
    let t = {};
    for (let e in i) {
      t[e] = {};
      for (let n in i[e]) {
        let s = i[e][n];
        s &&
        (s.isColor ||
          s.isMatrix3 ||
          s.isMatrix4 ||
          s.isVector2 ||
          s.isVector3 ||
          s.isVector4 ||
          s.isTexture ||
          s.isQuaternion)
          ? s.isRenderTargetTexture
            ? (console.warn(
                "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
              ),
              (t[e][n] = null))
            : (t[e][n] = s.clone())
          : Array.isArray(s)
            ? (t[e][n] = s.slice())
            : (t[e][n] = s);
      }
    }
    return t;
  }
  function Ce(i) {
    let t = {};
    for (let e = 0; e < i.length; e++) {
      let n = Ji(i[e]);
      for (let s in n) t[s] = n[s];
    }
    return t;
  }
  function kd(i) {
    let t = [];
    for (let e = 0; e < i.length; e++) t.push(i[e].clone());
    return t;
  }
  function Bh(i) {
    let t = i.getRenderTarget();
    return t === null
      ? i.outputColorSpace
      : t.isXRRenderTarget === !0
        ? t.texture.colorSpace
        : Gt.workingColorSpace;
  }
  var Hd = { clone: Ji, merge: Ce },
    Vd = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
    Gd = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
    Ze = class extends In {
      static get type() {
        return "ShaderMaterial";
      }
      constructor(t) {
        (super(),
          (this.isShaderMaterial = !0),
          (this.defines = {}),
          (this.uniforms = {}),
          (this.uniformsGroups = []),
          (this.vertexShader = Vd),
          (this.fragmentShader = Gd),
          (this.linewidth = 1),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.fog = !1),
          (this.lights = !1),
          (this.clipping = !1),
          (this.forceSinglePass = !0),
          (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
          (this.defaultAttributeValues = {
            color: [1, 1, 1],
            uv: [0, 0],
            uv1: [0, 0],
          }),
          (this.index0AttributeName = void 0),
          (this.uniformsNeedUpdate = !1),
          (this.glslVersion = null),
          t !== void 0 && this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.fragmentShader = t.fragmentShader),
          (this.vertexShader = t.vertexShader),
          (this.uniforms = Ji(t.uniforms)),
          (this.uniformsGroups = kd(t.uniformsGroups)),
          (this.defines = Object.assign({}, t.defines)),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          (this.fog = t.fog),
          (this.lights = t.lights),
          (this.clipping = t.clipping),
          (this.extensions = Object.assign({}, t.extensions)),
          (this.glslVersion = t.glslVersion),
          this
        );
      }
      toJSON(t) {
        let e = super.toJSON(t);
        ((e.glslVersion = this.glslVersion), (e.uniforms = {}));
        for (let s in this.uniforms) {
          let a = this.uniforms[s].value;
          a && a.isTexture
            ? (e.uniforms[s] = { type: "t", value: a.toJSON(t).uuid })
            : a && a.isColor
              ? (e.uniforms[s] = { type: "c", value: a.getHex() })
              : a && a.isVector2
                ? (e.uniforms[s] = { type: "v2", value: a.toArray() })
                : a && a.isVector3
                  ? (e.uniforms[s] = { type: "v3", value: a.toArray() })
                  : a && a.isVector4
                    ? (e.uniforms[s] = { type: "v4", value: a.toArray() })
                    : a && a.isMatrix3
                      ? (e.uniforms[s] = { type: "m3", value: a.toArray() })
                      : a && a.isMatrix4
                        ? (e.uniforms[s] = { type: "m4", value: a.toArray() })
                        : (e.uniforms[s] = { value: a });
        }
        (Object.keys(this.defines).length > 0 && (e.defines = this.defines),
          (e.vertexShader = this.vertexShader),
          (e.fragmentShader = this.fragmentShader),
          (e.lights = this.lights),
          (e.clipping = this.clipping));
        let n = {};
        for (let s in this.extensions) this.extensions[s] === !0 && (n[s] = !0);
        return (Object.keys(n).length > 0 && (e.extensions = n), e);
      }
    },
    Ur = class extends de {
      constructor() {
        (super(),
          (this.isCamera = !0),
          (this.type = "Camera"),
          (this.matrixWorldInverse = new Yt()),
          (this.projectionMatrix = new Yt()),
          (this.projectionMatrixInverse = new Yt()),
          (this.coordinateSystem = wn));
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          this.matrixWorldInverse.copy(t.matrixWorldInverse),
          this.projectionMatrix.copy(t.projectionMatrix),
          this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
          (this.coordinateSystem = t.coordinateSystem),
          this
        );
      }
      getWorldDirection(t) {
        return super.getWorldDirection(t).negate();
      }
      updateMatrixWorld(t) {
        (super.updateMatrixWorld(t),
          this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      updateWorldMatrix(t, e) {
        (super.updateWorldMatrix(t, e),
          this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    kn = new I(),
    Hl = new pt(),
    Vl = new pt(),
    Ee = class extends Ur {
      constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
        (super(),
          (this.isPerspectiveCamera = !0),
          (this.type = "PerspectiveCamera"),
          (this.fov = t),
          (this.zoom = 1),
          (this.near = n),
          (this.far = s),
          (this.focus = 10),
          (this.aspect = e),
          (this.view = null),
          (this.filmGauge = 35),
          (this.filmOffset = 0),
          this.updateProjectionMatrix());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.fov = t.fov),
          (this.zoom = t.zoom),
          (this.near = t.near),
          (this.far = t.far),
          (this.focus = t.focus),
          (this.aspect = t.aspect),
          (this.view = t.view === null ? null : Object.assign({}, t.view)),
          (this.filmGauge = t.filmGauge),
          (this.filmOffset = t.filmOffset),
          this
        );
      }
      setFocalLength(t) {
        let e = (0.5 * this.getFilmHeight()) / t;
        ((this.fov = bs * 2 * Math.atan(e)), this.updateProjectionMatrix());
      }
      getFocalLength() {
        let t = Math.tan(gs * 0.5 * this.fov);
        return (0.5 * this.getFilmHeight()) / t;
      }
      getEffectiveFOV() {
        return bs * 2 * Math.atan(Math.tan(gs * 0.5 * this.fov) / this.zoom);
      }
      getFilmWidth() {
        return this.filmGauge * Math.min(this.aspect, 1);
      }
      getFilmHeight() {
        return this.filmGauge / Math.max(this.aspect, 1);
      }
      getViewBounds(t, e, n) {
        (kn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          e.set(kn.x, kn.y).multiplyScalar(-t / kn.z),
          kn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          n.set(kn.x, kn.y).multiplyScalar(-t / kn.z));
      }
      getViewSize(t, e) {
        return (this.getViewBounds(t, Hl, Vl), e.subVectors(Vl, Hl));
      }
      setViewOffset(t, e, n, s, r, a) {
        ((this.aspect = t / e),
          this.view === null &&
            (this.view = {
              enabled: !0,
              fullWidth: 1,
              fullHeight: 1,
              offsetX: 0,
              offsetY: 0,
              width: 1,
              height: 1,
            }),
          (this.view.enabled = !0),
          (this.view.fullWidth = t),
          (this.view.fullHeight = e),
          (this.view.offsetX = n),
          (this.view.offsetY = s),
          (this.view.width = r),
          (this.view.height = a),
          this.updateProjectionMatrix());
      }
      clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1),
          this.updateProjectionMatrix());
      }
      updateProjectionMatrix() {
        let t = this.near,
          e = (t * Math.tan(gs * 0.5 * this.fov)) / this.zoom,
          n = 2 * e,
          s = this.aspect * n,
          r = -0.5 * s,
          a = this.view;
        if (this.view !== null && this.view.enabled) {
          let c = a.fullWidth,
            l = a.fullHeight;
          ((r += (a.offsetX * s) / c),
            (e -= (a.offsetY * n) / l),
            (s *= a.width / c),
            (n *= a.height / l));
        }
        let o = this.filmOffset;
        (o !== 0 && (r += (t * o) / this.getFilmWidth()),
          this.projectionMatrix.makePerspective(
            r,
            r + s,
            e,
            e - n,
            t,
            this.far,
            this.coordinateSystem,
          ),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          (e.object.fov = this.fov),
          (e.object.zoom = this.zoom),
          (e.object.near = this.near),
          (e.object.far = this.far),
          (e.object.focus = this.focus),
          (e.object.aspect = this.aspect),
          this.view !== null && (e.object.view = Object.assign({}, this.view)),
          (e.object.filmGauge = this.filmGauge),
          (e.object.filmOffset = this.filmOffset),
          e
        );
      }
    },
    Di = -90,
    Ui = 1,
    Bo = class extends de {
      constructor(t, e, n) {
        (super(),
          (this.type = "CubeCamera"),
          (this.renderTarget = n),
          (this.coordinateSystem = null),
          (this.activeMipmapLevel = 0));
        let s = new Ee(Di, Ui, t, e);
        ((s.layers = this.layers), this.add(s));
        let r = new Ee(Di, Ui, t, e);
        ((r.layers = this.layers), this.add(r));
        let a = new Ee(Di, Ui, t, e);
        ((a.layers = this.layers), this.add(a));
        let o = new Ee(Di, Ui, t, e);
        ((o.layers = this.layers), this.add(o));
        let c = new Ee(Di, Ui, t, e);
        ((c.layers = this.layers), this.add(c));
        let l = new Ee(Di, Ui, t, e);
        ((l.layers = this.layers), this.add(l));
      }
      updateCoordinateSystem() {
        let t = this.coordinateSystem,
          e = this.children.concat(),
          [n, s, r, a, o, c] = e;
        for (let l of e) this.remove(l);
        if (t === wn)
          (n.up.set(0, 1, 0),
            n.lookAt(1, 0, 0),
            s.up.set(0, 1, 0),
            s.lookAt(-1, 0, 0),
            r.up.set(0, 0, -1),
            r.lookAt(0, 1, 0),
            a.up.set(0, 0, 1),
            a.lookAt(0, -1, 0),
            o.up.set(0, 1, 0),
            o.lookAt(0, 0, 1),
            c.up.set(0, 1, 0),
            c.lookAt(0, 0, -1));
        else if (t === Cr)
          (n.up.set(0, -1, 0),
            n.lookAt(-1, 0, 0),
            s.up.set(0, -1, 0),
            s.lookAt(1, 0, 0),
            r.up.set(0, 0, 1),
            r.lookAt(0, 1, 0),
            a.up.set(0, 0, -1),
            a.lookAt(0, -1, 0),
            o.up.set(0, -1, 0),
            o.lookAt(0, 0, 1),
            c.up.set(0, -1, 0),
            c.lookAt(0, 0, -1));
        else
          throw new Error(
            "THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " +
              t,
          );
        for (let l of e) (this.add(l), l.updateMatrixWorld());
      }
      update(t, e) {
        this.parent === null && this.updateMatrixWorld();
        let { renderTarget: n, activeMipmapLevel: s } = this;
        this.coordinateSystem !== t.coordinateSystem &&
          ((this.coordinateSystem = t.coordinateSystem),
          this.updateCoordinateSystem());
        let [r, a, o, c, l, h] = this.children,
          d = t.getRenderTarget(),
          u = t.getActiveCubeFace(),
          f = t.getActiveMipmapLevel(),
          g = t.xr.enabled;
        t.xr.enabled = !1;
        let _ = n.texture.generateMipmaps;
        ((n.texture.generateMipmaps = !1),
          t.setRenderTarget(n, 0, s),
          t.render(e, r),
          t.setRenderTarget(n, 1, s),
          t.render(e, a),
          t.setRenderTarget(n, 2, s),
          t.render(e, o),
          t.setRenderTarget(n, 3, s),
          t.render(e, c),
          t.setRenderTarget(n, 4, s),
          t.render(e, l),
          (n.texture.generateMipmaps = _),
          t.setRenderTarget(n, 5, s),
          t.render(e, h),
          t.setRenderTarget(d, u, f),
          (t.xr.enabled = g),
          (n.texture.needsPMREMUpdate = !0));
      }
    },
    Nr = class extends Re {
      constructor(t, e, n, s, r, a, o, c, l, h) {
        ((t = t !== void 0 ? t : []),
          (e = e !== void 0 ? e : $i),
          super(t, e, n, s, r, a, o, c, l, h),
          (this.isCubeTexture = !0),
          (this.flipY = !1));
      }
      get images() {
        return this.image;
      }
      set images(t) {
        this.image = t;
      }
    },
    zo = class extends Cn {
      constructor(t = 1, e = {}) {
        (super(t, t, e), (this.isWebGLCubeRenderTarget = !0));
        let n = { width: t, height: t, depth: 1 },
          s = [n, n, n, n, n, n];
        ((this.texture = new Nr(
          s,
          e.mapping,
          e.wrapS,
          e.wrapT,
          e.magFilter,
          e.minFilter,
          e.format,
          e.type,
          e.anisotropy,
          e.colorSpace,
        )),
          (this.texture.isRenderTargetTexture = !0),
          (this.texture.generateMipmaps =
            e.generateMipmaps !== void 0 ? e.generateMipmaps : !1),
          (this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : qe));
      }
      fromEquirectangularTexture(t, e) {
        ((this.texture.type = e.type),
          (this.texture.colorSpace = e.colorSpace),
          (this.texture.generateMipmaps = e.generateMipmaps),
          (this.texture.minFilter = e.minFilter),
          (this.texture.magFilter = e.magFilter));
        let n = {
            uniforms: { tEquirect: { value: null } },
            vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
            fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
          },
          s = new pe(5, 5, 5),
          r = new Ze({
            name: "CubemapFromEquirect",
            uniforms: Ji(n.uniforms),
            vertexShader: n.vertexShader,
            fragmentShader: n.fragmentShader,
            side: Pe,
            blending: Vn,
          });
        r.uniforms.tEquirect.value = e;
        let a = new ye(s, r),
          o = e.minFilter;
        return (
          e.minFilter === di && (e.minFilter = qe),
          new Bo(1, 10, this).update(t, a),
          (e.minFilter = o),
          a.geometry.dispose(),
          a.material.dispose(),
          this
        );
      }
      clear(t, e, n, s) {
        let r = t.getRenderTarget();
        for (let a = 0; a < 6; a++)
          (t.setRenderTarget(this, a), t.clear(e, n, s));
        t.setRenderTarget(r);
      }
    },
    Fa = new I(),
    Wd = new I(),
    Xd = new Dt(),
    En = class {
      constructor(t = new I(1, 0, 0), e = 0) {
        ((this.isPlane = !0), (this.normal = t), (this.constant = e));
      }
      set(t, e) {
        return (this.normal.copy(t), (this.constant = e), this);
      }
      setComponents(t, e, n, s) {
        return (this.normal.set(t, e, n), (this.constant = s), this);
      }
      setFromNormalAndCoplanarPoint(t, e) {
        return (
          this.normal.copy(t),
          (this.constant = -e.dot(this.normal)),
          this
        );
      }
      setFromCoplanarPoints(t, e, n) {
        let s = Fa.subVectors(n, e).cross(Wd.subVectors(t, e)).normalize();
        return (this.setFromNormalAndCoplanarPoint(s, t), this);
      }
      copy(t) {
        return (this.normal.copy(t.normal), (this.constant = t.constant), this);
      }
      normalize() {
        let t = 1 / this.normal.length();
        return (this.normal.multiplyScalar(t), (this.constant *= t), this);
      }
      negate() {
        return ((this.constant *= -1), this.normal.negate(), this);
      }
      distanceToPoint(t) {
        return this.normal.dot(t) + this.constant;
      }
      distanceToSphere(t) {
        return this.distanceToPoint(t.center) - t.radius;
      }
      projectPoint(t, e) {
        return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
      }
      intersectLine(t, e) {
        let n = t.delta(Fa),
          s = this.normal.dot(n);
        if (s === 0)
          return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
        let r = -(t.start.dot(this.normal) + this.constant) / s;
        return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
      }
      intersectsLine(t) {
        let e = this.distanceToPoint(t.start),
          n = this.distanceToPoint(t.end);
        return (e < 0 && n > 0) || (n < 0 && e > 0);
      }
      intersectsBox(t) {
        return t.intersectsPlane(this);
      }
      intersectsSphere(t) {
        return t.intersectsPlane(this);
      }
      coplanarPoint(t) {
        return t.copy(this.normal).multiplyScalar(-this.constant);
      }
      applyMatrix4(t, e) {
        let n = e || Xd.getNormalMatrix(t),
          s = this.coplanarPoint(Fa).applyMatrix4(t),
          r = this.normal.applyMatrix3(n).normalize();
        return ((this.constant = -s.dot(r)), this);
      }
      translate(t) {
        return ((this.constant -= t.dot(this.normal)), this);
      }
      equals(t) {
        return t.normal.equals(this.normal) && t.constant === this.constant;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    si = new qn(),
    fr = new I(),
    ws = class {
      constructor(
        t = new En(),
        e = new En(),
        n = new En(),
        s = new En(),
        r = new En(),
        a = new En(),
      ) {
        this.planes = [t, e, n, s, r, a];
      }
      set(t, e, n, s, r, a) {
        let o = this.planes;
        return (
          o[0].copy(t),
          o[1].copy(e),
          o[2].copy(n),
          o[3].copy(s),
          o[4].copy(r),
          o[5].copy(a),
          this
        );
      }
      copy(t) {
        let e = this.planes;
        for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
        return this;
      }
      setFromProjectionMatrix(t, e = wn) {
        let n = this.planes,
          s = t.elements,
          r = s[0],
          a = s[1],
          o = s[2],
          c = s[3],
          l = s[4],
          h = s[5],
          d = s[6],
          u = s[7],
          f = s[8],
          g = s[9],
          _ = s[10],
          m = s[11],
          p = s[12],
          E = s[13],
          b = s[14],
          x = s[15];
        if (
          (n[0].setComponents(c - r, u - l, m - f, x - p).normalize(),
          n[1].setComponents(c + r, u + l, m + f, x + p).normalize(),
          n[2].setComponents(c + a, u + h, m + g, x + E).normalize(),
          n[3].setComponents(c - a, u - h, m - g, x - E).normalize(),
          n[4].setComponents(c - o, u - d, m - _, x - b).normalize(),
          e === wn)
        )
          n[5].setComponents(c + o, u + d, m + _, x + b).normalize();
        else if (e === Cr) n[5].setComponents(o, d, _, b).normalize();
        else
          throw new Error(
            "THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " +
              e,
          );
        return this;
      }
      intersectsObject(t) {
        if (t.boundingSphere !== void 0)
          (t.boundingSphere === null && t.computeBoundingSphere(),
            si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld));
        else {
          let e = t.geometry;
          (e.boundingSphere === null && e.computeBoundingSphere(),
            si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld));
        }
        return this.intersectsSphere(si);
      }
      intersectsSprite(t) {
        return (
          si.center.set(0, 0, 0),
          (si.radius = 0.7071067811865476),
          si.applyMatrix4(t.matrixWorld),
          this.intersectsSphere(si)
        );
      }
      intersectsSphere(t) {
        let e = this.planes,
          n = t.center,
          s = -t.radius;
        for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < s) return !1;
        return !0;
      }
      intersectsBox(t) {
        let e = this.planes;
        for (let n = 0; n < 6; n++) {
          let s = e[n];
          if (
            ((fr.x = s.normal.x > 0 ? t.max.x : t.min.x),
            (fr.y = s.normal.y > 0 ? t.max.y : t.min.y),
            (fr.z = s.normal.z > 0 ? t.max.z : t.min.z),
            s.distanceToPoint(fr) < 0)
          )
            return !1;
        }
        return !0;
      }
      containsPoint(t) {
        let e = this.planes;
        for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return !1;
        return !0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    };
  function zh() {
    let i = null,
      t = !1,
      e = null,
      n = null;
    function s(r, a) {
      (e(r, a), (n = i.requestAnimationFrame(s)));
    }
    return {
      start: function () {
        t !== !0 && e !== null && ((n = i.requestAnimationFrame(s)), (t = !0));
      },
      stop: function () {
        (i.cancelAnimationFrame(n), (t = !1));
      },
      setAnimationLoop: function (r) {
        e = r;
      },
      setContext: function (r) {
        i = r;
      },
    };
  }
  function $d(i) {
    let t = new WeakMap();
    function e(o, c) {
      let l = o.array,
        h = o.usage,
        d = l.byteLength,
        u = i.createBuffer();
      (i.bindBuffer(c, u), i.bufferData(c, l, h), o.onUploadCallback());
      let f;
      if (l instanceof Float32Array) f = i.FLOAT;
      else if (l instanceof Uint16Array)
        o.isFloat16BufferAttribute
          ? (f = i.HALF_FLOAT)
          : (f = i.UNSIGNED_SHORT);
      else if (l instanceof Int16Array) f = i.SHORT;
      else if (l instanceof Uint32Array) f = i.UNSIGNED_INT;
      else if (l instanceof Int32Array) f = i.INT;
      else if (l instanceof Int8Array) f = i.BYTE;
      else if (l instanceof Uint8Array) f = i.UNSIGNED_BYTE;
      else if (l instanceof Uint8ClampedArray) f = i.UNSIGNED_BYTE;
      else
        throw new Error(
          "THREE.WebGLAttributes: Unsupported buffer data format: " + l,
        );
      return {
        buffer: u,
        type: f,
        bytesPerElement: l.BYTES_PER_ELEMENT,
        version: o.version,
        size: d,
      };
    }
    function n(o, c, l) {
      let h = c.array,
        d = c.updateRanges;
      if ((i.bindBuffer(l, o), d.length === 0)) i.bufferSubData(l, 0, h);
      else {
        d.sort((f, g) => f.start - g.start);
        let u = 0;
        for (let f = 1; f < d.length; f++) {
          let g = d[u],
            _ = d[f];
          _.start <= g.start + g.count + 1
            ? (g.count = Math.max(g.count, _.start + _.count - g.start))
            : (++u, (d[u] = _));
        }
        d.length = u + 1;
        for (let f = 0, g = d.length; f < g; f++) {
          let _ = d[f];
          i.bufferSubData(
            l,
            _.start * h.BYTES_PER_ELEMENT,
            h,
            _.start,
            _.count,
          );
        }
        c.clearUpdateRanges();
      }
      c.onUploadCallback();
    }
    function s(o) {
      return (o.isInterleavedBufferAttribute && (o = o.data), t.get(o));
    }
    function r(o) {
      o.isInterleavedBufferAttribute && (o = o.data);
      let c = t.get(o);
      c && (i.deleteBuffer(c.buffer), t.delete(o));
    }
    function a(o, c) {
      if (
        (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute)
      ) {
        let h = t.get(o);
        (!h || h.version < o.version) &&
          t.set(o, {
            buffer: o.buffer,
            type: o.type,
            bytesPerElement: o.elementSize,
            version: o.version,
          });
        return;
      }
      let l = t.get(o);
      if (l === void 0) t.set(o, e(o, c));
      else if (l.version < o.version) {
        if (l.size !== o.array.byteLength)
          throw new Error(
            "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
          );
        (n(l.buffer, o, c), (l.version = o.version));
      }
    }
    return { get: s, remove: r, update: a };
  }
  var Je = class i extends we {
      constructor(t = 1, e = 1, n = 1, s = 1) {
        (super(),
          (this.type = "PlaneGeometry"),
          (this.parameters = {
            width: t,
            height: e,
            widthSegments: n,
            heightSegments: s,
          }));
        let r = t / 2,
          a = e / 2,
          o = Math.floor(n),
          c = Math.floor(s),
          l = o + 1,
          h = c + 1,
          d = t / o,
          u = e / c,
          f = [],
          g = [],
          _ = [],
          m = [];
        for (let p = 0; p < h; p++) {
          let E = p * u - a;
          for (let b = 0; b < l; b++) {
            let x = b * d - r;
            (g.push(x, -E, 0),
              _.push(0, 0, 1),
              m.push(b / o),
              m.push(1 - p / c));
          }
        }
        for (let p = 0; p < c; p++)
          for (let E = 0; E < o; E++) {
            let b = E + l * p,
              x = E + l * (p + 1),
              C = E + 1 + l * (p + 1),
              w = E + 1 + l * p;
            (f.push(b, x, w), f.push(x, C, w));
          }
        (this.setIndex(f),
          this.setAttribute("position", new ce(g, 3)),
          this.setAttribute("normal", new ce(_, 3)),
          this.setAttribute("uv", new ce(m, 2)));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.parameters = Object.assign({}, t.parameters)),
          this
        );
      }
      static fromJSON(t) {
        return new i(t.width, t.height, t.widthSegments, t.heightSegments);
      }
    },
    qd = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
    Yd = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
    Zd = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
    Jd = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    Kd = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
    jd = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
    Qd = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
    tf = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
    ef = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
    nf = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
    sf = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
    rf = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
    af = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
    of = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
    cf = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
    lf = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
    hf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
    uf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
    df = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
    ff = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
    pf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
    mf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
    gf = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
    _f = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
    xf = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
    vf = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
    yf = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
    Mf = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
    bf = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
    Sf = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
    Ef = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
    wf = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
    Tf = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
    Af = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
    Cf = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
    Rf = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
    If = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
    Pf = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
    Lf = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
    Df = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
    Uf = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
    Nf = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
    Ff = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
    Of = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
    Bf = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
    zf = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
    kf = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
    Hf = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
    Vf = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
    Gf = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
    Wf = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
    Xf = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
    $f = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
    qf = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
    Yf = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
    Zf = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
    Jf = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
    Kf = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    jf = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    Qf = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
    tp = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
    ep = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
    np = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
    ip = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    sp = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
    rp = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
    ap = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
    op = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
    cp = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    lp = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
    hp = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    up = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
    dp = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
    fp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    pp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    mp = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
    gp = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
    _p = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
    xp = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
    vp = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
    yp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
    Mp = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
    bp = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
    Sp = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
    Ep = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
    wp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
    Tp = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
    Ap = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
    Cp = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
    Rp = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
    Ip = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
    Pp = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
    Lp = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
    Dp = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
    Up = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
    Np = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
    Fp = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
    Op = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
    Bp = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
    zp = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
    kp = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
    Hp = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
    Vp = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
    Gp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    Wp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    Xp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
    $p = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
    qp = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
    Yp = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    Zp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    Jp = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    Kp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    jp = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    Qp = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
    tm = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
    em = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
    nm = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
    im = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
    sm = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    rm = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    am = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    om = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
    cm = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    lm = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    hm = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    um = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
    dm = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    fm = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
    pm = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
    mm = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    gm = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    _m = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
    xm = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    vm = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    ym = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Mm = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
    bm = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    Sm = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    Em = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    wm = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    Tm = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    Nt = {
      alphahash_fragment: qd,
      alphahash_pars_fragment: Yd,
      alphamap_fragment: Zd,
      alphamap_pars_fragment: Jd,
      alphatest_fragment: Kd,
      alphatest_pars_fragment: jd,
      aomap_fragment: Qd,
      aomap_pars_fragment: tf,
      batching_pars_vertex: ef,
      batching_vertex: nf,
      begin_vertex: sf,
      beginnormal_vertex: rf,
      bsdfs: af,
      iridescence_fragment: of,
      bumpmap_pars_fragment: cf,
      clipping_planes_fragment: lf,
      clipping_planes_pars_fragment: hf,
      clipping_planes_pars_vertex: uf,
      clipping_planes_vertex: df,
      color_fragment: ff,
      color_pars_fragment: pf,
      color_pars_vertex: mf,
      color_vertex: gf,
      common: _f,
      cube_uv_reflection_fragment: xf,
      defaultnormal_vertex: vf,
      displacementmap_pars_vertex: yf,
      displacementmap_vertex: Mf,
      emissivemap_fragment: bf,
      emissivemap_pars_fragment: Sf,
      colorspace_fragment: Ef,
      colorspace_pars_fragment: wf,
      envmap_fragment: Tf,
      envmap_common_pars_fragment: Af,
      envmap_pars_fragment: Cf,
      envmap_pars_vertex: Rf,
      envmap_physical_pars_fragment: kf,
      envmap_vertex: If,
      fog_vertex: Pf,
      fog_pars_vertex: Lf,
      fog_fragment: Df,
      fog_pars_fragment: Uf,
      gradientmap_pars_fragment: Nf,
      lightmap_pars_fragment: Ff,
      lights_lambert_fragment: Of,
      lights_lambert_pars_fragment: Bf,
      lights_pars_begin: zf,
      lights_toon_fragment: Hf,
      lights_toon_pars_fragment: Vf,
      lights_phong_fragment: Gf,
      lights_phong_pars_fragment: Wf,
      lights_physical_fragment: Xf,
      lights_physical_pars_fragment: $f,
      lights_fragment_begin: qf,
      lights_fragment_maps: Yf,
      lights_fragment_end: Zf,
      logdepthbuf_fragment: Jf,
      logdepthbuf_pars_fragment: Kf,
      logdepthbuf_pars_vertex: jf,
      logdepthbuf_vertex: Qf,
      map_fragment: tp,
      map_pars_fragment: ep,
      map_particle_fragment: np,
      map_particle_pars_fragment: ip,
      metalnessmap_fragment: sp,
      metalnessmap_pars_fragment: rp,
      morphinstance_vertex: ap,
      morphcolor_vertex: op,
      morphnormal_vertex: cp,
      morphtarget_pars_vertex: lp,
      morphtarget_vertex: hp,
      normal_fragment_begin: up,
      normal_fragment_maps: dp,
      normal_pars_fragment: fp,
      normal_pars_vertex: pp,
      normal_vertex: mp,
      normalmap_pars_fragment: gp,
      clearcoat_normal_fragment_begin: _p,
      clearcoat_normal_fragment_maps: xp,
      clearcoat_pars_fragment: vp,
      iridescence_pars_fragment: yp,
      opaque_fragment: Mp,
      packing: bp,
      premultiplied_alpha_fragment: Sp,
      project_vertex: Ep,
      dithering_fragment: wp,
      dithering_pars_fragment: Tp,
      roughnessmap_fragment: Ap,
      roughnessmap_pars_fragment: Cp,
      shadowmap_pars_fragment: Rp,
      shadowmap_pars_vertex: Ip,
      shadowmap_vertex: Pp,
      shadowmask_pars_fragment: Lp,
      skinbase_vertex: Dp,
      skinning_pars_vertex: Up,
      skinning_vertex: Np,
      skinnormal_vertex: Fp,
      specularmap_fragment: Op,
      specularmap_pars_fragment: Bp,
      tonemapping_fragment: zp,
      tonemapping_pars_fragment: kp,
      transmission_fragment: Hp,
      transmission_pars_fragment: Vp,
      uv_pars_fragment: Gp,
      uv_pars_vertex: Wp,
      uv_vertex: Xp,
      worldpos_vertex: $p,
      background_vert: qp,
      background_frag: Yp,
      backgroundCube_vert: Zp,
      backgroundCube_frag: Jp,
      cube_vert: Kp,
      cube_frag: jp,
      depth_vert: Qp,
      depth_frag: tm,
      distanceRGBA_vert: em,
      distanceRGBA_frag: nm,
      equirect_vert: im,
      equirect_frag: sm,
      linedashed_vert: rm,
      linedashed_frag: am,
      meshbasic_vert: om,
      meshbasic_frag: cm,
      meshlambert_vert: lm,
      meshlambert_frag: hm,
      meshmatcap_vert: um,
      meshmatcap_frag: dm,
      meshnormal_vert: fm,
      meshnormal_frag: pm,
      meshphong_vert: mm,
      meshphong_frag: gm,
      meshphysical_vert: _m,
      meshphysical_frag: xm,
      meshtoon_vert: vm,
      meshtoon_frag: ym,
      points_vert: Mm,
      points_frag: bm,
      shadow_vert: Sm,
      shadow_frag: Em,
      sprite_vert: wm,
      sprite_frag: Tm,
    },
    nt = {
      common: {
        diffuse: { value: new Tt(16777215) },
        opacity: { value: 1 },
        map: { value: null },
        mapTransform: { value: new Dt() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new Dt() },
        alphaTest: { value: 0 },
      },
      specularmap: {
        specularMap: { value: null },
        specularMapTransform: { value: new Dt() },
      },
      envmap: {
        envMap: { value: null },
        envMapRotation: { value: new Dt() },
        flipEnvMap: { value: -1 },
        reflectivity: { value: 1 },
        ior: { value: 1.5 },
        refractionRatio: { value: 0.98 },
      },
      aomap: {
        aoMap: { value: null },
        aoMapIntensity: { value: 1 },
        aoMapTransform: { value: new Dt() },
      },
      lightmap: {
        lightMap: { value: null },
        lightMapIntensity: { value: 1 },
        lightMapTransform: { value: new Dt() },
      },
      bumpmap: {
        bumpMap: { value: null },
        bumpMapTransform: { value: new Dt() },
        bumpScale: { value: 1 },
      },
      normalmap: {
        normalMap: { value: null },
        normalMapTransform: { value: new Dt() },
        normalScale: { value: new pt(1, 1) },
      },
      displacementmap: {
        displacementMap: { value: null },
        displacementMapTransform: { value: new Dt() },
        displacementScale: { value: 1 },
        displacementBias: { value: 0 },
      },
      emissivemap: {
        emissiveMap: { value: null },
        emissiveMapTransform: { value: new Dt() },
      },
      metalnessmap: {
        metalnessMap: { value: null },
        metalnessMapTransform: { value: new Dt() },
      },
      roughnessmap: {
        roughnessMap: { value: null },
        roughnessMapTransform: { value: new Dt() },
      },
      gradientmap: { gradientMap: { value: null } },
      fog: {
        fogDensity: { value: 25e-5 },
        fogNear: { value: 1 },
        fogFar: { value: 2e3 },
        fogColor: { value: new Tt(16777215) },
      },
      lights: {
        ambientLightColor: { value: [] },
        lightProbe: { value: [] },
        directionalLights: {
          value: [],
          properties: { direction: {}, color: {} },
        },
        directionalLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
          },
        },
        directionalShadowMap: { value: [] },
        directionalShadowMatrix: { value: [] },
        spotLights: {
          value: [],
          properties: {
            color: {},
            position: {},
            direction: {},
            distance: {},
            coneCos: {},
            penumbraCos: {},
            decay: {},
          },
        },
        spotLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
          },
        },
        spotLightMap: { value: [] },
        spotShadowMap: { value: [] },
        spotLightMatrix: { value: [] },
        pointLights: {
          value: [],
          properties: { color: {}, position: {}, decay: {}, distance: {} },
        },
        pointLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
            shadowCameraNear: {},
            shadowCameraFar: {},
          },
        },
        pointShadowMap: { value: [] },
        pointShadowMatrix: { value: [] },
        hemisphereLights: {
          value: [],
          properties: { direction: {}, skyColor: {}, groundColor: {} },
        },
        rectAreaLights: {
          value: [],
          properties: { color: {}, position: {}, width: {}, height: {} },
        },
        ltc_1: { value: null },
        ltc_2: { value: null },
      },
      points: {
        diffuse: { value: new Tt(16777215) },
        opacity: { value: 1 },
        size: { value: 1 },
        scale: { value: 1 },
        map: { value: null },
        alphaMap: { value: null },
        alphaMapTransform: { value: new Dt() },
        alphaTest: { value: 0 },
        uvTransform: { value: new Dt() },
      },
      sprite: {
        diffuse: { value: new Tt(16777215) },
        opacity: { value: 1 },
        center: { value: new pt(0.5, 0.5) },
        rotation: { value: 0 },
        map: { value: null },
        mapTransform: { value: new Dt() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new Dt() },
        alphaTest: { value: 0 },
      },
    },
    dn = {
      basic: {
        uniforms: Ce([
          nt.common,
          nt.specularmap,
          nt.envmap,
          nt.aomap,
          nt.lightmap,
          nt.fog,
        ]),
        vertexShader: Nt.meshbasic_vert,
        fragmentShader: Nt.meshbasic_frag,
      },
      lambert: {
        uniforms: Ce([
          nt.common,
          nt.specularmap,
          nt.envmap,
          nt.aomap,
          nt.lightmap,
          nt.emissivemap,
          nt.bumpmap,
          nt.normalmap,
          nt.displacementmap,
          nt.fog,
          nt.lights,
          { emissive: { value: new Tt(0) } },
        ]),
        vertexShader: Nt.meshlambert_vert,
        fragmentShader: Nt.meshlambert_frag,
      },
      phong: {
        uniforms: Ce([
          nt.common,
          nt.specularmap,
          nt.envmap,
          nt.aomap,
          nt.lightmap,
          nt.emissivemap,
          nt.bumpmap,
          nt.normalmap,
          nt.displacementmap,
          nt.fog,
          nt.lights,
          {
            emissive: { value: new Tt(0) },
            specular: { value: new Tt(1118481) },
            shininess: { value: 30 },
          },
        ]),
        vertexShader: Nt.meshphong_vert,
        fragmentShader: Nt.meshphong_frag,
      },
      standard: {
        uniforms: Ce([
          nt.common,
          nt.envmap,
          nt.aomap,
          nt.lightmap,
          nt.emissivemap,
          nt.bumpmap,
          nt.normalmap,
          nt.displacementmap,
          nt.roughnessmap,
          nt.metalnessmap,
          nt.fog,
          nt.lights,
          {
            emissive: { value: new Tt(0) },
            roughness: { value: 1 },
            metalness: { value: 0 },
            envMapIntensity: { value: 1 },
          },
        ]),
        vertexShader: Nt.meshphysical_vert,
        fragmentShader: Nt.meshphysical_frag,
      },
      toon: {
        uniforms: Ce([
          nt.common,
          nt.aomap,
          nt.lightmap,
          nt.emissivemap,
          nt.bumpmap,
          nt.normalmap,
          nt.displacementmap,
          nt.gradientmap,
          nt.fog,
          nt.lights,
          { emissive: { value: new Tt(0) } },
        ]),
        vertexShader: Nt.meshtoon_vert,
        fragmentShader: Nt.meshtoon_frag,
      },
      matcap: {
        uniforms: Ce([
          nt.common,
          nt.bumpmap,
          nt.normalmap,
          nt.displacementmap,
          nt.fog,
          { matcap: { value: null } },
        ]),
        vertexShader: Nt.meshmatcap_vert,
        fragmentShader: Nt.meshmatcap_frag,
      },
      points: {
        uniforms: Ce([nt.points, nt.fog]),
        vertexShader: Nt.points_vert,
        fragmentShader: Nt.points_frag,
      },
      dashed: {
        uniforms: Ce([
          nt.common,
          nt.fog,
          {
            scale: { value: 1 },
            dashSize: { value: 1 },
            totalSize: { value: 2 },
          },
        ]),
        vertexShader: Nt.linedashed_vert,
        fragmentShader: Nt.linedashed_frag,
      },
      depth: {
        uniforms: Ce([nt.common, nt.displacementmap]),
        vertexShader: Nt.depth_vert,
        fragmentShader: Nt.depth_frag,
      },
      normal: {
        uniforms: Ce([
          nt.common,
          nt.bumpmap,
          nt.normalmap,
          nt.displacementmap,
          { opacity: { value: 1 } },
        ]),
        vertexShader: Nt.meshnormal_vert,
        fragmentShader: Nt.meshnormal_frag,
      },
      sprite: {
        uniforms: Ce([nt.sprite, nt.fog]),
        vertexShader: Nt.sprite_vert,
        fragmentShader: Nt.sprite_frag,
      },
      background: {
        uniforms: {
          uvTransform: { value: new Dt() },
          t2D: { value: null },
          backgroundIntensity: { value: 1 },
        },
        vertexShader: Nt.background_vert,
        fragmentShader: Nt.background_frag,
      },
      backgroundCube: {
        uniforms: {
          envMap: { value: null },
          flipEnvMap: { value: -1 },
          backgroundBlurriness: { value: 0 },
          backgroundIntensity: { value: 1 },
          backgroundRotation: { value: new Dt() },
        },
        vertexShader: Nt.backgroundCube_vert,
        fragmentShader: Nt.backgroundCube_frag,
      },
      cube: {
        uniforms: {
          tCube: { value: null },
          tFlip: { value: -1 },
          opacity: { value: 1 },
        },
        vertexShader: Nt.cube_vert,
        fragmentShader: Nt.cube_frag,
      },
      equirect: {
        uniforms: { tEquirect: { value: null } },
        vertexShader: Nt.equirect_vert,
        fragmentShader: Nt.equirect_frag,
      },
      distanceRGBA: {
        uniforms: Ce([
          nt.common,
          nt.displacementmap,
          {
            referencePosition: { value: new I() },
            nearDistance: { value: 1 },
            farDistance: { value: 1e3 },
          },
        ]),
        vertexShader: Nt.distanceRGBA_vert,
        fragmentShader: Nt.distanceRGBA_frag,
      },
      shadow: {
        uniforms: Ce([
          nt.lights,
          nt.fog,
          { color: { value: new Tt(0) }, opacity: { value: 1 } },
        ]),
        vertexShader: Nt.shadow_vert,
        fragmentShader: Nt.shadow_frag,
      },
    };
  dn.physical = {
    uniforms: Ce([
      dn.standard.uniforms,
      {
        clearcoat: { value: 0 },
        clearcoatMap: { value: null },
        clearcoatMapTransform: { value: new Dt() },
        clearcoatNormalMap: { value: null },
        clearcoatNormalMapTransform: { value: new Dt() },
        clearcoatNormalScale: { value: new pt(1, 1) },
        clearcoatRoughness: { value: 0 },
        clearcoatRoughnessMap: { value: null },
        clearcoatRoughnessMapTransform: { value: new Dt() },
        dispersion: { value: 0 },
        iridescence: { value: 0 },
        iridescenceMap: { value: null },
        iridescenceMapTransform: { value: new Dt() },
        iridescenceIOR: { value: 1.3 },
        iridescenceThicknessMinimum: { value: 100 },
        iridescenceThicknessMaximum: { value: 400 },
        iridescenceThicknessMap: { value: null },
        iridescenceThicknessMapTransform: { value: new Dt() },
        sheen: { value: 0 },
        sheenColor: { value: new Tt(0) },
        sheenColorMap: { value: null },
        sheenColorMapTransform: { value: new Dt() },
        sheenRoughness: { value: 1 },
        sheenRoughnessMap: { value: null },
        sheenRoughnessMapTransform: { value: new Dt() },
        transmission: { value: 0 },
        transmissionMap: { value: null },
        transmissionMapTransform: { value: new Dt() },
        transmissionSamplerSize: { value: new pt() },
        transmissionSamplerMap: { value: null },
        thickness: { value: 0 },
        thicknessMap: { value: null },
        thicknessMapTransform: { value: new Dt() },
        attenuationDistance: { value: 0 },
        attenuationColor: { value: new Tt(0) },
        specularColor: { value: new Tt(1, 1, 1) },
        specularColorMap: { value: null },
        specularColorMapTransform: { value: new Dt() },
        specularIntensity: { value: 1 },
        specularIntensityMap: { value: null },
        specularIntensityMapTransform: { value: new Dt() },
        anisotropyVector: { value: new pt() },
        anisotropyMap: { value: null },
        anisotropyMapTransform: { value: new Dt() },
      },
    ]),
    vertexShader: Nt.meshphysical_vert,
    fragmentShader: Nt.meshphysical_frag,
  };
  var pr = { r: 0, b: 0, g: 0 },
    ri = new ke(),
    Am = new Yt();
  function Cm(i, t, e, n, s, r, a) {
    let o = new Tt(0),
      c = r === !0 ? 0 : 1,
      l,
      h,
      d = null,
      u = 0,
      f = null;
    function g(E) {
      let b = E.isScene === !0 ? E.background : null;
      return (
        b && b.isTexture && (b = (E.backgroundBlurriness > 0 ? e : t).get(b)),
        b
      );
    }
    function _(E) {
      let b = !1,
        x = g(E);
      x === null ? p(o, c) : x && x.isColor && (p(x, 1), (b = !0));
      let C = i.xr.getEnvironmentBlendMode();
      (C === "additive"
        ? n.buffers.color.setClear(0, 0, 0, 1, a)
        : C === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a),
        (i.autoClear || b) &&
          (n.buffers.depth.setTest(!0),
          n.buffers.depth.setMask(!0),
          n.buffers.color.setMask(!0),
          i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)));
    }
    function m(E, b) {
      let x = g(b);
      x && (x.isCubeTexture || x.mapping === jr)
        ? (h === void 0 &&
            ((h = new ye(
              new pe(1, 1, 1),
              new Ze({
                name: "BackgroundCubeMaterial",
                uniforms: Ji(dn.backgroundCube.uniforms),
                vertexShader: dn.backgroundCube.vertexShader,
                fragmentShader: dn.backgroundCube.fragmentShader,
                side: Pe,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
              }),
            )),
            h.geometry.deleteAttribute("normal"),
            h.geometry.deleteAttribute("uv"),
            (h.onBeforeRender = function (C, w, A) {
              this.matrixWorld.copyPosition(A.matrixWorld);
            }),
            Object.defineProperty(h.material, "envMap", {
              get: function () {
                return this.uniforms.envMap.value;
              },
            }),
            s.update(h)),
          ri.copy(b.backgroundRotation),
          (ri.x *= -1),
          (ri.y *= -1),
          (ri.z *= -1),
          x.isCubeTexture &&
            x.isRenderTargetTexture === !1 &&
            ((ri.y *= -1), (ri.z *= -1)),
          (h.material.uniforms.envMap.value = x),
          (h.material.uniforms.flipEnvMap.value =
            x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1),
          (h.material.uniforms.backgroundBlurriness.value =
            b.backgroundBlurriness),
          (h.material.uniforms.backgroundIntensity.value =
            b.backgroundIntensity),
          h.material.uniforms.backgroundRotation.value.setFromMatrix4(
            Am.makeRotationFromEuler(ri),
          ),
          (h.material.toneMapped = Gt.getTransfer(x.colorSpace) !== Kt),
          (d !== x || u !== x.version || f !== i.toneMapping) &&
            ((h.material.needsUpdate = !0),
            (d = x),
            (u = x.version),
            (f = i.toneMapping)),
          h.layers.enableAll(),
          E.unshift(h, h.geometry, h.material, 0, 0, null))
        : x &&
          x.isTexture &&
          (l === void 0 &&
            ((l = new ye(
              new Je(2, 2),
              new Ze({
                name: "BackgroundMaterial",
                uniforms: Ji(dn.background.uniforms),
                vertexShader: dn.background.vertexShader,
                fragmentShader: dn.background.fragmentShader,
                side: Wn,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
              }),
            )),
            l.geometry.deleteAttribute("normal"),
            Object.defineProperty(l.material, "map", {
              get: function () {
                return this.uniforms.t2D.value;
              },
            }),
            s.update(l)),
          (l.material.uniforms.t2D.value = x),
          (l.material.uniforms.backgroundIntensity.value =
            b.backgroundIntensity),
          (l.material.toneMapped = Gt.getTransfer(x.colorSpace) !== Kt),
          x.matrixAutoUpdate === !0 && x.updateMatrix(),
          l.material.uniforms.uvTransform.value.copy(x.matrix),
          (d !== x || u !== x.version || f !== i.toneMapping) &&
            ((l.material.needsUpdate = !0),
            (d = x),
            (u = x.version),
            (f = i.toneMapping)),
          l.layers.enableAll(),
          E.unshift(l, l.geometry, l.material, 0, 0, null));
    }
    function p(E, b) {
      (E.getRGB(pr, Bh(i)), n.buffers.color.setClear(pr.r, pr.g, pr.b, b, a));
    }
    return {
      getClearColor: function () {
        return o;
      },
      setClearColor: function (E, b = 1) {
        (o.set(E), (c = b), p(o, c));
      },
      getClearAlpha: function () {
        return c;
      },
      setClearAlpha: function (E) {
        ((c = E), p(o, c));
      },
      render: _,
      addToRenderList: m,
    };
  }
  function Rm(i, t) {
    let e = i.getParameter(i.MAX_VERTEX_ATTRIBS),
      n = {},
      s = u(null),
      r = s,
      a = !1;
    function o(y, P, k, O, H) {
      let J = !1,
        W = d(O, k, P);
      (r !== W && ((r = W), l(r.object)),
        (J = f(y, O, k, H)),
        J && g(y, O, k, H),
        H !== null && t.update(H, i.ELEMENT_ARRAY_BUFFER),
        (J || a) &&
          ((a = !1),
          x(y, P, k, O),
          H !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(H).buffer)));
    }
    function c() {
      return i.createVertexArray();
    }
    function l(y) {
      return i.bindVertexArray(y);
    }
    function h(y) {
      return i.deleteVertexArray(y);
    }
    function d(y, P, k) {
      let O = k.wireframe === !0,
        H = n[y.id];
      H === void 0 && ((H = {}), (n[y.id] = H));
      let J = H[P.id];
      J === void 0 && ((J = {}), (H[P.id] = J));
      let W = J[O];
      return (W === void 0 && ((W = u(c())), (J[O] = W)), W);
    }
    function u(y) {
      let P = [],
        k = [],
        O = [];
      for (let H = 0; H < e; H++) ((P[H] = 0), (k[H] = 0), (O[H] = 0));
      return {
        geometry: null,
        program: null,
        wireframe: !1,
        newAttributes: P,
        enabledAttributes: k,
        attributeDivisors: O,
        object: y,
        attributes: {},
        index: null,
      };
    }
    function f(y, P, k, O) {
      let H = r.attributes,
        J = P.attributes,
        W = 0,
        tt = k.getAttributes();
      for (let G in tt)
        if (tt[G].location >= 0) {
          let ht = H[G],
            Mt = J[G];
          if (
            (Mt === void 0 &&
              (G === "instanceMatrix" &&
                y.instanceMatrix &&
                (Mt = y.instanceMatrix),
              G === "instanceColor" &&
                y.instanceColor &&
                (Mt = y.instanceColor)),
            ht === void 0 || ht.attribute !== Mt || (Mt && ht.data !== Mt.data))
          )
            return !0;
          W++;
        }
      return r.attributesNum !== W || r.index !== O;
    }
    function g(y, P, k, O) {
      let H = {},
        J = P.attributes,
        W = 0,
        tt = k.getAttributes();
      for (let G in tt)
        if (tt[G].location >= 0) {
          let ht = J[G];
          ht === void 0 &&
            (G === "instanceMatrix" &&
              y.instanceMatrix &&
              (ht = y.instanceMatrix),
            G === "instanceColor" && y.instanceColor && (ht = y.instanceColor));
          let Mt = {};
          ((Mt.attribute = ht),
            ht && ht.data && (Mt.data = ht.data),
            (H[G] = Mt),
            W++);
        }
      ((r.attributes = H), (r.attributesNum = W), (r.index = O));
    }
    function _() {
      let y = r.newAttributes;
      for (let P = 0, k = y.length; P < k; P++) y[P] = 0;
    }
    function m(y) {
      p(y, 0);
    }
    function p(y, P) {
      let k = r.newAttributes,
        O = r.enabledAttributes,
        H = r.attributeDivisors;
      ((k[y] = 1),
        O[y] === 0 && (i.enableVertexAttribArray(y), (O[y] = 1)),
        H[y] !== P && (i.vertexAttribDivisor(y, P), (H[y] = P)));
    }
    function E() {
      let y = r.newAttributes,
        P = r.enabledAttributes;
      for (let k = 0, O = P.length; k < O; k++)
        P[k] !== y[k] && (i.disableVertexAttribArray(k), (P[k] = 0));
    }
    function b(y, P, k, O, H, J, W) {
      W === !0
        ? i.vertexAttribIPointer(y, P, k, H, J)
        : i.vertexAttribPointer(y, P, k, O, H, J);
    }
    function x(y, P, k, O) {
      _();
      let H = O.attributes,
        J = k.getAttributes(),
        W = P.defaultAttributeValues;
      for (let tt in J) {
        let G = J[tt];
        if (G.location >= 0) {
          let st = H[tt];
          if (
            (st === void 0 &&
              (tt === "instanceMatrix" &&
                y.instanceMatrix &&
                (st = y.instanceMatrix),
              tt === "instanceColor" &&
                y.instanceColor &&
                (st = y.instanceColor)),
            st !== void 0)
          ) {
            let ht = st.normalized,
              Mt = st.itemSize,
              Ft = t.get(st);
            if (Ft === void 0) continue;
            let jt = Ft.buffer,
              q = Ft.type,
              et = Ft.bytesPerElement,
              xt = q === i.INT || q === i.UNSIGNED_INT || st.gpuType === bc;
            if (st.isInterleavedBufferAttribute) {
              let rt = st.data,
                wt = rt.stride,
                It = st.offset;
              if (rt.isInstancedInterleavedBuffer) {
                for (let Ot = 0; Ot < G.locationSize; Ot++)
                  p(G.location + Ot, rt.meshPerAttribute);
                y.isInstancedMesh !== !0 &&
                  O._maxInstanceCount === void 0 &&
                  (O._maxInstanceCount = rt.meshPerAttribute * rt.count);
              } else
                for (let Ot = 0; Ot < G.locationSize; Ot++) m(G.location + Ot);
              i.bindBuffer(i.ARRAY_BUFFER, jt);
              for (let Ot = 0; Ot < G.locationSize; Ot++)
                b(
                  G.location + Ot,
                  Mt / G.locationSize,
                  q,
                  ht,
                  wt * et,
                  (It + (Mt / G.locationSize) * Ot) * et,
                  xt,
                );
            } else {
              if (st.isInstancedBufferAttribute) {
                for (let rt = 0; rt < G.locationSize; rt++)
                  p(G.location + rt, st.meshPerAttribute);
                y.isInstancedMesh !== !0 &&
                  O._maxInstanceCount === void 0 &&
                  (O._maxInstanceCount = st.meshPerAttribute * st.count);
              } else
                for (let rt = 0; rt < G.locationSize; rt++) m(G.location + rt);
              i.bindBuffer(i.ARRAY_BUFFER, jt);
              for (let rt = 0; rt < G.locationSize; rt++)
                b(
                  G.location + rt,
                  Mt / G.locationSize,
                  q,
                  ht,
                  Mt * et,
                  (Mt / G.locationSize) * rt * et,
                  xt,
                );
            }
          } else if (W !== void 0) {
            let ht = W[tt];
            if (ht !== void 0)
              switch (ht.length) {
                case 2:
                  i.vertexAttrib2fv(G.location, ht);
                  break;
                case 3:
                  i.vertexAttrib3fv(G.location, ht);
                  break;
                case 4:
                  i.vertexAttrib4fv(G.location, ht);
                  break;
                default:
                  i.vertexAttrib1fv(G.location, ht);
              }
          }
        }
      }
      E();
    }
    function C() {
      R();
      for (let y in n) {
        let P = n[y];
        for (let k in P) {
          let O = P[k];
          for (let H in O) (h(O[H].object), delete O[H]);
          delete P[k];
        }
        delete n[y];
      }
    }
    function w(y) {
      if (n[y.id] === void 0) return;
      let P = n[y.id];
      for (let k in P) {
        let O = P[k];
        for (let H in O) (h(O[H].object), delete O[H]);
        delete P[k];
      }
      delete n[y.id];
    }
    function A(y) {
      for (let P in n) {
        let k = n[P];
        if (k[y.id] === void 0) continue;
        let O = k[y.id];
        for (let H in O) (h(O[H].object), delete O[H]);
        delete k[y.id];
      }
    }
    function R() {
      (S(), (a = !0), r !== s && ((r = s), l(r.object)));
    }
    function S() {
      ((s.geometry = null), (s.program = null), (s.wireframe = !1));
    }
    return {
      setup: o,
      reset: R,
      resetDefaultState: S,
      dispose: C,
      releaseStatesOfGeometry: w,
      releaseStatesOfProgram: A,
      initAttributes: _,
      enableAttribute: m,
      disableUnusedAttributes: E,
    };
  }
  function Im(i, t, e) {
    let n;
    function s(l) {
      n = l;
    }
    function r(l, h) {
      (i.drawArrays(n, l, h), e.update(h, n, 1));
    }
    function a(l, h, d) {
      d !== 0 && (i.drawArraysInstanced(n, l, h, d), e.update(h, n, d));
    }
    function o(l, h, d) {
      if (d === 0) return;
      t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, d);
      let f = 0;
      for (let g = 0; g < d; g++) f += h[g];
      e.update(f, n, 1);
    }
    function c(l, h, d, u) {
      if (d === 0) return;
      let f = t.get("WEBGL_multi_draw");
      if (f === null) for (let g = 0; g < l.length; g++) a(l[g], h[g], u[g]);
      else {
        f.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, u, 0, d);
        let g = 0;
        for (let _ = 0; _ < d; _++) g += h[_] * u[_];
        e.update(g, n, 1);
      }
    }
    ((this.setMode = s),
      (this.render = r),
      (this.renderInstances = a),
      (this.renderMultiDraw = o),
      (this.renderMultiDrawInstances = c));
  }
  function Pm(i, t, e, n) {
    let s;
    function r() {
      if (s !== void 0) return s;
      if (t.has("EXT_texture_filter_anisotropic") === !0) {
        let A = t.get("EXT_texture_filter_anisotropic");
        s = i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else s = 0;
      return s;
    }
    function a(A) {
      return !(
        A !== on &&
        n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)
      );
    }
    function o(A) {
      let R =
        A === Ls &&
        (t.has("EXT_color_buffer_half_float") ||
          t.has("EXT_color_buffer_float"));
      return !(
        A !== An &&
        n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) &&
        A !== fn &&
        !R
      );
    }
    function c(A) {
      if (A === "highp") {
        if (
          i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision >
            0 &&
          i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT)
            .precision > 0
        )
          return "highp";
        A = "mediump";
      }
      return A === "mediump" &&
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision >
          0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT)
          .precision > 0
        ? "mediump"
        : "lowp";
    }
    let l = e.precision !== void 0 ? e.precision : "highp",
      h = c(l);
    h !== l &&
      (console.warn(
        "THREE.WebGLRenderer:",
        l,
        "not supported, using",
        h,
        "instead.",
      ),
      (l = h));
    let d = e.logarithmicDepthBuffer === !0,
      u = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"),
      f = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
      g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
      _ = i.getParameter(i.MAX_TEXTURE_SIZE),
      m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
      p = i.getParameter(i.MAX_VERTEX_ATTRIBS),
      E = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
      b = i.getParameter(i.MAX_VARYING_VECTORS),
      x = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
      C = g > 0,
      w = i.getParameter(i.MAX_SAMPLES);
    return {
      isWebGL2: !0,
      getMaxAnisotropy: r,
      getMaxPrecision: c,
      textureFormatReadable: a,
      textureTypeReadable: o,
      precision: l,
      logarithmicDepthBuffer: d,
      reverseDepthBuffer: u,
      maxTextures: f,
      maxVertexTextures: g,
      maxTextureSize: _,
      maxCubemapSize: m,
      maxAttributes: p,
      maxVertexUniforms: E,
      maxVaryings: b,
      maxFragmentUniforms: x,
      vertexTextures: C,
      maxSamples: w,
    };
  }
  function Lm(i) {
    let t = this,
      e = null,
      n = 0,
      s = !1,
      r = !1,
      a = new En(),
      o = new Dt(),
      c = { value: null, needsUpdate: !1 };
    ((this.uniform = c),
      (this.numPlanes = 0),
      (this.numIntersection = 0),
      (this.init = function (d, u) {
        let f = d.length !== 0 || u || n !== 0 || s;
        return ((s = u), (n = d.length), f);
      }),
      (this.beginShadows = function () {
        ((r = !0), h(null));
      }),
      (this.endShadows = function () {
        r = !1;
      }),
      (this.setGlobalState = function (d, u) {
        e = h(d, u, 0);
      }),
      (this.setState = function (d, u, f) {
        let g = d.clippingPlanes,
          _ = d.clipIntersection,
          m = d.clipShadows,
          p = i.get(d);
        if (!s || g === null || g.length === 0 || (r && !m)) r ? h(null) : l();
        else {
          let E = r ? 0 : n,
            b = E * 4,
            x = p.clippingState || null;
          ((c.value = x), (x = h(g, u, b, f)));
          for (let C = 0; C !== b; ++C) x[C] = e[C];
          ((p.clippingState = x),
            (this.numIntersection = _ ? this.numPlanes : 0),
            (this.numPlanes += E));
        }
      }));
    function l() {
      (c.value !== e && ((c.value = e), (c.needsUpdate = n > 0)),
        (t.numPlanes = n),
        (t.numIntersection = 0));
    }
    function h(d, u, f, g) {
      let _ = d !== null ? d.length : 0,
        m = null;
      if (_ !== 0) {
        if (((m = c.value), g !== !0 || m === null)) {
          let p = f + _ * 4,
            E = u.matrixWorldInverse;
          (o.getNormalMatrix(E),
            (m === null || m.length < p) && (m = new Float32Array(p)));
          for (let b = 0, x = f; b !== _; ++b, x += 4)
            (a.copy(d[b]).applyMatrix4(E, o),
              a.normal.toArray(m, x),
              (m[x + 3] = a.constant));
        }
        ((c.value = m), (c.needsUpdate = !0));
      }
      return ((t.numPlanes = _), (t.numIntersection = 0), m);
    }
  }
  function Dm(i) {
    let t = new WeakMap();
    function e(a, o) {
      return (o === io ? (a.mapping = $i) : o === so && (a.mapping = qi), a);
    }
    function n(a) {
      if (a && a.isTexture) {
        let o = a.mapping;
        if (o === io || o === so)
          if (t.has(a)) {
            let c = t.get(a).texture;
            return e(c, a.mapping);
          } else {
            let c = a.image;
            if (c && c.height > 0) {
              let l = new zo(c.height);
              return (
                l.fromEquirectangularTexture(i, a),
                t.set(a, l),
                a.addEventListener("dispose", s),
                e(l.texture, a.mapping)
              );
            } else return null;
          }
      }
      return a;
    }
    function s(a) {
      let o = a.target;
      o.removeEventListener("dispose", s);
      let c = t.get(o);
      c !== void 0 && (t.delete(o), c.dispose());
    }
    function r() {
      t = new WeakMap();
    }
    return { get: n, dispose: r };
  }
  var ko = class extends Ur {
      constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
        (super(),
          (this.isOrthographicCamera = !0),
          (this.type = "OrthographicCamera"),
          (this.zoom = 1),
          (this.view = null),
          (this.left = t),
          (this.right = e),
          (this.top = n),
          (this.bottom = s),
          (this.near = r),
          (this.far = a),
          this.updateProjectionMatrix());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.left = t.left),
          (this.right = t.right),
          (this.top = t.top),
          (this.bottom = t.bottom),
          (this.near = t.near),
          (this.far = t.far),
          (this.zoom = t.zoom),
          (this.view = t.view === null ? null : Object.assign({}, t.view)),
          this
        );
      }
      setViewOffset(t, e, n, s, r, a) {
        (this.view === null &&
          (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1,
          }),
          (this.view.enabled = !0),
          (this.view.fullWidth = t),
          (this.view.fullHeight = e),
          (this.view.offsetX = n),
          (this.view.offsetY = s),
          (this.view.width = r),
          (this.view.height = a),
          this.updateProjectionMatrix());
      }
      clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1),
          this.updateProjectionMatrix());
      }
      updateProjectionMatrix() {
        let t = (this.right - this.left) / (2 * this.zoom),
          e = (this.top - this.bottom) / (2 * this.zoom),
          n = (this.right + this.left) / 2,
          s = (this.top + this.bottom) / 2,
          r = n - t,
          a = n + t,
          o = s + e,
          c = s - e;
        if (this.view !== null && this.view.enabled) {
          let l = (this.right - this.left) / this.view.fullWidth / this.zoom,
            h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
          ((r += l * this.view.offsetX),
            (a = r + l * this.view.width),
            (o -= h * this.view.offsetY),
            (c = o - h * this.view.height));
        }
        (this.projectionMatrix.makeOrthographic(
          r,
          a,
          o,
          c,
          this.near,
          this.far,
          this.coordinateSystem,
        ),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          (e.object.zoom = this.zoom),
          (e.object.left = this.left),
          (e.object.right = this.right),
          (e.object.top = this.top),
          (e.object.bottom = this.bottom),
          (e.object.near = this.near),
          (e.object.far = this.far),
          this.view !== null && (e.object.view = Object.assign({}, this.view)),
          e
        );
      }
    },
    Bi = 4,
    Gl = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
    hi = 20,
    Oa = new ko(),
    Wl = new Tt(),
    Ba = null,
    za = 0,
    ka = 0,
    Ha = !1,
    oi = (1 + Math.sqrt(5)) / 2,
    Ni = 1 / oi,
    Xl = [
      new I(-oi, Ni, 0),
      new I(oi, Ni, 0),
      new I(-Ni, 0, oi),
      new I(Ni, 0, oi),
      new I(0, oi, -Ni),
      new I(0, oi, Ni),
      new I(-1, 1, -1),
      new I(1, 1, -1),
      new I(-1, 1, 1),
      new I(1, 1, 1),
    ],
    Fr = class {
      constructor(t) {
        ((this._renderer = t),
          (this._pingPongRenderTarget = null),
          (this._lodMax = 0),
          (this._cubeSize = 0),
          (this._lodPlanes = []),
          (this._sizeLods = []),
          (this._sigmas = []),
          (this._blurMaterial = null),
          (this._cubemapMaterial = null),
          (this._equirectMaterial = null),
          this._compileMaterial(this._blurMaterial));
      }
      fromScene(t, e = 0, n = 0.1, s = 100) {
        ((Ba = this._renderer.getRenderTarget()),
          (za = this._renderer.getActiveCubeFace()),
          (ka = this._renderer.getActiveMipmapLevel()),
          (Ha = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1),
          this._setSize(256));
        let r = this._allocateTargets();
        return (
          (r.depthBuffer = !0),
          this._sceneToCubeUV(t, n, s, r),
          e > 0 && this._blur(r, 0, 0, e),
          this._applyPMREM(r),
          this._cleanup(r),
          r
        );
      }
      fromEquirectangular(t, e = null) {
        return this._fromTexture(t, e);
      }
      fromCubemap(t, e = null) {
        return this._fromTexture(t, e);
      }
      compileCubemapShader() {
        this._cubemapMaterial === null &&
          ((this._cubemapMaterial = Yl()),
          this._compileMaterial(this._cubemapMaterial));
      }
      compileEquirectangularShader() {
        this._equirectMaterial === null &&
          ((this._equirectMaterial = ql()),
          this._compileMaterial(this._equirectMaterial));
      }
      dispose() {
        (this._dispose(),
          this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
          this._equirectMaterial !== null && this._equirectMaterial.dispose());
      }
      _setSize(t) {
        ((this._lodMax = Math.floor(Math.log2(t))),
          (this._cubeSize = Math.pow(2, this._lodMax)));
      }
      _dispose() {
        (this._blurMaterial !== null && this._blurMaterial.dispose(),
          this._pingPongRenderTarget !== null &&
            this._pingPongRenderTarget.dispose());
        for (let t = 0; t < this._lodPlanes.length; t++)
          this._lodPlanes[t].dispose();
      }
      _cleanup(t) {
        (this._renderer.setRenderTarget(Ba, za, ka),
          (this._renderer.xr.enabled = Ha),
          (t.scissorTest = !1),
          mr(t, 0, 0, t.width, t.height));
      }
      _fromTexture(t, e) {
        (t.mapping === $i || t.mapping === qi
          ? this._setSize(
              t.image.length === 0
                ? 16
                : t.image[0].width || t.image[0].image.width,
            )
          : this._setSize(t.image.width / 4),
          (Ba = this._renderer.getRenderTarget()),
          (za = this._renderer.getActiveCubeFace()),
          (ka = this._renderer.getActiveMipmapLevel()),
          (Ha = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1));
        let n = e || this._allocateTargets();
        return (
          this._textureToCubeUV(t, n),
          this._applyPMREM(n),
          this._cleanup(n),
          n
        );
      }
      _allocateTargets() {
        let t = 3 * Math.max(this._cubeSize, 112),
          e = 4 * this._cubeSize,
          n = {
            magFilter: qe,
            minFilter: qe,
            generateMipmaps: !1,
            type: Ls,
            format: on,
            colorSpace: Qi,
            depthBuffer: !1,
          },
          s = $l(t, e, n);
        if (
          this._pingPongRenderTarget === null ||
          this._pingPongRenderTarget.width !== t ||
          this._pingPongRenderTarget.height !== e
        ) {
          (this._pingPongRenderTarget !== null && this._dispose(),
            (this._pingPongRenderTarget = $l(t, e, n)));
          let { _lodMax: r } = this;
          (({
            sizeLods: this._sizeLods,
            lodPlanes: this._lodPlanes,
            sigmas: this._sigmas,
          } = Um(r)),
            (this._blurMaterial = Nm(r, t, e)));
        }
        return s;
      }
      _compileMaterial(t) {
        let e = new ye(this._lodPlanes[0], t);
        this._renderer.compile(e, Oa);
      }
      _sceneToCubeUV(t, e, n, s) {
        let o = new Ee(90, 1, e, n),
          c = [1, -1, 1, 1, 1, 1],
          l = [1, 1, 1, -1, -1, -1],
          h = this._renderer,
          d = h.autoClear,
          u = h.toneMapping;
        (h.getClearColor(Wl), (h.toneMapping = Gn), (h.autoClear = !1));
        let f = new Ye({
            name: "PMREM.Background",
            side: Pe,
            depthWrite: !1,
            depthTest: !1,
          }),
          g = new ye(new pe(), f),
          _ = !1,
          m = t.background;
        m
          ? m.isColor && (f.color.copy(m), (t.background = null), (_ = !0))
          : (f.color.copy(Wl), (_ = !0));
        for (let p = 0; p < 6; p++) {
          let E = p % 3;
          E === 0
            ? (o.up.set(0, c[p], 0), o.lookAt(l[p], 0, 0))
            : E === 1
              ? (o.up.set(0, 0, c[p]), o.lookAt(0, l[p], 0))
              : (o.up.set(0, c[p], 0), o.lookAt(0, 0, l[p]));
          let b = this._cubeSize;
          (mr(s, E * b, p > 2 ? b : 0, b, b),
            h.setRenderTarget(s),
            _ && h.render(g, o),
            h.render(t, o));
        }
        (g.geometry.dispose(),
          g.material.dispose(),
          (h.toneMapping = u),
          (h.autoClear = d),
          (t.background = m));
      }
      _textureToCubeUV(t, e) {
        let n = this._renderer,
          s = t.mapping === $i || t.mapping === qi;
        s
          ? (this._cubemapMaterial === null && (this._cubemapMaterial = Yl()),
            (this._cubemapMaterial.uniforms.flipEnvMap.value =
              t.isRenderTargetTexture === !1 ? -1 : 1))
          : this._equirectMaterial === null && (this._equirectMaterial = ql());
        let r = s ? this._cubemapMaterial : this._equirectMaterial,
          a = new ye(this._lodPlanes[0], r),
          o = r.uniforms;
        o.envMap.value = t;
        let c = this._cubeSize;
        (mr(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(a, Oa));
      }
      _applyPMREM(t) {
        let e = this._renderer,
          n = e.autoClear;
        e.autoClear = !1;
        let s = this._lodPlanes.length;
        for (let r = 1; r < s; r++) {
          let a = Math.sqrt(
              this._sigmas[r] * this._sigmas[r] -
                this._sigmas[r - 1] * this._sigmas[r - 1],
            ),
            o = Xl[(s - r - 1) % Xl.length];
          this._blur(t, r - 1, r, a, o);
        }
        e.autoClear = n;
      }
      _blur(t, e, n, s, r) {
        let a = this._pingPongRenderTarget;
        (this._halfBlur(t, a, e, n, s, "latitudinal", r),
          this._halfBlur(a, t, n, n, s, "longitudinal", r));
      }
      _halfBlur(t, e, n, s, r, a, o) {
        let c = this._renderer,
          l = this._blurMaterial;
        a !== "latitudinal" &&
          a !== "longitudinal" &&
          console.error(
            "blur direction must be either latitudinal or longitudinal!",
          );
        let h = 3,
          d = new ye(this._lodPlanes[s], l),
          u = l.uniforms,
          f = this._sizeLods[n] - 1,
          g = isFinite(r) ? Math.PI / (2 * f) : (2 * Math.PI) / (2 * hi - 1),
          _ = r / g,
          m = isFinite(r) ? 1 + Math.floor(h * _) : hi;
        m > hi &&
          console.warn(
            `sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`,
          );
        let p = [],
          E = 0;
        for (let A = 0; A < hi; ++A) {
          let R = A / _,
            S = Math.exp((-R * R) / 2);
          (p.push(S), A === 0 ? (E += S) : A < m && (E += 2 * S));
        }
        for (let A = 0; A < p.length; A++) p[A] = p[A] / E;
        ((u.envMap.value = t.texture),
          (u.samples.value = m),
          (u.weights.value = p),
          (u.latitudinal.value = a === "latitudinal"),
          o && (u.poleAxis.value = o));
        let { _lodMax: b } = this;
        ((u.dTheta.value = g), (u.mipInt.value = b - n));
        let x = this._sizeLods[s],
          C = 3 * x * (s > b - Bi ? s - b + Bi : 0),
          w = 4 * (this._cubeSize - x);
        (mr(e, C, w, 3 * x, 2 * x), c.setRenderTarget(e), c.render(d, Oa));
      }
    };
  function Um(i) {
    let t = [],
      e = [],
      n = [],
      s = i,
      r = i - Bi + 1 + Gl.length;
    for (let a = 0; a < r; a++) {
      let o = Math.pow(2, s);
      e.push(o);
      let c = 1 / o;
      (a > i - Bi ? (c = Gl[a - i + Bi - 1]) : a === 0 && (c = 0), n.push(c));
      let l = 1 / (o - 2),
        h = -l,
        d = 1 + l,
        u = [h, h, d, h, d, d, h, h, d, d, h, d],
        f = 6,
        g = 6,
        _ = 3,
        m = 2,
        p = 1,
        E = new Float32Array(_ * g * f),
        b = new Float32Array(m * g * f),
        x = new Float32Array(p * g * f);
      for (let w = 0; w < f; w++) {
        let A = ((w % 3) * 2) / 3 - 1,
          R = w > 2 ? 0 : -1,
          S = [
            A,
            R,
            0,
            A + 2 / 3,
            R,
            0,
            A + 2 / 3,
            R + 1,
            0,
            A,
            R,
            0,
            A + 2 / 3,
            R + 1,
            0,
            A,
            R + 1,
            0,
          ];
        (E.set(S, _ * g * w), b.set(u, m * g * w));
        let y = [w, w, w, w, w, w];
        x.set(y, p * g * w);
      }
      let C = new we();
      (C.setAttribute("position", new ve(E, _)),
        C.setAttribute("uv", new ve(b, m)),
        C.setAttribute("faceIndex", new ve(x, p)),
        t.push(C),
        s > Bi && s--);
    }
    return { lodPlanes: t, sizeLods: e, sigmas: n };
  }
  function $l(i, t, e) {
    let n = new Cn(i, t, e);
    return (
      (n.texture.mapping = jr),
      (n.texture.name = "PMREM.cubeUv"),
      (n.scissorTest = !0),
      n
    );
  }
  function mr(i, t, e, n, s) {
    (i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s));
  }
  function Nm(i, t, e) {
    let n = new Float32Array(hi),
      s = new I(0, 1, 0);
    return new Ze({
      name: "SphericalGaussianBlur",
      defines: {
        n: hi,
        CUBEUV_TEXEL_WIDTH: 1 / t,
        CUBEUV_TEXEL_HEIGHT: 1 / e,
        CUBEUV_MAX_MIP: `${i}.0`,
      },
      uniforms: {
        envMap: { value: null },
        samples: { value: 1 },
        weights: { value: n },
        latitudinal: { value: !1 },
        dTheta: { value: 0 },
        mipInt: { value: 0 },
        poleAxis: { value: s },
      },
      vertexShader: Pc(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
      blending: Vn,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function ql() {
    return new Ze({
      name: "EquirectangularToCubeUV",
      uniforms: { envMap: { value: null } },
      vertexShader: Pc(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
      blending: Vn,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function Yl() {
    return new Ze({
      name: "CubemapToCubeUV",
      uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
      vertexShader: Pc(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
      blending: Vn,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function Pc() {
    return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
  }
  function Fm(i) {
    let t = new WeakMap(),
      e = null;
    function n(o) {
      if (o && o.isTexture) {
        let c = o.mapping,
          l = c === io || c === so,
          h = c === $i || c === qi;
        if (l || h) {
          let d = t.get(o),
            u = d !== void 0 ? d.texture.pmremVersion : 0;
          if (o.isRenderTargetTexture && o.pmremVersion !== u)
            return (
              e === null && (e = new Fr(i)),
              (d = l ? e.fromEquirectangular(o, d) : e.fromCubemap(o, d)),
              (d.texture.pmremVersion = o.pmremVersion),
              t.set(o, d),
              d.texture
            );
          if (d !== void 0) return d.texture;
          {
            let f = o.image;
            return (l && f && f.height > 0) || (h && f && s(f))
              ? (e === null && (e = new Fr(i)),
                (d = l ? e.fromEquirectangular(o) : e.fromCubemap(o)),
                (d.texture.pmremVersion = o.pmremVersion),
                t.set(o, d),
                o.addEventListener("dispose", r),
                d.texture)
              : null;
          }
        }
      }
      return o;
    }
    function s(o) {
      let c = 0,
        l = 6;
      for (let h = 0; h < l; h++) o[h] !== void 0 && c++;
      return c === l;
    }
    function r(o) {
      let c = o.target;
      c.removeEventListener("dispose", r);
      let l = t.get(c);
      l !== void 0 && (t.delete(c), l.dispose());
    }
    function a() {
      ((t = new WeakMap()), e !== null && (e.dispose(), (e = null)));
    }
    return { get: n, dispose: a };
  }
  function Om(i) {
    let t = {};
    function e(n) {
      if (t[n] !== void 0) return t[n];
      let s;
      switch (n) {
        case "WEBGL_depth_texture":
          s =
            i.getExtension("WEBGL_depth_texture") ||
            i.getExtension("MOZ_WEBGL_depth_texture") ||
            i.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          s =
            i.getExtension("EXT_texture_filter_anisotropic") ||
            i.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
            i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          s =
            i.getExtension("WEBGL_compressed_texture_s3tc") ||
            i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
            i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          s =
            i.getExtension("WEBGL_compressed_texture_pvrtc") ||
            i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          s = i.getExtension(n);
      }
      return ((t[n] = s), s);
    }
    return {
      has: function (n) {
        return e(n) !== null;
      },
      init: function () {
        (e("EXT_color_buffer_float"),
          e("WEBGL_clip_cull_distance"),
          e("OES_texture_float_linear"),
          e("EXT_color_buffer_half_float"),
          e("WEBGL_multisampled_render_to_texture"),
          e("WEBGL_render_shared_exponent"));
      },
      get: function (n) {
        let s = e(n);
        return (
          s === null &&
            ps("THREE.WebGLRenderer: " + n + " extension not supported."),
          s
        );
      },
    };
  }
  function Bm(i, t, e, n) {
    let s = {},
      r = new WeakMap();
    function a(d) {
      let u = d.target;
      u.index !== null && t.remove(u.index);
      for (let g in u.attributes) t.remove(u.attributes[g]);
      for (let g in u.morphAttributes) {
        let _ = u.morphAttributes[g];
        for (let m = 0, p = _.length; m < p; m++) t.remove(_[m]);
      }
      (u.removeEventListener("dispose", a), delete s[u.id]);
      let f = r.get(u);
      (f && (t.remove(f), r.delete(u)),
        n.releaseStatesOfGeometry(u),
        u.isInstancedBufferGeometry === !0 && delete u._maxInstanceCount,
        e.memory.geometries--);
    }
    function o(d, u) {
      return (
        s[u.id] === !0 ||
          (u.addEventListener("dispose", a),
          (s[u.id] = !0),
          e.memory.geometries++),
        u
      );
    }
    function c(d) {
      let u = d.attributes;
      for (let g in u) t.update(u[g], i.ARRAY_BUFFER);
      let f = d.morphAttributes;
      for (let g in f) {
        let _ = f[g];
        for (let m = 0, p = _.length; m < p; m++)
          t.update(_[m], i.ARRAY_BUFFER);
      }
    }
    function l(d) {
      let u = [],
        f = d.index,
        g = d.attributes.position,
        _ = 0;
      if (f !== null) {
        let E = f.array;
        _ = f.version;
        for (let b = 0, x = E.length; b < x; b += 3) {
          let C = E[b + 0],
            w = E[b + 1],
            A = E[b + 2];
          u.push(C, w, w, A, A, C);
        }
      } else if (g !== void 0) {
        let E = g.array;
        _ = g.version;
        for (let b = 0, x = E.length / 3 - 1; b < x; b += 3) {
          let C = b + 0,
            w = b + 1,
            A = b + 2;
          u.push(C, w, w, A, A, C);
        }
      } else return;
      let m = new (Fh(u) ? Dr : Lr)(u, 1);
      m.version = _;
      let p = r.get(d);
      (p && t.remove(p), r.set(d, m));
    }
    function h(d) {
      let u = r.get(d);
      if (u) {
        let f = d.index;
        f !== null && u.version < f.version && l(d);
      } else l(d);
      return r.get(d);
    }
    return { get: o, update: c, getWireframeAttribute: h };
  }
  function zm(i, t, e) {
    let n;
    function s(u) {
      n = u;
    }
    let r, a;
    function o(u) {
      ((r = u.type), (a = u.bytesPerElement));
    }
    function c(u, f) {
      (i.drawElements(n, f, r, u * a), e.update(f, n, 1));
    }
    function l(u, f, g) {
      g !== 0 &&
        (i.drawElementsInstanced(n, f, r, u * a, g), e.update(f, n, g));
    }
    function h(u, f, g) {
      if (g === 0) return;
      t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, u, 0, g);
      let m = 0;
      for (let p = 0; p < g; p++) m += f[p];
      e.update(m, n, 1);
    }
    function d(u, f, g, _) {
      if (g === 0) return;
      let m = t.get("WEBGL_multi_draw");
      if (m === null)
        for (let p = 0; p < u.length; p++) l(u[p] / a, f[p], _[p]);
      else {
        m.multiDrawElementsInstancedWEBGL(n, f, 0, r, u, 0, _, 0, g);
        let p = 0;
        for (let E = 0; E < g; E++) p += f[E] * _[E];
        e.update(p, n, 1);
      }
    }
    ((this.setMode = s),
      (this.setIndex = o),
      (this.render = c),
      (this.renderInstances = l),
      (this.renderMultiDraw = h),
      (this.renderMultiDrawInstances = d));
  }
  function km(i) {
    let t = { geometries: 0, textures: 0 },
      e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    function n(r, a, o) {
      switch ((e.calls++, a)) {
        case i.TRIANGLES:
          e.triangles += o * (r / 3);
          break;
        case i.LINES:
          e.lines += o * (r / 2);
          break;
        case i.LINE_STRIP:
          e.lines += o * (r - 1);
          break;
        case i.LINE_LOOP:
          e.lines += o * r;
          break;
        case i.POINTS:
          e.points += o * r;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", a);
          break;
      }
    }
    function s() {
      ((e.calls = 0), (e.triangles = 0), (e.points = 0), (e.lines = 0));
    }
    return {
      memory: t,
      render: e,
      programs: null,
      autoReset: !0,
      reset: s,
      update: n,
    };
  }
  function Hm(i, t, e) {
    let n = new WeakMap(),
      s = new qt();
    function r(a, o, c) {
      let l = a.morphTargetInfluences,
        h =
          o.morphAttributes.position ||
          o.morphAttributes.normal ||
          o.morphAttributes.color,
        d = h !== void 0 ? h.length : 0,
        u = n.get(o);
      if (u === void 0 || u.count !== d) {
        let S = function () {
          (A.dispose(), n.delete(o), o.removeEventListener("dispose", S));
        };
        u !== void 0 && u.texture.dispose();
        let f = o.morphAttributes.position !== void 0,
          g = o.morphAttributes.normal !== void 0,
          _ = o.morphAttributes.color !== void 0,
          m = o.morphAttributes.position || [],
          p = o.morphAttributes.normal || [],
          E = o.morphAttributes.color || [],
          b = 0;
        (f === !0 && (b = 1), g === !0 && (b = 2), _ === !0 && (b = 3));
        let x = o.attributes.position.count * b,
          C = 1;
        x > t.maxTextureSize &&
          ((C = Math.ceil(x / t.maxTextureSize)), (x = t.maxTextureSize));
        let w = new Float32Array(x * C * 4 * d),
          A = new Pr(w, x, C, d);
        ((A.type = fn), (A.needsUpdate = !0));
        let R = b * 4;
        for (let y = 0; y < d; y++) {
          let P = m[y],
            k = p[y],
            O = E[y],
            H = x * C * 4 * y;
          for (let J = 0; J < P.count; J++) {
            let W = J * R;
            (f === !0 &&
              (s.fromBufferAttribute(P, J),
              (w[H + W + 0] = s.x),
              (w[H + W + 1] = s.y),
              (w[H + W + 2] = s.z),
              (w[H + W + 3] = 0)),
              g === !0 &&
                (s.fromBufferAttribute(k, J),
                (w[H + W + 4] = s.x),
                (w[H + W + 5] = s.y),
                (w[H + W + 6] = s.z),
                (w[H + W + 7] = 0)),
              _ === !0 &&
                (s.fromBufferAttribute(O, J),
                (w[H + W + 8] = s.x),
                (w[H + W + 9] = s.y),
                (w[H + W + 10] = s.z),
                (w[H + W + 11] = O.itemSize === 4 ? s.w : 1)));
          }
        }
        ((u = { count: d, texture: A, size: new pt(x, C) }),
          n.set(o, u),
          o.addEventListener("dispose", S));
      }
      if (a.isInstancedMesh === !0 && a.morphTexture !== null)
        c.getUniforms().setValue(i, "morphTexture", a.morphTexture, e);
      else {
        let f = 0;
        for (let _ = 0; _ < l.length; _++) f += l[_];
        let g = o.morphTargetsRelative ? 1 : 1 - f;
        (c.getUniforms().setValue(i, "morphTargetBaseInfluence", g),
          c.getUniforms().setValue(i, "morphTargetInfluences", l));
      }
      (c.getUniforms().setValue(i, "morphTargetsTexture", u.texture, e),
        c.getUniforms().setValue(i, "morphTargetsTextureSize", u.size));
    }
    return { update: r };
  }
  function Vm(i, t, e, n) {
    let s = new WeakMap();
    function r(c) {
      let l = n.render.frame,
        h = c.geometry,
        d = t.get(c, h);
      if (
        (s.get(d) !== l && (t.update(d), s.set(d, l)),
        c.isInstancedMesh &&
          (c.hasEventListener("dispose", o) === !1 &&
            c.addEventListener("dispose", o),
          s.get(c) !== l &&
            (e.update(c.instanceMatrix, i.ARRAY_BUFFER),
            c.instanceColor !== null &&
              e.update(c.instanceColor, i.ARRAY_BUFFER),
            s.set(c, l))),
        c.isSkinnedMesh)
      ) {
        let u = c.skeleton;
        s.get(u) !== l && (u.update(), s.set(u, l));
      }
      return d;
    }
    function a() {
      s = new WeakMap();
    }
    function o(c) {
      let l = c.target;
      (l.removeEventListener("dispose", o),
        e.remove(l.instanceMatrix),
        l.instanceColor !== null && e.remove(l.instanceColor));
    }
    return { update: r, dispose: a };
  }
  var Or = class extends Re {
      constructor(t, e, n, s, r, a, o, c, l, h = Hi) {
        if (h !== Hi && h !== Zi)
          throw new Error(
            "DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat",
          );
        (n === void 0 && h === Hi && (n = fi),
          n === void 0 && h === Zi && (n = Yi),
          super(null, s, r, a, o, c, h, n, l),
          (this.isDepthTexture = !0),
          (this.image = { width: t, height: e }),
          (this.magFilter = o !== void 0 ? o : ze),
          (this.minFilter = c !== void 0 ? c : ze),
          (this.flipY = !1),
          (this.generateMipmaps = !1),
          (this.compareFunction = null));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.compareFunction = t.compareFunction),
          this
        );
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          this.compareFunction !== null &&
            (e.compareFunction = this.compareFunction),
          e
        );
      }
    },
    kh = new Re(),
    Zl = new Or(1, 1),
    Hh = new Pr(),
    Vh = new Oo(),
    Gh = new Nr(),
    Jl = [],
    Kl = [],
    jl = new Float32Array(16),
    Ql = new Float32Array(9),
    th = new Float32Array(4);
  function es(i, t, e) {
    let n = i[0];
    if (n <= 0 || n > 0) return i;
    let s = t * e,
      r = Jl[s];
    if ((r === void 0 && ((r = new Float32Array(s)), (Jl[s] = r)), t !== 0)) {
      n.toArray(r, 0);
      for (let a = 1, o = 0; a !== t; ++a) ((o += e), i[a].toArray(r, o));
    }
    return r;
  }
  function me(i, t) {
    if (i.length !== t.length) return !1;
    for (let e = 0, n = i.length; e < n; e++) if (i[e] !== t[e]) return !1;
    return !0;
  }
  function ge(i, t) {
    for (let e = 0, n = t.length; e < n; e++) i[e] = t[e];
  }
  function ta(i, t) {
    let e = Kl[t];
    e === void 0 && ((e = new Int32Array(t)), (Kl[t] = e));
    for (let n = 0; n !== t; ++n) e[n] = i.allocateTextureUnit();
    return e;
  }
  function Gm(i, t) {
    let e = this.cache;
    e[0] !== t && (i.uniform1f(this.addr, t), (e[0] = t));
  }
  function Wm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y) &&
        (i.uniform2f(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
      if (me(e, t)) return;
      (i.uniform2fv(this.addr, t), ge(e, t));
    }
  }
  function Xm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
        (i.uniform3f(this.addr, t.x, t.y, t.z),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z));
    else if (t.r !== void 0)
      (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) &&
        (i.uniform3f(this.addr, t.r, t.g, t.b),
        (e[0] = t.r),
        (e[1] = t.g),
        (e[2] = t.b));
    else {
      if (me(e, t)) return;
      (i.uniform3fv(this.addr, t), ge(e, t));
    }
  }
  function $m(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
        (i.uniform4f(this.addr, t.x, t.y, t.z, t.w),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z),
        (e[3] = t.w));
    else {
      if (me(e, t)) return;
      (i.uniform4fv(this.addr, t), ge(e, t));
    }
  }
  function qm(i, t) {
    let e = this.cache,
      n = t.elements;
    if (n === void 0) {
      if (me(e, t)) return;
      (i.uniformMatrix2fv(this.addr, !1, t), ge(e, t));
    } else {
      if (me(e, n)) return;
      (th.set(n), i.uniformMatrix2fv(this.addr, !1, th), ge(e, n));
    }
  }
  function Ym(i, t) {
    let e = this.cache,
      n = t.elements;
    if (n === void 0) {
      if (me(e, t)) return;
      (i.uniformMatrix3fv(this.addr, !1, t), ge(e, t));
    } else {
      if (me(e, n)) return;
      (Ql.set(n), i.uniformMatrix3fv(this.addr, !1, Ql), ge(e, n));
    }
  }
  function Zm(i, t) {
    let e = this.cache,
      n = t.elements;
    if (n === void 0) {
      if (me(e, t)) return;
      (i.uniformMatrix4fv(this.addr, !1, t), ge(e, t));
    } else {
      if (me(e, n)) return;
      (jl.set(n), i.uniformMatrix4fv(this.addr, !1, jl), ge(e, n));
    }
  }
  function Jm(i, t) {
    let e = this.cache;
    e[0] !== t && (i.uniform1i(this.addr, t), (e[0] = t));
  }
  function Km(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y) &&
        (i.uniform2i(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
      if (me(e, t)) return;
      (i.uniform2iv(this.addr, t), ge(e, t));
    }
  }
  function jm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
        (i.uniform3i(this.addr, t.x, t.y, t.z),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z));
    else {
      if (me(e, t)) return;
      (i.uniform3iv(this.addr, t), ge(e, t));
    }
  }
  function Qm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
        (i.uniform4i(this.addr, t.x, t.y, t.z, t.w),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z),
        (e[3] = t.w));
    else {
      if (me(e, t)) return;
      (i.uniform4iv(this.addr, t), ge(e, t));
    }
  }
  function t0(i, t) {
    let e = this.cache;
    e[0] !== t && (i.uniform1ui(this.addr, t), (e[0] = t));
  }
  function e0(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y) &&
        (i.uniform2ui(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
      if (me(e, t)) return;
      (i.uniform2uiv(this.addr, t), ge(e, t));
    }
  }
  function n0(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
        (i.uniform3ui(this.addr, t.x, t.y, t.z),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z));
    else {
      if (me(e, t)) return;
      (i.uniform3uiv(this.addr, t), ge(e, t));
    }
  }
  function i0(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
        (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z),
        (e[3] = t.w));
    else {
      if (me(e, t)) return;
      (i.uniform4uiv(this.addr, t), ge(e, t));
    }
  }
  function s0(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
    let r;
    (this.type === i.SAMPLER_2D_SHADOW
      ? ((Zl.compareFunction = Nh), (r = Zl))
      : (r = kh),
      e.setTexture2D(t || r, s));
  }
  function r0(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
      e.setTexture3D(t || Vh, s));
  }
  function a0(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
      e.setTextureCube(t || Gh, s));
  }
  function o0(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
      e.setTexture2DArray(t || Hh, s));
  }
  function c0(i) {
    switch (i) {
      case 5126:
        return Gm;
      case 35664:
        return Wm;
      case 35665:
        return Xm;
      case 35666:
        return $m;
      case 35674:
        return qm;
      case 35675:
        return Ym;
      case 35676:
        return Zm;
      case 5124:
      case 35670:
        return Jm;
      case 35667:
      case 35671:
        return Km;
      case 35668:
      case 35672:
        return jm;
      case 35669:
      case 35673:
        return Qm;
      case 5125:
        return t0;
      case 36294:
        return e0;
      case 36295:
        return n0;
      case 36296:
        return i0;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return s0;
      case 35679:
      case 36299:
      case 36307:
        return r0;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return a0;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return o0;
    }
  }
  function l0(i, t) {
    i.uniform1fv(this.addr, t);
  }
  function h0(i, t) {
    let e = es(t, this.size, 2);
    i.uniform2fv(this.addr, e);
  }
  function u0(i, t) {
    let e = es(t, this.size, 3);
    i.uniform3fv(this.addr, e);
  }
  function d0(i, t) {
    let e = es(t, this.size, 4);
    i.uniform4fv(this.addr, e);
  }
  function f0(i, t) {
    let e = es(t, this.size, 4);
    i.uniformMatrix2fv(this.addr, !1, e);
  }
  function p0(i, t) {
    let e = es(t, this.size, 9);
    i.uniformMatrix3fv(this.addr, !1, e);
  }
  function m0(i, t) {
    let e = es(t, this.size, 16);
    i.uniformMatrix4fv(this.addr, !1, e);
  }
  function g0(i, t) {
    i.uniform1iv(this.addr, t);
  }
  function _0(i, t) {
    i.uniform2iv(this.addr, t);
  }
  function x0(i, t) {
    i.uniform3iv(this.addr, t);
  }
  function v0(i, t) {
    i.uniform4iv(this.addr, t);
  }
  function y0(i, t) {
    i.uniform1uiv(this.addr, t);
  }
  function M0(i, t) {
    i.uniform2uiv(this.addr, t);
  }
  function b0(i, t) {
    i.uniform3uiv(this.addr, t);
  }
  function S0(i, t) {
    i.uniform4uiv(this.addr, t);
  }
  function E0(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = ta(e, s);
    me(n, r) || (i.uniform1iv(this.addr, r), ge(n, r));
    for (let a = 0; a !== s; ++a) e.setTexture2D(t[a] || kh, r[a]);
  }
  function w0(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = ta(e, s);
    me(n, r) || (i.uniform1iv(this.addr, r), ge(n, r));
    for (let a = 0; a !== s; ++a) e.setTexture3D(t[a] || Vh, r[a]);
  }
  function T0(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = ta(e, s);
    me(n, r) || (i.uniform1iv(this.addr, r), ge(n, r));
    for (let a = 0; a !== s; ++a) e.setTextureCube(t[a] || Gh, r[a]);
  }
  function A0(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = ta(e, s);
    me(n, r) || (i.uniform1iv(this.addr, r), ge(n, r));
    for (let a = 0; a !== s; ++a) e.setTexture2DArray(t[a] || Hh, r[a]);
  }
  function C0(i) {
    switch (i) {
      case 5126:
        return l0;
      case 35664:
        return h0;
      case 35665:
        return u0;
      case 35666:
        return d0;
      case 35674:
        return f0;
      case 35675:
        return p0;
      case 35676:
        return m0;
      case 5124:
      case 35670:
        return g0;
      case 35667:
      case 35671:
        return _0;
      case 35668:
      case 35672:
        return x0;
      case 35669:
      case 35673:
        return v0;
      case 5125:
        return y0;
      case 36294:
        return M0;
      case 36295:
        return b0;
      case 36296:
        return S0;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return E0;
      case 35679:
      case 36299:
      case 36307:
        return w0;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return T0;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return A0;
    }
  }
  var Ho = class {
      constructor(t, e, n) {
        ((this.id = t),
          (this.addr = n),
          (this.cache = []),
          (this.type = e.type),
          (this.setValue = c0(e.type)));
      }
    },
    Vo = class {
      constructor(t, e, n) {
        ((this.id = t),
          (this.addr = n),
          (this.cache = []),
          (this.type = e.type),
          (this.size = e.size),
          (this.setValue = C0(e.type)));
      }
    },
    Go = class {
      constructor(t) {
        ((this.id = t), (this.seq = []), (this.map = {}));
      }
      setValue(t, e, n) {
        let s = this.seq;
        for (let r = 0, a = s.length; r !== a; ++r) {
          let o = s[r];
          o.setValue(t, e[o.id], n);
        }
      }
    },
    Va = /(\w+)(\])?(\[|\.)?/g;
  function eh(i, t) {
    (i.seq.push(t), (i.map[t.id] = t));
  }
  function R0(i, t, e) {
    let n = i.name,
      s = n.length;
    for (Va.lastIndex = 0; ;) {
      let r = Va.exec(n),
        a = Va.lastIndex,
        o = r[1],
        c = r[2] === "]",
        l = r[3];
      if ((c && (o = o | 0), l === void 0 || (l === "[" && a + 2 === s))) {
        eh(e, l === void 0 ? new Ho(o, i, t) : new Vo(o, i, t));
        break;
      } else {
        let d = e.map[o];
        (d === void 0 && ((d = new Go(o)), eh(e, d)), (e = d));
      }
    }
  }
  var Gi = class {
    constructor(t, e) {
      ((this.seq = []), (this.map = {}));
      let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
      for (let s = 0; s < n; ++s) {
        let r = t.getActiveUniform(e, s),
          a = t.getUniformLocation(e, r.name);
        R0(r, a, this);
      }
    }
    setValue(t, e, n, s) {
      let r = this.map[e];
      r !== void 0 && r.setValue(t, n, s);
    }
    setOptional(t, e, n) {
      let s = e[n];
      s !== void 0 && this.setValue(t, n, s);
    }
    static upload(t, e, n, s) {
      for (let r = 0, a = e.length; r !== a; ++r) {
        let o = e[r],
          c = n[o.id];
        c.needsUpdate !== !1 && o.setValue(t, c.value, s);
      }
    }
    static seqWithValue(t, e) {
      let n = [];
      for (let s = 0, r = t.length; s !== r; ++s) {
        let a = t[s];
        a.id in e && n.push(a);
      }
      return n;
    }
  };
  function nh(i, t, e) {
    let n = i.createShader(t);
    return (i.shaderSource(n, e), i.compileShader(n), n);
  }
  var I0 = 37297,
    P0 = 0;
  function L0(i, t) {
    let e = i.split(`
`),
      n = [],
      s = Math.max(t - 6, 0),
      r = Math.min(t + 6, e.length);
    for (let a = s; a < r; a++) {
      let o = a + 1;
      n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
    }
    return n.join(`
`);
  }
  var ih = new Dt();
  function D0(i) {
    Gt._getMatrix(ih, Gt.workingColorSpace, i);
    let t = `mat3( ${ih.elements.map((e) => e.toFixed(4))} )`;
    switch (Gt.getTransfer(i)) {
      case Qr:
        return [t, "LinearTransferOETF"];
      case Kt:
        return [t, "sRGBTransferOETF"];
      default:
        return (
          console.warn("THREE.WebGLProgram: Unsupported color space: ", i),
          [t, "LinearTransferOETF"]
        );
    }
  }
  function sh(i, t, e) {
    let n = i.getShaderParameter(t, i.COMPILE_STATUS),
      s = i.getShaderInfoLog(t).trim();
    if (n && s === "") return "";
    let r = /ERROR: 0:(\d+)/.exec(s);
    if (r) {
      let a = parseInt(r[1]);
      return (
        e.toUpperCase() +
        `

` +
        s +
        `

` +
        L0(i.getShaderSource(t), a)
      );
    } else return s;
  }
  function U0(i, t) {
    let e = D0(t);
    return [
      `vec4 ${i}( vec4 value ) {`,
      `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
      "}",
    ].join(`
`);
  }
  function N0(i, t) {
    let e;
    switch (t) {
      case Xu:
        e = "Linear";
        break;
      case $u:
        e = "Reinhard";
        break;
      case qu:
        e = "Cineon";
        break;
      case Mc:
        e = "ACESFilmic";
        break;
      case Zu:
        e = "AgX";
        break;
      case Ju:
        e = "Neutral";
        break;
      case Yu:
        e = "Custom";
        break;
      default:
        (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t),
          (e = "Linear"));
    }
    return (
      "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }"
    );
  }
  var gr = new I();
  function F0() {
    Gt.getLuminanceCoefficients(gr);
    let i = gr.x.toFixed(4),
      t = gr.y.toFixed(4),
      e = gr.z.toFixed(4);
    return [
      "float luminance( const in vec3 rgb ) {",
      `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
      "	return dot( weights, rgb );",
      "}",
    ].join(`
`);
  }
  function O0(i) {
    return [
      i.extensionClipCullDistance
        ? "#extension GL_ANGLE_clip_cull_distance : require"
        : "",
      i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
    ].filter(ms).join(`
`);
  }
  function B0(i) {
    let t = [];
    for (let e in i) {
      let n = i[e];
      n !== !1 && t.push("#define " + e + " " + n);
    }
    return t.join(`
`);
  }
  function z0(i, t) {
    let e = {},
      n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
    for (let s = 0; s < n; s++) {
      let r = i.getActiveAttrib(t, s),
        a = r.name,
        o = 1;
      (r.type === i.FLOAT_MAT2 && (o = 2),
        r.type === i.FLOAT_MAT3 && (o = 3),
        r.type === i.FLOAT_MAT4 && (o = 4),
        (e[a] = {
          type: r.type,
          location: i.getAttribLocation(t, a),
          locationSize: o,
        }));
    }
    return e;
  }
  function ms(i) {
    return i !== "";
  }
  function rh(i, t) {
    let e =
      t.numSpotLightShadows +
      t.numSpotLightMaps -
      t.numSpotLightShadowsWithMaps;
    return i
      .replace(/NUM_DIR_LIGHTS/g, t.numDirLights)
      .replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights)
      .replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps)
      .replace(/NUM_SPOT_LIGHT_COORDS/g, e)
      .replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights)
      .replace(/NUM_POINT_LIGHTS/g, t.numPointLights)
      .replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights)
      .replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows)
      .replace(
        /NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,
        t.numSpotLightShadowsWithMaps,
      )
      .replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows)
      .replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
  }
  function ah(i, t) {
    return i
      .replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes)
      .replace(
        /UNION_CLIPPING_PLANES/g,
        t.numClippingPlanes - t.numClipIntersection,
      );
  }
  var k0 = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function Wo(i) {
    return i.replace(k0, V0);
  }
  var H0 = new Map();
  function V0(i, t) {
    let e = Nt[t];
    if (e === void 0) {
      let n = H0.get(t);
      if (n !== void 0)
        ((e = Nt[n]),
          console.warn(
            'THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',
            t,
            n,
          ));
      else throw new Error("Can not resolve #include <" + t + ">");
    }
    return Wo(e);
  }
  var G0 =
    /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function oh(i) {
    return i.replace(G0, W0);
  }
  function W0(i, t, e, n) {
    let s = "";
    for (let r = parseInt(t); r < parseInt(e); r++)
      s += n
        .replace(/\[\s*i\s*\]/g, "[ " + r + " ]")
        .replace(/UNROLLED_LOOP_INDEX/g, r);
    return s;
  }
  function ch(i) {
    let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
    return (
      i.precision === "highp"
        ? (t += `
#define HIGH_PRECISION`)
        : i.precision === "mediump"
          ? (t += `
#define MEDIUM_PRECISION`)
          : i.precision === "lowp" &&
            (t += `
#define LOW_PRECISION`),
      t
    );
  }
  function X0(i) {
    let t = "SHADOWMAP_TYPE_BASIC";
    return (
      i.shadowMapType === Eh
        ? (t = "SHADOWMAP_TYPE_PCF")
        : i.shadowMapType === Eu
          ? (t = "SHADOWMAP_TYPE_PCF_SOFT")
          : i.shadowMapType === Sn && (t = "SHADOWMAP_TYPE_VSM"),
      t
    );
  }
  function $0(i) {
    let t = "ENVMAP_TYPE_CUBE";
    if (i.envMap)
      switch (i.envMapMode) {
        case $i:
        case qi:
          t = "ENVMAP_TYPE_CUBE";
          break;
        case jr:
          t = "ENVMAP_TYPE_CUBE_UV";
          break;
      }
    return t;
  }
  function q0(i) {
    let t = "ENVMAP_MODE_REFLECTION";
    if (i.envMap)
      switch (i.envMapMode) {
        case qi:
          t = "ENVMAP_MODE_REFRACTION";
          break;
      }
    return t;
  }
  function Y0(i) {
    let t = "ENVMAP_BLENDING_NONE";
    if (i.envMap)
      switch (i.combine) {
        case yc:
          t = "ENVMAP_BLENDING_MULTIPLY";
          break;
        case Gu:
          t = "ENVMAP_BLENDING_MIX";
          break;
        case Wu:
          t = "ENVMAP_BLENDING_ADD";
          break;
      }
    return t;
  }
  function Z0(i) {
    let t = i.envMapCubeUVHeight;
    if (t === null) return null;
    let e = Math.log2(t) - 2,
      n = 1 / t;
    return {
      texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)),
      texelHeight: n,
      maxMip: e,
    };
  }
  function J0(i, t, e, n) {
    let s = i.getContext(),
      r = e.defines,
      a = e.vertexShader,
      o = e.fragmentShader,
      c = X0(e),
      l = $0(e),
      h = q0(e),
      d = Y0(e),
      u = Z0(e),
      f = O0(e),
      g = B0(r),
      _ = s.createProgram(),
      m,
      p,
      E = e.glslVersion
        ? "#version " +
          e.glslVersion +
          `
`
        : "";
    (e.isRawShaderMaterial
      ? ((m = [
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          g,
        ].filter(ms).join(`
`)),
        m.length > 0 &&
          (m += `
`),
        (p = [
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          g,
        ].filter(ms).join(`
`)),
        p.length > 0 &&
          (p += `
`))
      : ((m = [
          ch(e),
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          g,
          e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
          e.batching ? "#define USE_BATCHING" : "",
          e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
          e.instancing ? "#define USE_INSTANCING" : "",
          e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
          e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
          e.useFog && e.fog ? "#define USE_FOG" : "",
          e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
          e.map ? "#define USE_MAP" : "",
          e.envMap ? "#define USE_ENVMAP" : "",
          e.envMap ? "#define " + h : "",
          e.lightMap ? "#define USE_LIGHTMAP" : "",
          e.aoMap ? "#define USE_AOMAP" : "",
          e.bumpMap ? "#define USE_BUMPMAP" : "",
          e.normalMap ? "#define USE_NORMALMAP" : "",
          e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
          e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          e.anisotropy ? "#define USE_ANISOTROPY" : "",
          e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          e.iridescenceThicknessMap
            ? "#define USE_IRIDESCENCE_THICKNESSMAP"
            : "",
          e.specularMap ? "#define USE_SPECULARMAP" : "",
          e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          e.metalnessMap ? "#define USE_METALNESSMAP" : "",
          e.alphaMap ? "#define USE_ALPHAMAP" : "",
          e.alphaHash ? "#define USE_ALPHAHASH" : "",
          e.transmission ? "#define USE_TRANSMISSION" : "",
          e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          e.mapUv ? "#define MAP_UV " + e.mapUv : "",
          e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
          e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
          e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
          e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
          e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
          e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
          e.displacementMapUv
            ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv
            : "",
          e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
          e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
          e.anisotropyMapUv
            ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv
            : "",
          e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
          e.clearcoatNormalMapUv
            ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv
            : "",
          e.clearcoatRoughnessMapUv
            ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv
            : "",
          e.iridescenceMapUv
            ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv
            : "",
          e.iridescenceThicknessMapUv
            ? "#define IRIDESCENCE_THICKNESSMAP_UV " +
              e.iridescenceThicknessMapUv
            : "",
          e.sheenColorMapUv
            ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv
            : "",
          e.sheenRoughnessMapUv
            ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv
            : "",
          e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
          e.specularColorMapUv
            ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv
            : "",
          e.specularIntensityMapUv
            ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv
            : "",
          e.transmissionMapUv
            ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv
            : "",
          e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
          e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
          e.vertexColors ? "#define USE_COLOR" : "",
          e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          e.vertexUv1s ? "#define USE_UV1" : "",
          e.vertexUv2s ? "#define USE_UV2" : "",
          e.vertexUv3s ? "#define USE_UV3" : "",
          e.pointsUvs ? "#define USE_POINTS_UV" : "",
          e.flatShading ? "#define FLAT_SHADED" : "",
          e.skinning ? "#define USE_SKINNING" : "",
          e.morphTargets ? "#define USE_MORPHTARGETS" : "",
          e.morphNormals && e.flatShading === !1
            ? "#define USE_MORPHNORMALS"
            : "",
          e.morphColors ? "#define USE_MORPHCOLORS" : "",
          e.morphTargetsCount > 0
            ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride
            : "",
          e.morphTargetsCount > 0
            ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount
            : "",
          e.doubleSided ? "#define DOUBLE_SIDED" : "",
          e.flipSided ? "#define FLIP_SIDED" : "",
          e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          e.shadowMapEnabled ? "#define " + c : "",
          e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
          e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
          e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
          "uniform mat4 modelMatrix;",
          "uniform mat4 modelViewMatrix;",
          "uniform mat4 projectionMatrix;",
          "uniform mat4 viewMatrix;",
          "uniform mat3 normalMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          "#ifdef USE_INSTANCING",
          "	attribute mat4 instanceMatrix;",
          "#endif",
          "#ifdef USE_INSTANCING_COLOR",
          "	attribute vec3 instanceColor;",
          "#endif",
          "#ifdef USE_INSTANCING_MORPH",
          "	uniform sampler2D morphTexture;",
          "#endif",
          "attribute vec3 position;",
          "attribute vec3 normal;",
          "attribute vec2 uv;",
          "#ifdef USE_UV1",
          "	attribute vec2 uv1;",
          "#endif",
          "#ifdef USE_UV2",
          "	attribute vec2 uv2;",
          "#endif",
          "#ifdef USE_UV3",
          "	attribute vec2 uv3;",
          "#endif",
          "#ifdef USE_TANGENT",
          "	attribute vec4 tangent;",
          "#endif",
          "#if defined( USE_COLOR_ALPHA )",
          "	attribute vec4 color;",
          "#elif defined( USE_COLOR )",
          "	attribute vec3 color;",
          "#endif",
          "#ifdef USE_SKINNING",
          "	attribute vec4 skinIndex;",
          "	attribute vec4 skinWeight;",
          "#endif",
          `
`,
        ].filter(ms).join(`
`)),
        (p = [
          ch(e),
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          g,
          e.useFog && e.fog ? "#define USE_FOG" : "",
          e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
          e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
          e.map ? "#define USE_MAP" : "",
          e.matcap ? "#define USE_MATCAP" : "",
          e.envMap ? "#define USE_ENVMAP" : "",
          e.envMap ? "#define " + l : "",
          e.envMap ? "#define " + h : "",
          e.envMap ? "#define " + d : "",
          u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "",
          u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "",
          u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "",
          e.lightMap ? "#define USE_LIGHTMAP" : "",
          e.aoMap ? "#define USE_AOMAP" : "",
          e.bumpMap ? "#define USE_BUMPMAP" : "",
          e.normalMap ? "#define USE_NORMALMAP" : "",
          e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          e.anisotropy ? "#define USE_ANISOTROPY" : "",
          e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          e.clearcoat ? "#define USE_CLEARCOAT" : "",
          e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          e.dispersion ? "#define USE_DISPERSION" : "",
          e.iridescence ? "#define USE_IRIDESCENCE" : "",
          e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          e.iridescenceThicknessMap
            ? "#define USE_IRIDESCENCE_THICKNESSMAP"
            : "",
          e.specularMap ? "#define USE_SPECULARMAP" : "",
          e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          e.metalnessMap ? "#define USE_METALNESSMAP" : "",
          e.alphaMap ? "#define USE_ALPHAMAP" : "",
          e.alphaTest ? "#define USE_ALPHATEST" : "",
          e.alphaHash ? "#define USE_ALPHAHASH" : "",
          e.sheen ? "#define USE_SHEEN" : "",
          e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          e.transmission ? "#define USE_TRANSMISSION" : "",
          e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
          e.vertexColors || e.instancingColor || e.batchingColor
            ? "#define USE_COLOR"
            : "",
          e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          e.vertexUv1s ? "#define USE_UV1" : "",
          e.vertexUv2s ? "#define USE_UV2" : "",
          e.vertexUv3s ? "#define USE_UV3" : "",
          e.pointsUvs ? "#define USE_POINTS_UV" : "",
          e.gradientMap ? "#define USE_GRADIENTMAP" : "",
          e.flatShading ? "#define FLAT_SHADED" : "",
          e.doubleSided ? "#define DOUBLE_SIDED" : "",
          e.flipSided ? "#define FLIP_SIDED" : "",
          e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          e.shadowMapEnabled ? "#define " + c : "",
          e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
          e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
          e.decodeVideoTextureEmissive
            ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE"
            : "",
          e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
          e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
          "uniform mat4 viewMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          e.toneMapping !== Gn ? "#define TONE_MAPPING" : "",
          e.toneMapping !== Gn ? Nt.tonemapping_pars_fragment : "",
          e.toneMapping !== Gn ? N0("toneMapping", e.toneMapping) : "",
          e.dithering ? "#define DITHERING" : "",
          e.opaque ? "#define OPAQUE" : "",
          Nt.colorspace_pars_fragment,
          U0("linearToOutputTexel", e.outputColorSpace),
          F0(),
          e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
          `
`,
        ].filter(ms).join(`
`))),
      (a = Wo(a)),
      (a = rh(a, e)),
      (a = ah(a, e)),
      (o = Wo(o)),
      (o = rh(o, e)),
      (o = ah(o, e)),
      (a = oh(a)),
      (o = oh(o)),
      e.isRawShaderMaterial !== !0 &&
        ((E = `#version 300 es
`),
        (m =
          [
            f,
            "#define attribute in",
            "#define varying out",
            "#define texture2D texture",
          ].join(`
`) +
          `
` +
          m),
        (p =
          [
            "#define varying in",
            e.glslVersion === Ml
              ? ""
              : "layout(location = 0) out highp vec4 pc_fragColor;",
            e.glslVersion === Ml ? "" : "#define gl_FragColor pc_fragColor",
            "#define gl_FragDepthEXT gl_FragDepth",
            "#define texture2D texture",
            "#define textureCube texture",
            "#define texture2DProj textureProj",
            "#define texture2DLodEXT textureLod",
            "#define texture2DProjLodEXT textureProjLod",
            "#define textureCubeLodEXT textureLod",
            "#define texture2DGradEXT textureGrad",
            "#define texture2DProjGradEXT textureProjGrad",
            "#define textureCubeGradEXT textureGrad",
          ].join(`
`) +
          `
` +
          p)));
    let b = E + m + a,
      x = E + p + o,
      C = nh(s, s.VERTEX_SHADER, b),
      w = nh(s, s.FRAGMENT_SHADER, x);
    (s.attachShader(_, C),
      s.attachShader(_, w),
      e.index0AttributeName !== void 0
        ? s.bindAttribLocation(_, 0, e.index0AttributeName)
        : e.morphTargets === !0 && s.bindAttribLocation(_, 0, "position"),
      s.linkProgram(_));
    function A(P) {
      if (i.debug.checkShaderErrors) {
        let k = s.getProgramInfoLog(_).trim(),
          O = s.getShaderInfoLog(C).trim(),
          H = s.getShaderInfoLog(w).trim(),
          J = !0,
          W = !0;
        if (s.getProgramParameter(_, s.LINK_STATUS) === !1)
          if (((J = !1), typeof i.debug.onShaderError == "function"))
            i.debug.onShaderError(s, _, C, w);
          else {
            let tt = sh(s, C, "vertex"),
              G = sh(s, w, "fragment");
            console.error(
              "THREE.WebGLProgram: Shader Error " +
                s.getError() +
                " - VALIDATE_STATUS " +
                s.getProgramParameter(_, s.VALIDATE_STATUS) +
                `

Material Name: ` +
                P.name +
                `
Material Type: ` +
                P.type +
                `

Program Info Log: ` +
                k +
                `
` +
                tt +
                `
` +
                G,
            );
          }
        else
          k !== ""
            ? console.warn("THREE.WebGLProgram: Program Info Log:", k)
            : (O === "" || H === "") && (W = !1);
        W &&
          (P.diagnostics = {
            runnable: J,
            programLog: k,
            vertexShader: { log: O, prefix: m },
            fragmentShader: { log: H, prefix: p },
          });
      }
      (s.deleteShader(C),
        s.deleteShader(w),
        (R = new Gi(s, _)),
        (S = z0(s, _)));
    }
    let R;
    this.getUniforms = function () {
      return (R === void 0 && A(this), R);
    };
    let S;
    this.getAttributes = function () {
      return (S === void 0 && A(this), S);
    };
    let y = e.rendererExtensionParallelShaderCompile === !1;
    return (
      (this.isReady = function () {
        return (y === !1 && (y = s.getProgramParameter(_, I0)), y);
      }),
      (this.destroy = function () {
        (n.releaseStatesOfProgram(this),
          s.deleteProgram(_),
          (this.program = void 0));
      }),
      (this.type = e.shaderType),
      (this.name = e.shaderName),
      (this.id = P0++),
      (this.cacheKey = t),
      (this.usedTimes = 1),
      (this.program = _),
      (this.vertexShader = C),
      (this.fragmentShader = w),
      this
    );
  }
  var K0 = 0,
    Xo = class {
      constructor() {
        ((this.shaderCache = new Map()), (this.materialCache = new Map()));
      }
      update(t) {
        let e = t.vertexShader,
          n = t.fragmentShader,
          s = this._getShaderStage(e),
          r = this._getShaderStage(n),
          a = this._getShaderCacheForMaterial(t);
        return (
          a.has(s) === !1 && (a.add(s), s.usedTimes++),
          a.has(r) === !1 && (a.add(r), r.usedTimes++),
          this
        );
      }
      remove(t) {
        let e = this.materialCache.get(t);
        for (let n of e)
          (n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code));
        return (this.materialCache.delete(t), this);
      }
      getVertexShaderID(t) {
        return this._getShaderStage(t.vertexShader).id;
      }
      getFragmentShaderID(t) {
        return this._getShaderStage(t.fragmentShader).id;
      }
      dispose() {
        (this.shaderCache.clear(), this.materialCache.clear());
      }
      _getShaderCacheForMaterial(t) {
        let e = this.materialCache,
          n = e.get(t);
        return (n === void 0 && ((n = new Set()), e.set(t, n)), n);
      }
      _getShaderStage(t) {
        let e = this.shaderCache,
          n = e.get(t);
        return (n === void 0 && ((n = new $o(t)), e.set(t, n)), n);
      }
    },
    $o = class {
      constructor(t) {
        ((this.id = K0++), (this.code = t), (this.usedTimes = 0));
      }
    };
  function j0(i, t, e, n, s, r, a) {
    let o = new Es(),
      c = new Xo(),
      l = new Set(),
      h = [],
      d = s.logarithmicDepthBuffer,
      u = s.vertexTextures,
      f = s.precision,
      g = {
        MeshDepthMaterial: "depth",
        MeshDistanceMaterial: "distanceRGBA",
        MeshNormalMaterial: "normal",
        MeshBasicMaterial: "basic",
        MeshLambertMaterial: "lambert",
        MeshPhongMaterial: "phong",
        MeshToonMaterial: "toon",
        MeshStandardMaterial: "physical",
        MeshPhysicalMaterial: "physical",
        MeshMatcapMaterial: "matcap",
        LineBasicMaterial: "basic",
        LineDashedMaterial: "dashed",
        PointsMaterial: "points",
        ShadowMaterial: "shadow",
        SpriteMaterial: "sprite",
      };
    function _(S) {
      return (l.add(S), S === 0 ? "uv" : `uv${S}`);
    }
    function m(S, y, P, k, O) {
      let H = k.fog,
        J = O.geometry,
        W = S.isMeshStandardMaterial ? k.environment : null,
        tt = (S.isMeshStandardMaterial ? e : t).get(S.envMap || W),
        G = tt && tt.mapping === jr ? tt.image.height : null,
        st = g[S.type];
      S.precision !== null &&
        ((f = s.getMaxPrecision(S.precision)),
        f !== S.precision &&
          console.warn(
            "THREE.WebGLProgram.getParameters:",
            S.precision,
            "not supported, using",
            f,
            "instead.",
          ));
      let ht =
          J.morphAttributes.position ||
          J.morphAttributes.normal ||
          J.morphAttributes.color,
        Mt = ht !== void 0 ? ht.length : 0,
        Ft = 0;
      (J.morphAttributes.position !== void 0 && (Ft = 1),
        J.morphAttributes.normal !== void 0 && (Ft = 2),
        J.morphAttributes.color !== void 0 && (Ft = 3));
      let jt, q, et, xt;
      if (st) {
        let Zt = dn[st];
        ((jt = Zt.vertexShader), (q = Zt.fragmentShader));
      } else
        ((jt = S.vertexShader),
          (q = S.fragmentShader),
          c.update(S),
          (et = c.getVertexShaderID(S)),
          (xt = c.getFragmentShaderID(S)));
      let rt = i.getRenderTarget(),
        wt = i.state.buffers.depth.getReversed(),
        It = O.isInstancedMesh === !0,
        Ot = O.isBatchedMesh === !0,
        ae = !!S.map,
        Ht = !!S.matcap,
        le = !!tt,
        N = !!S.aoMap,
        We = !!S.lightMap,
        Bt = !!S.bumpMap,
        zt = !!S.normalMap,
        St = !!S.displacementMap,
        ne = !!S.emissiveMap,
        bt = !!S.metalnessMap,
        T = !!S.roughnessMap,
        v = S.anisotropy > 0,
        F = S.clearcoat > 0,
        Y = S.dispersion > 0,
        K = S.iridescence > 0,
        $ = S.sheen > 0,
        vt = S.transmission > 0,
        at = v && !!S.anisotropyMap,
        ut = F && !!S.clearcoatMap,
        Vt = F && !!S.clearcoatNormalMap,
        j = F && !!S.clearcoatRoughnessMap,
        dt = K && !!S.iridescenceMap,
        Et = K && !!S.iridescenceThicknessMap,
        Ct = $ && !!S.sheenColorMap,
        ft = $ && !!S.sheenRoughnessMap,
        kt = !!S.specularMap,
        Ut = !!S.specularColorMap,
        Qt = !!S.specularIntensityMap,
        L = vt && !!S.transmissionMap,
        it = vt && !!S.thicknessMap,
        V = !!S.gradientMap,
        Z = !!S.alphaMap,
        lt = S.alphaTest > 0,
        ot = !!S.alphaHash,
        Pt = !!S.extensions,
        oe = Gn;
      S.toneMapped &&
        (rt === null || rt.isXRRenderTarget === !0) &&
        (oe = i.toneMapping);
      let Me = {
        shaderID: st,
        shaderType: S.type,
        shaderName: S.name,
        vertexShader: jt,
        fragmentShader: q,
        defines: S.defines,
        customVertexShaderID: et,
        customFragmentShaderID: xt,
        isRawShaderMaterial: S.isRawShaderMaterial === !0,
        glslVersion: S.glslVersion,
        precision: f,
        batching: Ot,
        batchingColor: Ot && O._colorsTexture !== null,
        instancing: It,
        instancingColor: It && O.instanceColor !== null,
        instancingMorph: It && O.morphTexture !== null,
        supportsVertexTextures: u,
        outputColorSpace:
          rt === null
            ? i.outputColorSpace
            : rt.isXRRenderTarget === !0
              ? rt.texture.colorSpace
              : Qi,
        alphaToCoverage: !!S.alphaToCoverage,
        map: ae,
        matcap: Ht,
        envMap: le,
        envMapMode: le && tt.mapping,
        envMapCubeUVHeight: G,
        aoMap: N,
        lightMap: We,
        bumpMap: Bt,
        normalMap: zt,
        displacementMap: u && St,
        emissiveMap: ne,
        normalMapObjectSpace: zt && S.normalMapType === td,
        normalMapTangentSpace: zt && S.normalMapType === Rc,
        metalnessMap: bt,
        roughnessMap: T,
        anisotropy: v,
        anisotropyMap: at,
        clearcoat: F,
        clearcoatMap: ut,
        clearcoatNormalMap: Vt,
        clearcoatRoughnessMap: j,
        dispersion: Y,
        iridescence: K,
        iridescenceMap: dt,
        iridescenceThicknessMap: Et,
        sheen: $,
        sheenColorMap: Ct,
        sheenRoughnessMap: ft,
        specularMap: kt,
        specularColorMap: Ut,
        specularIntensityMap: Qt,
        transmission: vt,
        transmissionMap: L,
        thicknessMap: it,
        gradientMap: V,
        opaque:
          S.transparent === !1 && S.blending === ki && S.alphaToCoverage === !1,
        alphaMap: Z,
        alphaTest: lt,
        alphaHash: ot,
        combine: S.combine,
        mapUv: ae && _(S.map.channel),
        aoMapUv: N && _(S.aoMap.channel),
        lightMapUv: We && _(S.lightMap.channel),
        bumpMapUv: Bt && _(S.bumpMap.channel),
        normalMapUv: zt && _(S.normalMap.channel),
        displacementMapUv: St && _(S.displacementMap.channel),
        emissiveMapUv: ne && _(S.emissiveMap.channel),
        metalnessMapUv: bt && _(S.metalnessMap.channel),
        roughnessMapUv: T && _(S.roughnessMap.channel),
        anisotropyMapUv: at && _(S.anisotropyMap.channel),
        clearcoatMapUv: ut && _(S.clearcoatMap.channel),
        clearcoatNormalMapUv: Vt && _(S.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: j && _(S.clearcoatRoughnessMap.channel),
        iridescenceMapUv: dt && _(S.iridescenceMap.channel),
        iridescenceThicknessMapUv: Et && _(S.iridescenceThicknessMap.channel),
        sheenColorMapUv: Ct && _(S.sheenColorMap.channel),
        sheenRoughnessMapUv: ft && _(S.sheenRoughnessMap.channel),
        specularMapUv: kt && _(S.specularMap.channel),
        specularColorMapUv: Ut && _(S.specularColorMap.channel),
        specularIntensityMapUv: Qt && _(S.specularIntensityMap.channel),
        transmissionMapUv: L && _(S.transmissionMap.channel),
        thicknessMapUv: it && _(S.thicknessMap.channel),
        alphaMapUv: Z && _(S.alphaMap.channel),
        vertexTangents: !!J.attributes.tangent && (zt || v),
        vertexColors: S.vertexColors,
        vertexAlphas:
          S.vertexColors === !0 &&
          !!J.attributes.color &&
          J.attributes.color.itemSize === 4,
        pointsUvs: O.isPoints === !0 && !!J.attributes.uv && (ae || Z),
        fog: !!H,
        useFog: S.fog === !0,
        fogExp2: !!H && H.isFogExp2,
        flatShading: S.flatShading === !0,
        sizeAttenuation: S.sizeAttenuation === !0,
        logarithmicDepthBuffer: d,
        reverseDepthBuffer: wt,
        skinning: O.isSkinnedMesh === !0,
        morphTargets: J.morphAttributes.position !== void 0,
        morphNormals: J.morphAttributes.normal !== void 0,
        morphColors: J.morphAttributes.color !== void 0,
        morphTargetsCount: Mt,
        morphTextureStride: Ft,
        numDirLights: y.directional.length,
        numPointLights: y.point.length,
        numSpotLights: y.spot.length,
        numSpotLightMaps: y.spotLightMap.length,
        numRectAreaLights: y.rectArea.length,
        numHemiLights: y.hemi.length,
        numDirLightShadows: y.directionalShadowMap.length,
        numPointLightShadows: y.pointShadowMap.length,
        numSpotLightShadows: y.spotShadowMap.length,
        numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps,
        numLightProbes: y.numLightProbes,
        numClippingPlanes: a.numPlanes,
        numClipIntersection: a.numIntersection,
        dithering: S.dithering,
        shadowMapEnabled: i.shadowMap.enabled && P.length > 0,
        shadowMapType: i.shadowMap.type,
        toneMapping: oe,
        decodeVideoTexture:
          ae &&
          S.map.isVideoTexture === !0 &&
          Gt.getTransfer(S.map.colorSpace) === Kt,
        decodeVideoTextureEmissive:
          ne &&
          S.emissiveMap.isVideoTexture === !0 &&
          Gt.getTransfer(S.emissiveMap.colorSpace) === Kt,
        premultipliedAlpha: S.premultipliedAlpha,
        doubleSided: S.side === an,
        flipSided: S.side === Pe,
        useDepthPacking: S.depthPacking >= 0,
        depthPacking: S.depthPacking || 0,
        index0AttributeName: S.index0AttributeName,
        extensionClipCullDistance:
          Pt &&
          S.extensions.clipCullDistance === !0 &&
          n.has("WEBGL_clip_cull_distance"),
        extensionMultiDraw:
          ((Pt && S.extensions.multiDraw === !0) || Ot) &&
          n.has("WEBGL_multi_draw"),
        rendererExtensionParallelShaderCompile: n.has(
          "KHR_parallel_shader_compile",
        ),
        customProgramCacheKey: S.customProgramCacheKey(),
      };
      return (
        (Me.vertexUv1s = l.has(1)),
        (Me.vertexUv2s = l.has(2)),
        (Me.vertexUv3s = l.has(3)),
        l.clear(),
        Me
      );
    }
    function p(S) {
      let y = [];
      if (
        (S.shaderID
          ? y.push(S.shaderID)
          : (y.push(S.customVertexShaderID), y.push(S.customFragmentShaderID)),
        S.defines !== void 0)
      )
        for (let P in S.defines) (y.push(P), y.push(S.defines[P]));
      return (
        S.isRawShaderMaterial === !1 &&
          (E(y, S), b(y, S), y.push(i.outputColorSpace)),
        y.push(S.customProgramCacheKey),
        y.join()
      );
    }
    function E(S, y) {
      (S.push(y.precision),
        S.push(y.outputColorSpace),
        S.push(y.envMapMode),
        S.push(y.envMapCubeUVHeight),
        S.push(y.mapUv),
        S.push(y.alphaMapUv),
        S.push(y.lightMapUv),
        S.push(y.aoMapUv),
        S.push(y.bumpMapUv),
        S.push(y.normalMapUv),
        S.push(y.displacementMapUv),
        S.push(y.emissiveMapUv),
        S.push(y.metalnessMapUv),
        S.push(y.roughnessMapUv),
        S.push(y.anisotropyMapUv),
        S.push(y.clearcoatMapUv),
        S.push(y.clearcoatNormalMapUv),
        S.push(y.clearcoatRoughnessMapUv),
        S.push(y.iridescenceMapUv),
        S.push(y.iridescenceThicknessMapUv),
        S.push(y.sheenColorMapUv),
        S.push(y.sheenRoughnessMapUv),
        S.push(y.specularMapUv),
        S.push(y.specularColorMapUv),
        S.push(y.specularIntensityMapUv),
        S.push(y.transmissionMapUv),
        S.push(y.thicknessMapUv),
        S.push(y.combine),
        S.push(y.fogExp2),
        S.push(y.sizeAttenuation),
        S.push(y.morphTargetsCount),
        S.push(y.morphAttributeCount),
        S.push(y.numDirLights),
        S.push(y.numPointLights),
        S.push(y.numSpotLights),
        S.push(y.numSpotLightMaps),
        S.push(y.numHemiLights),
        S.push(y.numRectAreaLights),
        S.push(y.numDirLightShadows),
        S.push(y.numPointLightShadows),
        S.push(y.numSpotLightShadows),
        S.push(y.numSpotLightShadowsWithMaps),
        S.push(y.numLightProbes),
        S.push(y.shadowMapType),
        S.push(y.toneMapping),
        S.push(y.numClippingPlanes),
        S.push(y.numClipIntersection),
        S.push(y.depthPacking));
    }
    function b(S, y) {
      (o.disableAll(),
        y.supportsVertexTextures && o.enable(0),
        y.instancing && o.enable(1),
        y.instancingColor && o.enable(2),
        y.instancingMorph && o.enable(3),
        y.matcap && o.enable(4),
        y.envMap && o.enable(5),
        y.normalMapObjectSpace && o.enable(6),
        y.normalMapTangentSpace && o.enable(7),
        y.clearcoat && o.enable(8),
        y.iridescence && o.enable(9),
        y.alphaTest && o.enable(10),
        y.vertexColors && o.enable(11),
        y.vertexAlphas && o.enable(12),
        y.vertexUv1s && o.enable(13),
        y.vertexUv2s && o.enable(14),
        y.vertexUv3s && o.enable(15),
        y.vertexTangents && o.enable(16),
        y.anisotropy && o.enable(17),
        y.alphaHash && o.enable(18),
        y.batching && o.enable(19),
        y.dispersion && o.enable(20),
        y.batchingColor && o.enable(21),
        S.push(o.mask),
        o.disableAll(),
        y.fog && o.enable(0),
        y.useFog && o.enable(1),
        y.flatShading && o.enable(2),
        y.logarithmicDepthBuffer && o.enable(3),
        y.reverseDepthBuffer && o.enable(4),
        y.skinning && o.enable(5),
        y.morphTargets && o.enable(6),
        y.morphNormals && o.enable(7),
        y.morphColors && o.enable(8),
        y.premultipliedAlpha && o.enable(9),
        y.shadowMapEnabled && o.enable(10),
        y.doubleSided && o.enable(11),
        y.flipSided && o.enable(12),
        y.useDepthPacking && o.enable(13),
        y.dithering && o.enable(14),
        y.transmission && o.enable(15),
        y.sheen && o.enable(16),
        y.opaque && o.enable(17),
        y.pointsUvs && o.enable(18),
        y.decodeVideoTexture && o.enable(19),
        y.decodeVideoTextureEmissive && o.enable(20),
        y.alphaToCoverage && o.enable(21),
        S.push(o.mask));
    }
    function x(S) {
      let y = g[S.type],
        P;
      if (y) {
        let k = dn[y];
        P = Hd.clone(k.uniforms);
      } else P = S.uniforms;
      return P;
    }
    function C(S, y) {
      let P;
      for (let k = 0, O = h.length; k < O; k++) {
        let H = h[k];
        if (H.cacheKey === y) {
          ((P = H), ++P.usedTimes);
          break;
        }
      }
      return (P === void 0 && ((P = new J0(i, y, S, r)), h.push(P)), P);
    }
    function w(S) {
      if (--S.usedTimes === 0) {
        let y = h.indexOf(S);
        ((h[y] = h[h.length - 1]), h.pop(), S.destroy());
      }
    }
    function A(S) {
      c.remove(S);
    }
    function R() {
      c.dispose();
    }
    return {
      getParameters: m,
      getProgramCacheKey: p,
      getUniforms: x,
      acquireProgram: C,
      releaseProgram: w,
      releaseShaderCache: A,
      programs: h,
      dispose: R,
    };
  }
  function Q0() {
    let i = new WeakMap();
    function t(a) {
      return i.has(a);
    }
    function e(a) {
      let o = i.get(a);
      return (o === void 0 && ((o = {}), i.set(a, o)), o);
    }
    function n(a) {
      i.delete(a);
    }
    function s(a, o, c) {
      i.get(a)[o] = c;
    }
    function r() {
      i = new WeakMap();
    }
    return { has: t, get: e, remove: n, update: s, dispose: r };
  }
  function tg(i, t) {
    return i.groupOrder !== t.groupOrder
      ? i.groupOrder - t.groupOrder
      : i.renderOrder !== t.renderOrder
        ? i.renderOrder - t.renderOrder
        : i.material.id !== t.material.id
          ? i.material.id - t.material.id
          : i.z !== t.z
            ? i.z - t.z
            : i.id - t.id;
  }
  function lh(i, t) {
    return i.groupOrder !== t.groupOrder
      ? i.groupOrder - t.groupOrder
      : i.renderOrder !== t.renderOrder
        ? i.renderOrder - t.renderOrder
        : i.z !== t.z
          ? t.z - i.z
          : i.id - t.id;
  }
  function hh() {
    let i = [],
      t = 0,
      e = [],
      n = [],
      s = [];
    function r() {
      ((t = 0), (e.length = 0), (n.length = 0), (s.length = 0));
    }
    function a(d, u, f, g, _, m) {
      let p = i[t];
      return (
        p === void 0
          ? ((p = {
              id: d.id,
              object: d,
              geometry: u,
              material: f,
              groupOrder: g,
              renderOrder: d.renderOrder,
              z: _,
              group: m,
            }),
            (i[t] = p))
          : ((p.id = d.id),
            (p.object = d),
            (p.geometry = u),
            (p.material = f),
            (p.groupOrder = g),
            (p.renderOrder = d.renderOrder),
            (p.z = _),
            (p.group = m)),
        t++,
        p
      );
    }
    function o(d, u, f, g, _, m) {
      let p = a(d, u, f, g, _, m);
      f.transmission > 0
        ? n.push(p)
        : f.transparent === !0
          ? s.push(p)
          : e.push(p);
    }
    function c(d, u, f, g, _, m) {
      let p = a(d, u, f, g, _, m);
      f.transmission > 0
        ? n.unshift(p)
        : f.transparent === !0
          ? s.unshift(p)
          : e.unshift(p);
    }
    function l(d, u) {
      (e.length > 1 && e.sort(d || tg),
        n.length > 1 && n.sort(u || lh),
        s.length > 1 && s.sort(u || lh));
    }
    function h() {
      for (let d = t, u = i.length; d < u; d++) {
        let f = i[d];
        if (f.id === null) break;
        ((f.id = null),
          (f.object = null),
          (f.geometry = null),
          (f.material = null),
          (f.group = null));
      }
    }
    return {
      opaque: e,
      transmissive: n,
      transparent: s,
      init: r,
      push: o,
      unshift: c,
      finish: h,
      sort: l,
    };
  }
  function eg() {
    let i = new WeakMap();
    function t(n, s) {
      let r = i.get(n),
        a;
      return (
        r === void 0
          ? ((a = new hh()), i.set(n, [a]))
          : s >= r.length
            ? ((a = new hh()), r.push(a))
            : (a = r[s]),
        a
      );
    }
    function e() {
      i = new WeakMap();
    }
    return { get: t, dispose: e };
  }
  function ng() {
    let i = {};
    return {
      get: function (t) {
        if (i[t.id] !== void 0) return i[t.id];
        let e;
        switch (t.type) {
          case "DirectionalLight":
            e = { direction: new I(), color: new Tt() };
            break;
          case "SpotLight":
            e = {
              position: new I(),
              direction: new I(),
              color: new Tt(),
              distance: 0,
              coneCos: 0,
              penumbraCos: 0,
              decay: 0,
            };
            break;
          case "PointLight":
            e = { position: new I(), color: new Tt(), distance: 0, decay: 0 };
            break;
          case "HemisphereLight":
            e = {
              direction: new I(),
              skyColor: new Tt(),
              groundColor: new Tt(),
            };
            break;
          case "RectAreaLight":
            e = {
              color: new Tt(),
              position: new I(),
              halfWidth: new I(),
              halfHeight: new I(),
            };
            break;
        }
        return ((i[t.id] = e), e);
      },
    };
  }
  function ig() {
    let i = {};
    return {
      get: function (t) {
        if (i[t.id] !== void 0) return i[t.id];
        let e;
        switch (t.type) {
          case "DirectionalLight":
            e = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new pt(),
            };
            break;
          case "SpotLight":
            e = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new pt(),
            };
            break;
          case "PointLight":
            e = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new pt(),
              shadowCameraNear: 1,
              shadowCameraFar: 1e3,
            };
            break;
        }
        return ((i[t.id] = e), e);
      },
    };
  }
  var sg = 0;
  function rg(i, t) {
    return (
      (t.castShadow ? 2 : 0) -
      (i.castShadow ? 2 : 0) +
      (t.map ? 1 : 0) -
      (i.map ? 1 : 0)
    );
  }
  function ag(i) {
    let t = new ng(),
      e = ig(),
      n = {
        version: 0,
        hash: {
          directionalLength: -1,
          pointLength: -1,
          spotLength: -1,
          rectAreaLength: -1,
          hemiLength: -1,
          numDirectionalShadows: -1,
          numPointShadows: -1,
          numSpotShadows: -1,
          numSpotMaps: -1,
          numLightProbes: -1,
        },
        ambient: [0, 0, 0],
        probe: [],
        directional: [],
        directionalShadow: [],
        directionalShadowMap: [],
        directionalShadowMatrix: [],
        spot: [],
        spotLightMap: [],
        spotShadow: [],
        spotShadowMap: [],
        spotLightMatrix: [],
        rectArea: [],
        rectAreaLTC1: null,
        rectAreaLTC2: null,
        point: [],
        pointShadow: [],
        pointShadowMap: [],
        pointShadowMatrix: [],
        hemi: [],
        numSpotLightShadowsWithMaps: 0,
        numLightProbes: 0,
      };
    for (let l = 0; l < 9; l++) n.probe.push(new I());
    let s = new I(),
      r = new Yt(),
      a = new Yt();
    function o(l) {
      let h = 0,
        d = 0,
        u = 0;
      for (let S = 0; S < 9; S++) n.probe[S].set(0, 0, 0);
      let f = 0,
        g = 0,
        _ = 0,
        m = 0,
        p = 0,
        E = 0,
        b = 0,
        x = 0,
        C = 0,
        w = 0,
        A = 0;
      l.sort(rg);
      for (let S = 0, y = l.length; S < y; S++) {
        let P = l[S],
          k = P.color,
          O = P.intensity,
          H = P.distance,
          J = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
        if (P.isAmbientLight) ((h += k.r * O), (d += k.g * O), (u += k.b * O));
        else if (P.isLightProbe) {
          for (let W = 0; W < 9; W++)
            n.probe[W].addScaledVector(P.sh.coefficients[W], O);
          A++;
        } else if (P.isDirectionalLight) {
          let W = t.get(P);
          if (
            (W.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow)
          ) {
            let tt = P.shadow,
              G = e.get(P);
            ((G.shadowIntensity = tt.intensity),
              (G.shadowBias = tt.bias),
              (G.shadowNormalBias = tt.normalBias),
              (G.shadowRadius = tt.radius),
              (G.shadowMapSize = tt.mapSize),
              (n.directionalShadow[f] = G),
              (n.directionalShadowMap[f] = J),
              (n.directionalShadowMatrix[f] = P.shadow.matrix),
              E++);
          }
          ((n.directional[f] = W), f++);
        } else if (P.isSpotLight) {
          let W = t.get(P);
          (W.position.setFromMatrixPosition(P.matrixWorld),
            W.color.copy(k).multiplyScalar(O),
            (W.distance = H),
            (W.coneCos = Math.cos(P.angle)),
            (W.penumbraCos = Math.cos(P.angle * (1 - P.penumbra))),
            (W.decay = P.decay),
            (n.spot[_] = W));
          let tt = P.shadow;
          if (
            (P.map &&
              ((n.spotLightMap[C] = P.map),
              C++,
              tt.updateMatrices(P),
              P.castShadow && w++),
            (n.spotLightMatrix[_] = tt.matrix),
            P.castShadow)
          ) {
            let G = e.get(P);
            ((G.shadowIntensity = tt.intensity),
              (G.shadowBias = tt.bias),
              (G.shadowNormalBias = tt.normalBias),
              (G.shadowRadius = tt.radius),
              (G.shadowMapSize = tt.mapSize),
              (n.spotShadow[_] = G),
              (n.spotShadowMap[_] = J),
              x++);
          }
          _++;
        } else if (P.isRectAreaLight) {
          let W = t.get(P);
          (W.color.copy(k).multiplyScalar(O),
            W.halfWidth.set(P.width * 0.5, 0, 0),
            W.halfHeight.set(0, P.height * 0.5, 0),
            (n.rectArea[m] = W),
            m++);
        } else if (P.isPointLight) {
          let W = t.get(P);
          if (
            (W.color.copy(P.color).multiplyScalar(P.intensity),
            (W.distance = P.distance),
            (W.decay = P.decay),
            P.castShadow)
          ) {
            let tt = P.shadow,
              G = e.get(P);
            ((G.shadowIntensity = tt.intensity),
              (G.shadowBias = tt.bias),
              (G.shadowNormalBias = tt.normalBias),
              (G.shadowRadius = tt.radius),
              (G.shadowMapSize = tt.mapSize),
              (G.shadowCameraNear = tt.camera.near),
              (G.shadowCameraFar = tt.camera.far),
              (n.pointShadow[g] = G),
              (n.pointShadowMap[g] = J),
              (n.pointShadowMatrix[g] = P.shadow.matrix),
              b++);
          }
          ((n.point[g] = W), g++);
        } else if (P.isHemisphereLight) {
          let W = t.get(P);
          (W.skyColor.copy(P.color).multiplyScalar(O),
            W.groundColor.copy(P.groundColor).multiplyScalar(O),
            (n.hemi[p] = W),
            p++);
        }
      }
      (m > 0 &&
        (i.has("OES_texture_float_linear") === !0
          ? ((n.rectAreaLTC1 = nt.LTC_FLOAT_1),
            (n.rectAreaLTC2 = nt.LTC_FLOAT_2))
          : ((n.rectAreaLTC1 = nt.LTC_HALF_1),
            (n.rectAreaLTC2 = nt.LTC_HALF_2))),
        (n.ambient[0] = h),
        (n.ambient[1] = d),
        (n.ambient[2] = u));
      let R = n.hash;
      (R.directionalLength !== f ||
        R.pointLength !== g ||
        R.spotLength !== _ ||
        R.rectAreaLength !== m ||
        R.hemiLength !== p ||
        R.numDirectionalShadows !== E ||
        R.numPointShadows !== b ||
        R.numSpotShadows !== x ||
        R.numSpotMaps !== C ||
        R.numLightProbes !== A) &&
        ((n.directional.length = f),
        (n.spot.length = _),
        (n.rectArea.length = m),
        (n.point.length = g),
        (n.hemi.length = p),
        (n.directionalShadow.length = E),
        (n.directionalShadowMap.length = E),
        (n.pointShadow.length = b),
        (n.pointShadowMap.length = b),
        (n.spotShadow.length = x),
        (n.spotShadowMap.length = x),
        (n.directionalShadowMatrix.length = E),
        (n.pointShadowMatrix.length = b),
        (n.spotLightMatrix.length = x + C - w),
        (n.spotLightMap.length = C),
        (n.numSpotLightShadowsWithMaps = w),
        (n.numLightProbes = A),
        (R.directionalLength = f),
        (R.pointLength = g),
        (R.spotLength = _),
        (R.rectAreaLength = m),
        (R.hemiLength = p),
        (R.numDirectionalShadows = E),
        (R.numPointShadows = b),
        (R.numSpotShadows = x),
        (R.numSpotMaps = C),
        (R.numLightProbes = A),
        (n.version = sg++));
    }
    function c(l, h) {
      let d = 0,
        u = 0,
        f = 0,
        g = 0,
        _ = 0,
        m = h.matrixWorldInverse;
      for (let p = 0, E = l.length; p < E; p++) {
        let b = l[p];
        if (b.isDirectionalLight) {
          let x = n.directional[d];
          (x.direction.setFromMatrixPosition(b.matrixWorld),
            s.setFromMatrixPosition(b.target.matrixWorld),
            x.direction.sub(s),
            x.direction.transformDirection(m),
            d++);
        } else if (b.isSpotLight) {
          let x = n.spot[f];
          (x.position.setFromMatrixPosition(b.matrixWorld),
            x.position.applyMatrix4(m),
            x.direction.setFromMatrixPosition(b.matrixWorld),
            s.setFromMatrixPosition(b.target.matrixWorld),
            x.direction.sub(s),
            x.direction.transformDirection(m),
            f++);
        } else if (b.isRectAreaLight) {
          let x = n.rectArea[g];
          (x.position.setFromMatrixPosition(b.matrixWorld),
            x.position.applyMatrix4(m),
            a.identity(),
            r.copy(b.matrixWorld),
            r.premultiply(m),
            a.extractRotation(r),
            x.halfWidth.set(b.width * 0.5, 0, 0),
            x.halfHeight.set(0, b.height * 0.5, 0),
            x.halfWidth.applyMatrix4(a),
            x.halfHeight.applyMatrix4(a),
            g++);
        } else if (b.isPointLight) {
          let x = n.point[u];
          (x.position.setFromMatrixPosition(b.matrixWorld),
            x.position.applyMatrix4(m),
            u++);
        } else if (b.isHemisphereLight) {
          let x = n.hemi[_];
          (x.direction.setFromMatrixPosition(b.matrixWorld),
            x.direction.transformDirection(m),
            _++);
        }
      }
    }
    return { setup: o, setupView: c, state: n };
  }
  function uh(i) {
    let t = new ag(i),
      e = [],
      n = [];
    function s(h) {
      ((l.camera = h), (e.length = 0), (n.length = 0));
    }
    function r(h) {
      e.push(h);
    }
    function a(h) {
      n.push(h);
    }
    function o() {
      t.setup(e);
    }
    function c(h) {
      t.setupView(e, h);
    }
    let l = {
      lightsArray: e,
      shadowsArray: n,
      camera: null,
      lights: t,
      transmissionRenderTarget: {},
    };
    return {
      init: s,
      state: l,
      setupLights: o,
      setupLightsView: c,
      pushLight: r,
      pushShadow: a,
    };
  }
  function og(i) {
    let t = new WeakMap();
    function e(s, r = 0) {
      let a = t.get(s),
        o;
      return (
        a === void 0
          ? ((o = new uh(i)), t.set(s, [o]))
          : r >= a.length
            ? ((o = new uh(i)), a.push(o))
            : (o = a[r]),
        o
      );
    }
    function n() {
      t = new WeakMap();
    }
    return { get: e, dispose: n };
  }
  var qo = class extends In {
      static get type() {
        return "MeshDepthMaterial";
      }
      constructor(t) {
        (super(),
          (this.isMeshDepthMaterial = !0),
          (this.depthPacking = ju),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.depthPacking = t.depthPacking),
          (this.map = t.map),
          (this.alphaMap = t.alphaMap),
          (this.displacementMap = t.displacementMap),
          (this.displacementScale = t.displacementScale),
          (this.displacementBias = t.displacementBias),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          this
        );
      }
    },
    Yo = class extends In {
      static get type() {
        return "MeshDistanceMaterial";
      }
      constructor(t) {
        (super(),
          (this.isMeshDistanceMaterial = !0),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.map = t.map),
          (this.alphaMap = t.alphaMap),
          (this.displacementMap = t.displacementMap),
          (this.displacementScale = t.displacementScale),
          (this.displacementBias = t.displacementBias),
          this
        );
      }
    },
    cg = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
    lg = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
  function hg(i, t, e) {
    let n = new ws(),
      s = new pt(),
      r = new pt(),
      a = new qt(),
      o = new qo({ depthPacking: Qu }),
      c = new Yo(),
      l = {},
      h = e.maxTextureSize,
      d = { [Wn]: Pe, [Pe]: Wn, [an]: an },
      u = new Ze({
        defines: { VSM_SAMPLES: 8 },
        uniforms: {
          shadow_pass: { value: null },
          resolution: { value: new pt() },
          radius: { value: 4 },
        },
        vertexShader: cg,
        fragmentShader: lg,
      }),
      f = u.clone();
    f.defines.HORIZONTAL_PASS = 1;
    let g = new we();
    g.setAttribute(
      "position",
      new ve(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3),
    );
    let _ = new ye(g, u),
      m = this;
    ((this.enabled = !1),
      (this.autoUpdate = !0),
      (this.needsUpdate = !1),
      (this.type = Eh));
    let p = this.type;
    this.render = function (w, A, R) {
      if (
        m.enabled === !1 ||
        (m.autoUpdate === !1 && m.needsUpdate === !1) ||
        w.length === 0
      )
        return;
      let S = i.getRenderTarget(),
        y = i.getActiveCubeFace(),
        P = i.getActiveMipmapLevel(),
        k = i.state;
      (k.setBlending(Vn),
        k.buffers.color.setClear(1, 1, 1, 1),
        k.buffers.depth.setTest(!0),
        k.setScissorTest(!1));
      let O = p !== Sn && this.type === Sn,
        H = p === Sn && this.type !== Sn;
      for (let J = 0, W = w.length; J < W; J++) {
        let tt = w[J],
          G = tt.shadow;
        if (G === void 0) {
          console.warn("THREE.WebGLShadowMap:", tt, "has no shadow.");
          continue;
        }
        if (G.autoUpdate === !1 && G.needsUpdate === !1) continue;
        s.copy(G.mapSize);
        let st = G.getFrameExtents();
        if (
          (s.multiply(st),
          r.copy(G.mapSize),
          (s.x > h || s.y > h) &&
            (s.x > h &&
              ((r.x = Math.floor(h / st.x)),
              (s.x = r.x * st.x),
              (G.mapSize.x = r.x)),
            s.y > h &&
              ((r.y = Math.floor(h / st.y)),
              (s.y = r.y * st.y),
              (G.mapSize.y = r.y))),
          G.map === null || O === !0 || H === !0)
        ) {
          let Mt = this.type !== Sn ? { minFilter: ze, magFilter: ze } : {};
          (G.map !== null && G.map.dispose(),
            (G.map = new Cn(s.x, s.y, Mt)),
            (G.map.texture.name = tt.name + ".shadowMap"),
            G.camera.updateProjectionMatrix());
        }
        (i.setRenderTarget(G.map), i.clear());
        let ht = G.getViewportCount();
        for (let Mt = 0; Mt < ht; Mt++) {
          let Ft = G.getViewport(Mt);
          (a.set(r.x * Ft.x, r.y * Ft.y, r.x * Ft.z, r.y * Ft.w),
            k.viewport(a),
            G.updateMatrices(tt, Mt),
            (n = G.getFrustum()),
            x(A, R, G.camera, tt, this.type));
        }
        (G.isPointLightShadow !== !0 && this.type === Sn && E(G, R),
          (G.needsUpdate = !1));
      }
      ((p = this.type), (m.needsUpdate = !1), i.setRenderTarget(S, y, P));
    };
    function E(w, A) {
      let R = t.update(_);
      (u.defines.VSM_SAMPLES !== w.blurSamples &&
        ((u.defines.VSM_SAMPLES = w.blurSamples),
        (f.defines.VSM_SAMPLES = w.blurSamples),
        (u.needsUpdate = !0),
        (f.needsUpdate = !0)),
        w.mapPass === null && (w.mapPass = new Cn(s.x, s.y)),
        (u.uniforms.shadow_pass.value = w.map.texture),
        (u.uniforms.resolution.value = w.mapSize),
        (u.uniforms.radius.value = w.radius),
        i.setRenderTarget(w.mapPass),
        i.clear(),
        i.renderBufferDirect(A, null, R, u, _, null),
        (f.uniforms.shadow_pass.value = w.mapPass.texture),
        (f.uniforms.resolution.value = w.mapSize),
        (f.uniforms.radius.value = w.radius),
        i.setRenderTarget(w.map),
        i.clear(),
        i.renderBufferDirect(A, null, R, f, _, null));
    }
    function b(w, A, R, S) {
      let y = null,
        P =
          R.isPointLight === !0
            ? w.customDistanceMaterial
            : w.customDepthMaterial;
      if (P !== void 0) y = P;
      else if (
        ((y = R.isPointLight === !0 ? c : o),
        (i.localClippingEnabled &&
          A.clipShadows === !0 &&
          Array.isArray(A.clippingPlanes) &&
          A.clippingPlanes.length !== 0) ||
          (A.displacementMap && A.displacementScale !== 0) ||
          (A.alphaMap && A.alphaTest > 0) ||
          (A.map && A.alphaTest > 0))
      ) {
        let k = y.uuid,
          O = A.uuid,
          H = l[k];
        H === void 0 && ((H = {}), (l[k] = H));
        let J = H[O];
        (J === void 0 &&
          ((J = y.clone()), (H[O] = J), A.addEventListener("dispose", C)),
          (y = J));
      }
      if (
        ((y.visible = A.visible),
        (y.wireframe = A.wireframe),
        S === Sn
          ? (y.side = A.shadowSide !== null ? A.shadowSide : A.side)
          : (y.side = A.shadowSide !== null ? A.shadowSide : d[A.side]),
        (y.alphaMap = A.alphaMap),
        (y.alphaTest = A.alphaTest),
        (y.map = A.map),
        (y.clipShadows = A.clipShadows),
        (y.clippingPlanes = A.clippingPlanes),
        (y.clipIntersection = A.clipIntersection),
        (y.displacementMap = A.displacementMap),
        (y.displacementScale = A.displacementScale),
        (y.displacementBias = A.displacementBias),
        (y.wireframeLinewidth = A.wireframeLinewidth),
        (y.linewidth = A.linewidth),
        R.isPointLight === !0 && y.isMeshDistanceMaterial === !0)
      ) {
        let k = i.properties.get(y);
        k.light = R;
      }
      return y;
    }
    function x(w, A, R, S, y) {
      if (w.visible === !1) return;
      if (
        w.layers.test(A.layers) &&
        (w.isMesh || w.isLine || w.isPoints) &&
        (w.castShadow || (w.receiveShadow && y === Sn)) &&
        (!w.frustumCulled || n.intersectsObject(w))
      ) {
        w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse, w.matrixWorld);
        let O = t.update(w),
          H = w.material;
        if (Array.isArray(H)) {
          let J = O.groups;
          for (let W = 0, tt = J.length; W < tt; W++) {
            let G = J[W],
              st = H[G.materialIndex];
            if (st && st.visible) {
              let ht = b(w, st, S, y);
              (w.onBeforeShadow(i, w, A, R, O, ht, G),
                i.renderBufferDirect(R, null, O, ht, w, G),
                w.onAfterShadow(i, w, A, R, O, ht, G));
            }
          }
        } else if (H.visible) {
          let J = b(w, H, S, y);
          (w.onBeforeShadow(i, w, A, R, O, J, null),
            i.renderBufferDirect(R, null, O, J, w, null),
            w.onAfterShadow(i, w, A, R, O, J, null));
        }
      }
      let k = w.children;
      for (let O = 0, H = k.length; O < H; O++) x(k[O], A, R, S, y);
    }
    function C(w) {
      w.target.removeEventListener("dispose", C);
      for (let R in l) {
        let S = l[R],
          y = w.target.uuid;
        y in S && (S[y].dispose(), delete S[y]);
      }
    }
  }
  var ug = {
    [Ja]: Ka,
    [ja]: eo,
    [Qa]: no,
    [Xi]: to,
    [Ka]: Ja,
    [eo]: ja,
    [no]: Qa,
    [to]: Xi,
  };
  function dg(i, t) {
    function e() {
      let L = !1,
        it = new qt(),
        V = null,
        Z = new qt(0, 0, 0, 0);
      return {
        setMask: function (lt) {
          V !== lt && !L && (i.colorMask(lt, lt, lt, lt), (V = lt));
        },
        setLocked: function (lt) {
          L = lt;
        },
        setClear: function (lt, ot, Pt, oe, Me) {
          (Me === !0 && ((lt *= oe), (ot *= oe), (Pt *= oe)),
            it.set(lt, ot, Pt, oe),
            Z.equals(it) === !1 && (i.clearColor(lt, ot, Pt, oe), Z.copy(it)));
        },
        reset: function () {
          ((L = !1), (V = null), Z.set(-1, 0, 0, 0));
        },
      };
    }
    function n() {
      let L = !1,
        it = !1,
        V = null,
        Z = null,
        lt = null;
      return {
        setReversed: function (ot) {
          if (it !== ot) {
            let Pt = t.get("EXT_clip_control");
            it
              ? Pt.clipControlEXT(Pt.LOWER_LEFT_EXT, Pt.ZERO_TO_ONE_EXT)
              : Pt.clipControlEXT(
                  Pt.LOWER_LEFT_EXT,
                  Pt.NEGATIVE_ONE_TO_ONE_EXT,
                );
            let oe = lt;
            ((lt = null), this.setClear(oe));
          }
          it = ot;
        },
        getReversed: function () {
          return it;
        },
        setTest: function (ot) {
          ot ? rt(i.DEPTH_TEST) : wt(i.DEPTH_TEST);
        },
        setMask: function (ot) {
          V !== ot && !L && (i.depthMask(ot), (V = ot));
        },
        setFunc: function (ot) {
          if ((it && (ot = ug[ot]), Z !== ot)) {
            switch (ot) {
              case Ja:
                i.depthFunc(i.NEVER);
                break;
              case Ka:
                i.depthFunc(i.ALWAYS);
                break;
              case ja:
                i.depthFunc(i.LESS);
                break;
              case Xi:
                i.depthFunc(i.LEQUAL);
                break;
              case Qa:
                i.depthFunc(i.EQUAL);
                break;
              case to:
                i.depthFunc(i.GEQUAL);
                break;
              case eo:
                i.depthFunc(i.GREATER);
                break;
              case no:
                i.depthFunc(i.NOTEQUAL);
                break;
              default:
                i.depthFunc(i.LEQUAL);
            }
            Z = ot;
          }
        },
        setLocked: function (ot) {
          L = ot;
        },
        setClear: function (ot) {
          lt !== ot && (it && (ot = 1 - ot), i.clearDepth(ot), (lt = ot));
        },
        reset: function () {
          ((L = !1), (V = null), (Z = null), (lt = null), (it = !1));
        },
      };
    }
    function s() {
      let L = !1,
        it = null,
        V = null,
        Z = null,
        lt = null,
        ot = null,
        Pt = null,
        oe = null,
        Me = null;
      return {
        setTest: function (Zt) {
          L || (Zt ? rt(i.STENCIL_TEST) : wt(i.STENCIL_TEST));
        },
        setMask: function (Zt) {
          it !== Zt && !L && (i.stencilMask(Zt), (it = Zt));
        },
        setFunc: function (Zt, Qe, gn) {
          (V !== Zt || Z !== Qe || lt !== gn) &&
            (i.stencilFunc(Zt, Qe, gn), (V = Zt), (Z = Qe), (lt = gn));
        },
        setOp: function (Zt, Qe, gn) {
          (ot !== Zt || Pt !== Qe || oe !== gn) &&
            (i.stencilOp(Zt, Qe, gn), (ot = Zt), (Pt = Qe), (oe = gn));
        },
        setLocked: function (Zt) {
          L = Zt;
        },
        setClear: function (Zt) {
          Me !== Zt && (i.clearStencil(Zt), (Me = Zt));
        },
        reset: function () {
          ((L = !1),
            (it = null),
            (V = null),
            (Z = null),
            (lt = null),
            (ot = null),
            (Pt = null),
            (oe = null),
            (Me = null));
        },
      };
    }
    let r = new e(),
      a = new n(),
      o = new s(),
      c = new WeakMap(),
      l = new WeakMap(),
      h = {},
      d = {},
      u = new WeakMap(),
      f = [],
      g = null,
      _ = !1,
      m = null,
      p = null,
      E = null,
      b = null,
      x = null,
      C = null,
      w = null,
      A = new Tt(0, 0, 0),
      R = 0,
      S = !1,
      y = null,
      P = null,
      k = null,
      O = null,
      H = null,
      J = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
      W = !1,
      tt = 0,
      G = i.getParameter(i.VERSION);
    G.indexOf("WebGL") !== -1
      ? ((tt = parseFloat(/^WebGL (\d)/.exec(G)[1])), (W = tt >= 1))
      : G.indexOf("OpenGL ES") !== -1 &&
        ((tt = parseFloat(/^OpenGL ES (\d)/.exec(G)[1])), (W = tt >= 2));
    let st = null,
      ht = {},
      Mt = i.getParameter(i.SCISSOR_BOX),
      Ft = i.getParameter(i.VIEWPORT),
      jt = new qt().fromArray(Mt),
      q = new qt().fromArray(Ft);
    function et(L, it, V, Z) {
      let lt = new Uint8Array(4),
        ot = i.createTexture();
      (i.bindTexture(L, ot),
        i.texParameteri(L, i.TEXTURE_MIN_FILTER, i.NEAREST),
        i.texParameteri(L, i.TEXTURE_MAG_FILTER, i.NEAREST));
      for (let Pt = 0; Pt < V; Pt++)
        L === i.TEXTURE_3D || L === i.TEXTURE_2D_ARRAY
          ? i.texImage3D(it, 0, i.RGBA, 1, 1, Z, 0, i.RGBA, i.UNSIGNED_BYTE, lt)
          : i.texImage2D(
              it + Pt,
              0,
              i.RGBA,
              1,
              1,
              0,
              i.RGBA,
              i.UNSIGNED_BYTE,
              lt,
            );
      return ot;
    }
    let xt = {};
    ((xt[i.TEXTURE_2D] = et(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
      (xt[i.TEXTURE_CUBE_MAP] = et(
        i.TEXTURE_CUBE_MAP,
        i.TEXTURE_CUBE_MAP_POSITIVE_X,
        6,
      )),
      (xt[i.TEXTURE_2D_ARRAY] = et(
        i.TEXTURE_2D_ARRAY,
        i.TEXTURE_2D_ARRAY,
        1,
        1,
      )),
      (xt[i.TEXTURE_3D] = et(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
      r.setClear(0, 0, 0, 1),
      a.setClear(1),
      o.setClear(0),
      rt(i.DEPTH_TEST),
      a.setFunc(Xi),
      Bt(!1),
      zt(fl),
      rt(i.CULL_FACE),
      N(Vn));
    function rt(L) {
      h[L] !== !0 && (i.enable(L), (h[L] = !0));
    }
    function wt(L) {
      h[L] !== !1 && (i.disable(L), (h[L] = !1));
    }
    function It(L, it) {
      return d[L] !== it
        ? (i.bindFramebuffer(L, it),
          (d[L] = it),
          L === i.DRAW_FRAMEBUFFER && (d[i.FRAMEBUFFER] = it),
          L === i.FRAMEBUFFER && (d[i.DRAW_FRAMEBUFFER] = it),
          !0)
        : !1;
    }
    function Ot(L, it) {
      let V = f,
        Z = !1;
      if (L) {
        ((V = u.get(it)), V === void 0 && ((V = []), u.set(it, V)));
        let lt = L.textures;
        if (V.length !== lt.length || V[0] !== i.COLOR_ATTACHMENT0) {
          for (let ot = 0, Pt = lt.length; ot < Pt; ot++)
            V[ot] = i.COLOR_ATTACHMENT0 + ot;
          ((V.length = lt.length), (Z = !0));
        }
      } else V[0] !== i.BACK && ((V[0] = i.BACK), (Z = !0));
      Z && i.drawBuffers(V);
    }
    function ae(L) {
      return g !== L ? (i.useProgram(L), (g = L), !0) : !1;
    }
    let Ht = {
      [ci]: i.FUNC_ADD,
      [Tu]: i.FUNC_SUBTRACT,
      [Au]: i.FUNC_REVERSE_SUBTRACT,
    };
    ((Ht[Cu] = i.MIN), (Ht[Ru] = i.MAX));
    let le = {
      [Iu]: i.ZERO,
      [Pu]: i.ONE,
      [Lu]: i.SRC_COLOR,
      [Ya]: i.SRC_ALPHA,
      [Bu]: i.SRC_ALPHA_SATURATE,
      [Fu]: i.DST_COLOR,
      [Uu]: i.DST_ALPHA,
      [Du]: i.ONE_MINUS_SRC_COLOR,
      [Za]: i.ONE_MINUS_SRC_ALPHA,
      [Ou]: i.ONE_MINUS_DST_COLOR,
      [Nu]: i.ONE_MINUS_DST_ALPHA,
      [zu]: i.CONSTANT_COLOR,
      [ku]: i.ONE_MINUS_CONSTANT_COLOR,
      [Hu]: i.CONSTANT_ALPHA,
      [Vu]: i.ONE_MINUS_CONSTANT_ALPHA,
    };
    function N(L, it, V, Z, lt, ot, Pt, oe, Me, Zt) {
      if (L === Vn) {
        _ === !0 && (wt(i.BLEND), (_ = !1));
        return;
      }
      if ((_ === !1 && (rt(i.BLEND), (_ = !0)), L !== wu)) {
        if (L !== m || Zt !== S) {
          if (
            ((p !== ci || x !== ci) &&
              (i.blendEquation(i.FUNC_ADD), (p = ci), (x = ci)),
            Zt)
          )
            switch (L) {
              case ki:
                i.blendFuncSeparate(
                  i.ONE,
                  i.ONE_MINUS_SRC_ALPHA,
                  i.ONE,
                  i.ONE_MINUS_SRC_ALPHA,
                );
                break;
              case Wi:
                i.blendFunc(i.ONE, i.ONE);
                break;
              case pl:
                i.blendFuncSeparate(
                  i.ZERO,
                  i.ONE_MINUS_SRC_COLOR,
                  i.ZERO,
                  i.ONE,
                );
                break;
              case ml:
                i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", L);
                break;
            }
          else
            switch (L) {
              case ki:
                i.blendFuncSeparate(
                  i.SRC_ALPHA,
                  i.ONE_MINUS_SRC_ALPHA,
                  i.ONE,
                  i.ONE_MINUS_SRC_ALPHA,
                );
                break;
              case Wi:
                i.blendFunc(i.SRC_ALPHA, i.ONE);
                break;
              case pl:
                i.blendFuncSeparate(
                  i.ZERO,
                  i.ONE_MINUS_SRC_COLOR,
                  i.ZERO,
                  i.ONE,
                );
                break;
              case ml:
                i.blendFunc(i.ZERO, i.SRC_COLOR);
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", L);
                break;
            }
          ((E = null),
            (b = null),
            (C = null),
            (w = null),
            A.set(0, 0, 0),
            (R = 0),
            (m = L),
            (S = Zt));
        }
        return;
      }
      ((lt = lt || it),
        (ot = ot || V),
        (Pt = Pt || Z),
        (it !== p || lt !== x) &&
          (i.blendEquationSeparate(Ht[it], Ht[lt]), (p = it), (x = lt)),
        (V !== E || Z !== b || ot !== C || Pt !== w) &&
          (i.blendFuncSeparate(le[V], le[Z], le[ot], le[Pt]),
          (E = V),
          (b = Z),
          (C = ot),
          (w = Pt)),
        (oe.equals(A) === !1 || Me !== R) &&
          (i.blendColor(oe.r, oe.g, oe.b, Me), A.copy(oe), (R = Me)),
        (m = L),
        (S = !1));
    }
    function We(L, it) {
      L.side === an ? wt(i.CULL_FACE) : rt(i.CULL_FACE);
      let V = L.side === Pe;
      (it && (V = !V),
        Bt(V),
        L.blending === ki && L.transparent === !1
          ? N(Vn)
          : N(
              L.blending,
              L.blendEquation,
              L.blendSrc,
              L.blendDst,
              L.blendEquationAlpha,
              L.blendSrcAlpha,
              L.blendDstAlpha,
              L.blendColor,
              L.blendAlpha,
              L.premultipliedAlpha,
            ),
        a.setFunc(L.depthFunc),
        a.setTest(L.depthTest),
        a.setMask(L.depthWrite),
        r.setMask(L.colorWrite));
      let Z = L.stencilWrite;
      (o.setTest(Z),
        Z &&
          (o.setMask(L.stencilWriteMask),
          o.setFunc(L.stencilFunc, L.stencilRef, L.stencilFuncMask),
          o.setOp(L.stencilFail, L.stencilZFail, L.stencilZPass)),
        ne(L.polygonOffset, L.polygonOffsetFactor, L.polygonOffsetUnits),
        L.alphaToCoverage === !0
          ? rt(i.SAMPLE_ALPHA_TO_COVERAGE)
          : wt(i.SAMPLE_ALPHA_TO_COVERAGE));
    }
    function Bt(L) {
      y !== L && (L ? i.frontFace(i.CW) : i.frontFace(i.CCW), (y = L));
    }
    function zt(L) {
      (L !== bu
        ? (rt(i.CULL_FACE),
          L !== P &&
            (L === fl
              ? i.cullFace(i.BACK)
              : L === Su
                ? i.cullFace(i.FRONT)
                : i.cullFace(i.FRONT_AND_BACK)))
        : wt(i.CULL_FACE),
        (P = L));
    }
    function St(L) {
      L !== k && (W && i.lineWidth(L), (k = L));
    }
    function ne(L, it, V) {
      L
        ? (rt(i.POLYGON_OFFSET_FILL),
          (O !== it || H !== V) && (i.polygonOffset(it, V), (O = it), (H = V)))
        : wt(i.POLYGON_OFFSET_FILL);
    }
    function bt(L) {
      L ? rt(i.SCISSOR_TEST) : wt(i.SCISSOR_TEST);
    }
    function T(L) {
      (L === void 0 && (L = i.TEXTURE0 + J - 1),
        st !== L && (i.activeTexture(L), (st = L)));
    }
    function v(L, it, V) {
      V === void 0 && (st === null ? (V = i.TEXTURE0 + J - 1) : (V = st));
      let Z = ht[V];
      (Z === void 0 && ((Z = { type: void 0, texture: void 0 }), (ht[V] = Z)),
        (Z.type !== L || Z.texture !== it) &&
          (st !== V && (i.activeTexture(V), (st = V)),
          i.bindTexture(L, it || xt[L]),
          (Z.type = L),
          (Z.texture = it)));
    }
    function F() {
      let L = ht[st];
      L !== void 0 &&
        L.type !== void 0 &&
        (i.bindTexture(L.type, null), (L.type = void 0), (L.texture = void 0));
    }
    function Y() {
      try {
        i.compressedTexImage2D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function K() {
      try {
        i.compressedTexImage3D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function $() {
      try {
        i.texSubImage2D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function vt() {
      try {
        i.texSubImage3D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function at() {
      try {
        i.compressedTexSubImage2D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function ut() {
      try {
        i.compressedTexSubImage3D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function Vt() {
      try {
        i.texStorage2D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function j() {
      try {
        i.texStorage3D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function dt() {
      try {
        i.texImage2D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function Et() {
      try {
        i.texImage3D.apply(i, arguments);
      } catch (L) {
        console.error("THREE.WebGLState:", L);
      }
    }
    function Ct(L) {
      jt.equals(L) === !1 && (i.scissor(L.x, L.y, L.z, L.w), jt.copy(L));
    }
    function ft(L) {
      q.equals(L) === !1 && (i.viewport(L.x, L.y, L.z, L.w), q.copy(L));
    }
    function kt(L, it) {
      let V = l.get(it);
      V === void 0 && ((V = new WeakMap()), l.set(it, V));
      let Z = V.get(L);
      Z === void 0 && ((Z = i.getUniformBlockIndex(it, L.name)), V.set(L, Z));
    }
    function Ut(L, it) {
      let Z = l.get(it).get(L);
      c.get(it) !== Z &&
        (i.uniformBlockBinding(it, Z, L.__bindingPointIndex), c.set(it, Z));
    }
    function Qt() {
      (i.disable(i.BLEND),
        i.disable(i.CULL_FACE),
        i.disable(i.DEPTH_TEST),
        i.disable(i.POLYGON_OFFSET_FILL),
        i.disable(i.SCISSOR_TEST),
        i.disable(i.STENCIL_TEST),
        i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
        i.blendEquation(i.FUNC_ADD),
        i.blendFunc(i.ONE, i.ZERO),
        i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
        i.blendColor(0, 0, 0, 0),
        i.colorMask(!0, !0, !0, !0),
        i.clearColor(0, 0, 0, 0),
        i.depthMask(!0),
        i.depthFunc(i.LESS),
        a.setReversed(!1),
        i.clearDepth(1),
        i.stencilMask(4294967295),
        i.stencilFunc(i.ALWAYS, 0, 4294967295),
        i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
        i.clearStencil(0),
        i.cullFace(i.BACK),
        i.frontFace(i.CCW),
        i.polygonOffset(0, 0),
        i.activeTexture(i.TEXTURE0),
        i.bindFramebuffer(i.FRAMEBUFFER, null),
        i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
        i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
        i.useProgram(null),
        i.lineWidth(1),
        i.scissor(0, 0, i.canvas.width, i.canvas.height),
        i.viewport(0, 0, i.canvas.width, i.canvas.height),
        (h = {}),
        (st = null),
        (ht = {}),
        (d = {}),
        (u = new WeakMap()),
        (f = []),
        (g = null),
        (_ = !1),
        (m = null),
        (p = null),
        (E = null),
        (b = null),
        (x = null),
        (C = null),
        (w = null),
        (A = new Tt(0, 0, 0)),
        (R = 0),
        (S = !1),
        (y = null),
        (P = null),
        (k = null),
        (O = null),
        (H = null),
        jt.set(0, 0, i.canvas.width, i.canvas.height),
        q.set(0, 0, i.canvas.width, i.canvas.height),
        r.reset(),
        a.reset(),
        o.reset());
    }
    return {
      buffers: { color: r, depth: a, stencil: o },
      enable: rt,
      disable: wt,
      bindFramebuffer: It,
      drawBuffers: Ot,
      useProgram: ae,
      setBlending: N,
      setMaterial: We,
      setFlipSided: Bt,
      setCullFace: zt,
      setLineWidth: St,
      setPolygonOffset: ne,
      setScissorTest: bt,
      activeTexture: T,
      bindTexture: v,
      unbindTexture: F,
      compressedTexImage2D: Y,
      compressedTexImage3D: K,
      texImage2D: dt,
      texImage3D: Et,
      updateUBOMapping: kt,
      uniformBlockBinding: Ut,
      texStorage2D: Vt,
      texStorage3D: j,
      texSubImage2D: $,
      texSubImage3D: vt,
      compressedTexSubImage2D: at,
      compressedTexSubImage3D: ut,
      scissor: Ct,
      viewport: ft,
      reset: Qt,
    };
  }
  function dh(i, t, e, n) {
    let s = fg(n);
    switch (e) {
      case Rh:
        return i * t;
      case Ph:
        return i * t;
      case Lh:
        return i * t * 2;
      case wc:
        return ((i * t) / s.components) * s.byteLength;
      case Tc:
        return ((i * t) / s.components) * s.byteLength;
      case Dh:
        return ((i * t * 2) / s.components) * s.byteLength;
      case Ac:
        return ((i * t * 2) / s.components) * s.byteLength;
      case Ih:
        return ((i * t * 3) / s.components) * s.byteLength;
      case on:
        return ((i * t * 4) / s.components) * s.byteLength;
      case Cc:
        return ((i * t * 4) / s.components) * s.byteLength;
      case br:
      case Sr:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
      case Er:
      case wr:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
      case co:
      case ho:
        return (Math.max(i, 16) * Math.max(t, 8)) / 4;
      case oo:
      case lo:
        return (Math.max(i, 8) * Math.max(t, 8)) / 2;
      case uo:
      case fo:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
      case po:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
      case mo:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
      case go:
        return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
      case _o:
        return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
      case xo:
        return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
      case vo:
        return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
      case yo:
        return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
      case Mo:
        return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
      case bo:
        return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
      case So:
        return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
      case Eo:
        return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
      case wo:
        return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
      case To:
        return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
      case Ao:
        return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
      case Co:
        return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
      case Tr:
      case Ro:
      case Io:
        return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
      case Uh:
      case Po:
        return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
      case Lo:
      case Do:
        return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${e} format.`);
  }
  function fg(i) {
    switch (i) {
      case An:
      case Th:
        return { byteLength: 1, components: 1 };
      case Ms:
      case Ah:
      case Ls:
        return { byteLength: 2, components: 1 };
      case Sc:
      case Ec:
        return { byteLength: 2, components: 4 };
      case fi:
      case bc:
      case fn:
        return { byteLength: 4, components: 1 };
      case Ch:
        return { byteLength: 4, components: 3 };
    }
    throw new Error(`Unknown texture type ${i}.`);
  }
  function pg(i, t, e, n, s, r, a) {
    let o = t.has("WEBGL_multisampled_render_to_texture")
        ? t.get("WEBGL_multisampled_render_to_texture")
        : null,
      c =
        typeof navigator > "u"
          ? !1
          : /OculusBrowser/g.test(navigator.userAgent),
      l = new pt(),
      h = new WeakMap(),
      d,
      u = new WeakMap(),
      f = !1;
    try {
      f =
        typeof OffscreenCanvas < "u" &&
        new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch {}
    function g(T, v) {
      return f ? new OffscreenCanvas(T, v) : Rr("canvas");
    }
    function _(T, v, F) {
      let Y = 1,
        K = bt(T);
      if (
        ((K.width > F || K.height > F) && (Y = F / Math.max(K.width, K.height)),
        Y < 1)
      )
        if (
          (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && T instanceof ImageBitmap) ||
          (typeof VideoFrame < "u" && T instanceof VideoFrame)
        ) {
          let $ = Math.floor(Y * K.width),
            vt = Math.floor(Y * K.height);
          d === void 0 && (d = g($, vt));
          let at = v ? g($, vt) : d;
          return (
            (at.width = $),
            (at.height = vt),
            at.getContext("2d").drawImage(T, 0, 0, $, vt),
            console.warn(
              "THREE.WebGLRenderer: Texture has been resized from (" +
                K.width +
                "x" +
                K.height +
                ") to (" +
                $ +
                "x" +
                vt +
                ").",
            ),
            at
          );
        } else
          return (
            "data" in T &&
              console.warn(
                "THREE.WebGLRenderer: Image in DataTexture is too big (" +
                  K.width +
                  "x" +
                  K.height +
                  ").",
              ),
            T
          );
      return T;
    }
    function m(T) {
      return T.generateMipmaps;
    }
    function p(T) {
      i.generateMipmap(T);
    }
    function E(T) {
      return T.isWebGLCubeRenderTarget
        ? i.TEXTURE_CUBE_MAP
        : T.isWebGL3DRenderTarget
          ? i.TEXTURE_3D
          : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture
            ? i.TEXTURE_2D_ARRAY
            : i.TEXTURE_2D;
    }
    function b(T, v, F, Y, K = !1) {
      if (T !== null) {
        if (i[T] !== void 0) return i[T];
        console.warn(
          "THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" +
            T +
            "'",
        );
      }
      let $ = v;
      if (
        (v === i.RED &&
          (F === i.FLOAT && ($ = i.R32F),
          F === i.HALF_FLOAT && ($ = i.R16F),
          F === i.UNSIGNED_BYTE && ($ = i.R8)),
        v === i.RED_INTEGER &&
          (F === i.UNSIGNED_BYTE && ($ = i.R8UI),
          F === i.UNSIGNED_SHORT && ($ = i.R16UI),
          F === i.UNSIGNED_INT && ($ = i.R32UI),
          F === i.BYTE && ($ = i.R8I),
          F === i.SHORT && ($ = i.R16I),
          F === i.INT && ($ = i.R32I)),
        v === i.RG &&
          (F === i.FLOAT && ($ = i.RG32F),
          F === i.HALF_FLOAT && ($ = i.RG16F),
          F === i.UNSIGNED_BYTE && ($ = i.RG8)),
        v === i.RG_INTEGER &&
          (F === i.UNSIGNED_BYTE && ($ = i.RG8UI),
          F === i.UNSIGNED_SHORT && ($ = i.RG16UI),
          F === i.UNSIGNED_INT && ($ = i.RG32UI),
          F === i.BYTE && ($ = i.RG8I),
          F === i.SHORT && ($ = i.RG16I),
          F === i.INT && ($ = i.RG32I)),
        v === i.RGB_INTEGER &&
          (F === i.UNSIGNED_BYTE && ($ = i.RGB8UI),
          F === i.UNSIGNED_SHORT && ($ = i.RGB16UI),
          F === i.UNSIGNED_INT && ($ = i.RGB32UI),
          F === i.BYTE && ($ = i.RGB8I),
          F === i.SHORT && ($ = i.RGB16I),
          F === i.INT && ($ = i.RGB32I)),
        v === i.RGBA_INTEGER &&
          (F === i.UNSIGNED_BYTE && ($ = i.RGBA8UI),
          F === i.UNSIGNED_SHORT && ($ = i.RGBA16UI),
          F === i.UNSIGNED_INT && ($ = i.RGBA32UI),
          F === i.BYTE && ($ = i.RGBA8I),
          F === i.SHORT && ($ = i.RGBA16I),
          F === i.INT && ($ = i.RGBA32I)),
        v === i.RGB && F === i.UNSIGNED_INT_5_9_9_9_REV && ($ = i.RGB9_E5),
        v === i.RGBA)
      ) {
        let vt = K ? Qr : Gt.getTransfer(Y);
        (F === i.FLOAT && ($ = i.RGBA32F),
          F === i.HALF_FLOAT && ($ = i.RGBA16F),
          F === i.UNSIGNED_BYTE && ($ = vt === Kt ? i.SRGB8_ALPHA8 : i.RGBA8),
          F === i.UNSIGNED_SHORT_4_4_4_4 && ($ = i.RGBA4),
          F === i.UNSIGNED_SHORT_5_5_5_1 && ($ = i.RGB5_A1));
      }
      return (
        ($ === i.R16F ||
          $ === i.R32F ||
          $ === i.RG16F ||
          $ === i.RG32F ||
          $ === i.RGBA16F ||
          $ === i.RGBA32F) &&
          t.get("EXT_color_buffer_float"),
        $
      );
    }
    function x(T, v) {
      let F;
      return (
        T
          ? v === null || v === fi || v === Yi
            ? (F = i.DEPTH24_STENCIL8)
            : v === fn
              ? (F = i.DEPTH32F_STENCIL8)
              : v === Ms &&
                ((F = i.DEPTH24_STENCIL8),
                console.warn(
                  "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
                ))
          : v === null || v === fi || v === Yi
            ? (F = i.DEPTH_COMPONENT24)
            : v === fn
              ? (F = i.DEPTH_COMPONENT32F)
              : v === Ms && (F = i.DEPTH_COMPONENT16),
        F
      );
    }
    function C(T, v) {
      return m(T) === !0 ||
        (T.isFramebufferTexture && T.minFilter !== ze && T.minFilter !== qe)
        ? Math.log2(Math.max(v.width, v.height)) + 1
        : T.mipmaps !== void 0 && T.mipmaps.length > 0
          ? T.mipmaps.length
          : T.isCompressedTexture && Array.isArray(T.image)
            ? v.mipmaps.length
            : 1;
    }
    function w(T) {
      let v = T.target;
      (v.removeEventListener("dispose", w),
        R(v),
        v.isVideoTexture && h.delete(v));
    }
    function A(T) {
      let v = T.target;
      (v.removeEventListener("dispose", A), y(v));
    }
    function R(T) {
      let v = n.get(T);
      if (v.__webglInit === void 0) return;
      let F = T.source,
        Y = u.get(F);
      if (Y) {
        let K = Y[v.__cacheKey];
        (K.usedTimes--,
          K.usedTimes === 0 && S(T),
          Object.keys(Y).length === 0 && u.delete(F));
      }
      n.remove(T);
    }
    function S(T) {
      let v = n.get(T);
      i.deleteTexture(v.__webglTexture);
      let F = T.source,
        Y = u.get(F);
      (delete Y[v.__cacheKey], a.memory.textures--);
    }
    function y(T) {
      let v = n.get(T);
      if (
        (T.depthTexture && (T.depthTexture.dispose(), n.remove(T.depthTexture)),
        T.isWebGLCubeRenderTarget)
      )
        for (let Y = 0; Y < 6; Y++) {
          if (Array.isArray(v.__webglFramebuffer[Y]))
            for (let K = 0; K < v.__webglFramebuffer[Y].length; K++)
              i.deleteFramebuffer(v.__webglFramebuffer[Y][K]);
          else i.deleteFramebuffer(v.__webglFramebuffer[Y]);
          v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer[Y]);
        }
      else {
        if (Array.isArray(v.__webglFramebuffer))
          for (let Y = 0; Y < v.__webglFramebuffer.length; Y++)
            i.deleteFramebuffer(v.__webglFramebuffer[Y]);
        else i.deleteFramebuffer(v.__webglFramebuffer);
        if (
          (v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer),
          v.__webglMultisampledFramebuffer &&
            i.deleteFramebuffer(v.__webglMultisampledFramebuffer),
          v.__webglColorRenderbuffer)
        )
          for (let Y = 0; Y < v.__webglColorRenderbuffer.length; Y++)
            v.__webglColorRenderbuffer[Y] &&
              i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);
        v.__webglDepthRenderbuffer &&
          i.deleteRenderbuffer(v.__webglDepthRenderbuffer);
      }
      let F = T.textures;
      for (let Y = 0, K = F.length; Y < K; Y++) {
        let $ = n.get(F[Y]);
        ($.__webglTexture &&
          (i.deleteTexture($.__webglTexture), a.memory.textures--),
          n.remove(F[Y]));
      }
      n.remove(T);
    }
    let P = 0;
    function k() {
      P = 0;
    }
    function O() {
      let T = P;
      return (
        T >= s.maxTextures &&
          console.warn(
            "THREE.WebGLTextures: Trying to use " +
              T +
              " texture units while this GPU supports only " +
              s.maxTextures,
          ),
        (P += 1),
        T
      );
    }
    function H(T) {
      let v = [];
      return (
        v.push(T.wrapS),
        v.push(T.wrapT),
        v.push(T.wrapR || 0),
        v.push(T.magFilter),
        v.push(T.minFilter),
        v.push(T.anisotropy),
        v.push(T.internalFormat),
        v.push(T.format),
        v.push(T.type),
        v.push(T.generateMipmaps),
        v.push(T.premultiplyAlpha),
        v.push(T.flipY),
        v.push(T.unpackAlignment),
        v.push(T.colorSpace),
        v.join()
      );
    }
    function J(T, v) {
      let F = n.get(T);
      if (
        (T.isVideoTexture && St(T),
        T.isRenderTargetTexture === !1 &&
          T.version > 0 &&
          F.__version !== T.version)
      ) {
        let Y = T.image;
        if (Y === null)
          console.warn(
            "THREE.WebGLRenderer: Texture marked for update but no image data found.",
          );
        else if (Y.complete === !1)
          console.warn(
            "THREE.WebGLRenderer: Texture marked for update but image is incomplete",
          );
        else {
          q(F, T, v);
          return;
        }
      }
      e.bindTexture(i.TEXTURE_2D, F.__webglTexture, i.TEXTURE0 + v);
    }
    function W(T, v) {
      let F = n.get(T);
      if (T.version > 0 && F.__version !== T.version) {
        q(F, T, v);
        return;
      }
      e.bindTexture(i.TEXTURE_2D_ARRAY, F.__webglTexture, i.TEXTURE0 + v);
    }
    function tt(T, v) {
      let F = n.get(T);
      if (T.version > 0 && F.__version !== T.version) {
        q(F, T, v);
        return;
      }
      e.bindTexture(i.TEXTURE_3D, F.__webglTexture, i.TEXTURE0 + v);
    }
    function G(T, v) {
      let F = n.get(T);
      if (T.version > 0 && F.__version !== T.version) {
        et(F, T, v);
        return;
      }
      e.bindTexture(i.TEXTURE_CUBE_MAP, F.__webglTexture, i.TEXTURE0 + v);
    }
    let st = { [ro]: i.REPEAT, [ui]: i.CLAMP_TO_EDGE, [ao]: i.MIRRORED_REPEAT },
      ht = {
        [ze]: i.NEAREST,
        [Ku]: i.NEAREST_MIPMAP_NEAREST,
        [Js]: i.NEAREST_MIPMAP_LINEAR,
        [qe]: i.LINEAR,
        [ma]: i.LINEAR_MIPMAP_NEAREST,
        [di]: i.LINEAR_MIPMAP_LINEAR,
      },
      Mt = {
        [ed]: i.NEVER,
        [od]: i.ALWAYS,
        [nd]: i.LESS,
        [Nh]: i.LEQUAL,
        [id]: i.EQUAL,
        [ad]: i.GEQUAL,
        [sd]: i.GREATER,
        [rd]: i.NOTEQUAL,
      };
    function Ft(T, v) {
      if (
        (v.type === fn &&
          t.has("OES_texture_float_linear") === !1 &&
          (v.magFilter === qe ||
            v.magFilter === ma ||
            v.magFilter === Js ||
            v.magFilter === di ||
            v.minFilter === qe ||
            v.minFilter === ma ||
            v.minFilter === Js ||
            v.minFilter === di) &&
          console.warn(
            "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
          ),
        i.texParameteri(T, i.TEXTURE_WRAP_S, st[v.wrapS]),
        i.texParameteri(T, i.TEXTURE_WRAP_T, st[v.wrapT]),
        (T === i.TEXTURE_3D || T === i.TEXTURE_2D_ARRAY) &&
          i.texParameteri(T, i.TEXTURE_WRAP_R, st[v.wrapR]),
        i.texParameteri(T, i.TEXTURE_MAG_FILTER, ht[v.magFilter]),
        i.texParameteri(T, i.TEXTURE_MIN_FILTER, ht[v.minFilter]),
        v.compareFunction &&
          (i.texParameteri(T, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
          i.texParameteri(T, i.TEXTURE_COMPARE_FUNC, Mt[v.compareFunction])),
        t.has("EXT_texture_filter_anisotropic") === !0)
      ) {
        if (
          v.magFilter === ze ||
          (v.minFilter !== Js && v.minFilter !== di) ||
          (v.type === fn && t.has("OES_texture_float_linear") === !1)
        )
          return;
        if (v.anisotropy > 1 || n.get(v).__currentAnisotropy) {
          let F = t.get("EXT_texture_filter_anisotropic");
          (i.texParameterf(
            T,
            F.TEXTURE_MAX_ANISOTROPY_EXT,
            Math.min(v.anisotropy, s.getMaxAnisotropy()),
          ),
            (n.get(v).__currentAnisotropy = v.anisotropy));
        }
      }
    }
    function jt(T, v) {
      let F = !1;
      T.__webglInit === void 0 &&
        ((T.__webglInit = !0), v.addEventListener("dispose", w));
      let Y = v.source,
        K = u.get(Y);
      K === void 0 && ((K = {}), u.set(Y, K));
      let $ = H(v);
      if ($ !== T.__cacheKey) {
        (K[$] === void 0 &&
          ((K[$] = { texture: i.createTexture(), usedTimes: 0 }),
          a.memory.textures++,
          (F = !0)),
          K[$].usedTimes++);
        let vt = K[T.__cacheKey];
        (vt !== void 0 &&
          (K[T.__cacheKey].usedTimes--, vt.usedTimes === 0 && S(v)),
          (T.__cacheKey = $),
          (T.__webglTexture = K[$].texture));
      }
      return F;
    }
    function q(T, v, F) {
      let Y = i.TEXTURE_2D;
      ((v.isDataArrayTexture || v.isCompressedArrayTexture) &&
        (Y = i.TEXTURE_2D_ARRAY),
        v.isData3DTexture && (Y = i.TEXTURE_3D));
      let K = jt(T, v),
        $ = v.source;
      e.bindTexture(Y, T.__webglTexture, i.TEXTURE0 + F);
      let vt = n.get($);
      if ($.version !== vt.__version || K === !0) {
        e.activeTexture(i.TEXTURE0 + F);
        let at = Gt.getPrimaries(Gt.workingColorSpace),
          ut = v.colorSpace === Hn ? null : Gt.getPrimaries(v.colorSpace),
          Vt =
            v.colorSpace === Hn || at === ut ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY),
          i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha),
          i.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment),
          i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Vt));
        let j = _(v.image, !1, s.maxTextureSize);
        j = ne(v, j);
        let dt = r.convert(v.format, v.colorSpace),
          Et = r.convert(v.type),
          Ct = b(v.internalFormat, dt, Et, v.colorSpace, v.isVideoTexture);
        Ft(Y, v);
        let ft,
          kt = v.mipmaps,
          Ut = v.isVideoTexture !== !0,
          Qt = vt.__version === void 0 || K === !0,
          L = $.dataReady,
          it = C(v, j);
        if (v.isDepthTexture)
          ((Ct = x(v.format === Zi, v.type)),
            Qt &&
              (Ut
                ? e.texStorage2D(i.TEXTURE_2D, 1, Ct, j.width, j.height)
                : e.texImage2D(
                    i.TEXTURE_2D,
                    0,
                    Ct,
                    j.width,
                    j.height,
                    0,
                    dt,
                    Et,
                    null,
                  )));
        else if (v.isDataTexture)
          if (kt.length > 0) {
            Ut &&
              Qt &&
              e.texStorage2D(i.TEXTURE_2D, it, Ct, kt[0].width, kt[0].height);
            for (let V = 0, Z = kt.length; V < Z; V++)
              ((ft = kt[V]),
                Ut
                  ? L &&
                    e.texSubImage2D(
                      i.TEXTURE_2D,
                      V,
                      0,
                      0,
                      ft.width,
                      ft.height,
                      dt,
                      Et,
                      ft.data,
                    )
                  : e.texImage2D(
                      i.TEXTURE_2D,
                      V,
                      Ct,
                      ft.width,
                      ft.height,
                      0,
                      dt,
                      Et,
                      ft.data,
                    ));
            v.generateMipmaps = !1;
          } else
            Ut
              ? (Qt && e.texStorage2D(i.TEXTURE_2D, it, Ct, j.width, j.height),
                L &&
                  e.texSubImage2D(
                    i.TEXTURE_2D,
                    0,
                    0,
                    0,
                    j.width,
                    j.height,
                    dt,
                    Et,
                    j.data,
                  ))
              : e.texImage2D(
                  i.TEXTURE_2D,
                  0,
                  Ct,
                  j.width,
                  j.height,
                  0,
                  dt,
                  Et,
                  j.data,
                );
        else if (v.isCompressedTexture)
          if (v.isCompressedArrayTexture) {
            Ut &&
              Qt &&
              e.texStorage3D(
                i.TEXTURE_2D_ARRAY,
                it,
                Ct,
                kt[0].width,
                kt[0].height,
                j.depth,
              );
            for (let V = 0, Z = kt.length; V < Z; V++)
              if (((ft = kt[V]), v.format !== on))
                if (dt !== null)
                  if (Ut) {
                    if (L)
                      if (v.layerUpdates.size > 0) {
                        let lt = dh(ft.width, ft.height, v.format, v.type);
                        for (let ot of v.layerUpdates) {
                          let Pt = ft.data.subarray(
                            (ot * lt) / ft.data.BYTES_PER_ELEMENT,
                            ((ot + 1) * lt) / ft.data.BYTES_PER_ELEMENT,
                          );
                          e.compressedTexSubImage3D(
                            i.TEXTURE_2D_ARRAY,
                            V,
                            0,
                            0,
                            ot,
                            ft.width,
                            ft.height,
                            1,
                            dt,
                            Pt,
                          );
                        }
                        v.clearLayerUpdates();
                      } else
                        e.compressedTexSubImage3D(
                          i.TEXTURE_2D_ARRAY,
                          V,
                          0,
                          0,
                          0,
                          ft.width,
                          ft.height,
                          j.depth,
                          dt,
                          ft.data,
                        );
                  } else
                    e.compressedTexImage3D(
                      i.TEXTURE_2D_ARRAY,
                      V,
                      Ct,
                      ft.width,
                      ft.height,
                      j.depth,
                      0,
                      ft.data,
                      0,
                      0,
                    );
                else
                  console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                  );
              else
                Ut
                  ? L &&
                    e.texSubImage3D(
                      i.TEXTURE_2D_ARRAY,
                      V,
                      0,
                      0,
                      0,
                      ft.width,
                      ft.height,
                      j.depth,
                      dt,
                      Et,
                      ft.data,
                    )
                  : e.texImage3D(
                      i.TEXTURE_2D_ARRAY,
                      V,
                      Ct,
                      ft.width,
                      ft.height,
                      j.depth,
                      0,
                      dt,
                      Et,
                      ft.data,
                    );
          } else {
            Ut &&
              Qt &&
              e.texStorage2D(i.TEXTURE_2D, it, Ct, kt[0].width, kt[0].height);
            for (let V = 0, Z = kt.length; V < Z; V++)
              ((ft = kt[V]),
                v.format !== on
                  ? dt !== null
                    ? Ut
                      ? L &&
                        e.compressedTexSubImage2D(
                          i.TEXTURE_2D,
                          V,
                          0,
                          0,
                          ft.width,
                          ft.height,
                          dt,
                          ft.data,
                        )
                      : e.compressedTexImage2D(
                          i.TEXTURE_2D,
                          V,
                          Ct,
                          ft.width,
                          ft.height,
                          0,
                          ft.data,
                        )
                    : console.warn(
                        "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                      )
                  : Ut
                    ? L &&
                      e.texSubImage2D(
                        i.TEXTURE_2D,
                        V,
                        0,
                        0,
                        ft.width,
                        ft.height,
                        dt,
                        Et,
                        ft.data,
                      )
                    : e.texImage2D(
                        i.TEXTURE_2D,
                        V,
                        Ct,
                        ft.width,
                        ft.height,
                        0,
                        dt,
                        Et,
                        ft.data,
                      ));
          }
        else if (v.isDataArrayTexture)
          if (Ut) {
            if (
              (Qt &&
                e.texStorage3D(
                  i.TEXTURE_2D_ARRAY,
                  it,
                  Ct,
                  j.width,
                  j.height,
                  j.depth,
                ),
              L)
            )
              if (v.layerUpdates.size > 0) {
                let V = dh(j.width, j.height, v.format, v.type);
                for (let Z of v.layerUpdates) {
                  let lt = j.data.subarray(
                    (Z * V) / j.data.BYTES_PER_ELEMENT,
                    ((Z + 1) * V) / j.data.BYTES_PER_ELEMENT,
                  );
                  e.texSubImage3D(
                    i.TEXTURE_2D_ARRAY,
                    0,
                    0,
                    0,
                    Z,
                    j.width,
                    j.height,
                    1,
                    dt,
                    Et,
                    lt,
                  );
                }
                v.clearLayerUpdates();
              } else
                e.texSubImage3D(
                  i.TEXTURE_2D_ARRAY,
                  0,
                  0,
                  0,
                  0,
                  j.width,
                  j.height,
                  j.depth,
                  dt,
                  Et,
                  j.data,
                );
          } else
            e.texImage3D(
              i.TEXTURE_2D_ARRAY,
              0,
              Ct,
              j.width,
              j.height,
              j.depth,
              0,
              dt,
              Et,
              j.data,
            );
        else if (v.isData3DTexture)
          Ut
            ? (Qt &&
                e.texStorage3D(
                  i.TEXTURE_3D,
                  it,
                  Ct,
                  j.width,
                  j.height,
                  j.depth,
                ),
              L &&
                e.texSubImage3D(
                  i.TEXTURE_3D,
                  0,
                  0,
                  0,
                  0,
                  j.width,
                  j.height,
                  j.depth,
                  dt,
                  Et,
                  j.data,
                ))
            : e.texImage3D(
                i.TEXTURE_3D,
                0,
                Ct,
                j.width,
                j.height,
                j.depth,
                0,
                dt,
                Et,
                j.data,
              );
        else if (v.isFramebufferTexture) {
          if (Qt)
            if (Ut) e.texStorage2D(i.TEXTURE_2D, it, Ct, j.width, j.height);
            else {
              let V = j.width,
                Z = j.height;
              for (let lt = 0; lt < it; lt++)
                (e.texImage2D(i.TEXTURE_2D, lt, Ct, V, Z, 0, dt, Et, null),
                  (V >>= 1),
                  (Z >>= 1));
            }
        } else if (kt.length > 0) {
          if (Ut && Qt) {
            let V = bt(kt[0]);
            e.texStorage2D(i.TEXTURE_2D, it, Ct, V.width, V.height);
          }
          for (let V = 0, Z = kt.length; V < Z; V++)
            ((ft = kt[V]),
              Ut
                ? L && e.texSubImage2D(i.TEXTURE_2D, V, 0, 0, dt, Et, ft)
                : e.texImage2D(i.TEXTURE_2D, V, Ct, dt, Et, ft));
          v.generateMipmaps = !1;
        } else if (Ut) {
          if (Qt) {
            let V = bt(j);
            e.texStorage2D(i.TEXTURE_2D, it, Ct, V.width, V.height);
          }
          L && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, dt, Et, j);
        } else e.texImage2D(i.TEXTURE_2D, 0, Ct, dt, Et, j);
        (m(v) && p(Y), (vt.__version = $.version), v.onUpdate && v.onUpdate(v));
      }
      T.__version = v.version;
    }
    function et(T, v, F) {
      if (v.image.length !== 6) return;
      let Y = jt(T, v),
        K = v.source;
      e.bindTexture(i.TEXTURE_CUBE_MAP, T.__webglTexture, i.TEXTURE0 + F);
      let $ = n.get(K);
      if (K.version !== $.__version || Y === !0) {
        e.activeTexture(i.TEXTURE0 + F);
        let vt = Gt.getPrimaries(Gt.workingColorSpace),
          at = v.colorSpace === Hn ? null : Gt.getPrimaries(v.colorSpace),
          ut =
            v.colorSpace === Hn || vt === at ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY),
          i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha),
          i.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment),
          i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, ut));
        let Vt = v.isCompressedTexture || v.image[0].isCompressedTexture,
          j = v.image[0] && v.image[0].isDataTexture,
          dt = [];
        for (let Z = 0; Z < 6; Z++)
          (!Vt && !j
            ? (dt[Z] = _(v.image[Z], !0, s.maxCubemapSize))
            : (dt[Z] = j ? v.image[Z].image : v.image[Z]),
            (dt[Z] = ne(v, dt[Z])));
        let Et = dt[0],
          Ct = r.convert(v.format, v.colorSpace),
          ft = r.convert(v.type),
          kt = b(v.internalFormat, Ct, ft, v.colorSpace),
          Ut = v.isVideoTexture !== !0,
          Qt = $.__version === void 0 || Y === !0,
          L = K.dataReady,
          it = C(v, Et);
        Ft(i.TEXTURE_CUBE_MAP, v);
        let V;
        if (Vt) {
          Ut &&
            Qt &&
            e.texStorage2D(i.TEXTURE_CUBE_MAP, it, kt, Et.width, Et.height);
          for (let Z = 0; Z < 6; Z++) {
            V = dt[Z].mipmaps;
            for (let lt = 0; lt < V.length; lt++) {
              let ot = V[lt];
              v.format !== on
                ? Ct !== null
                  ? Ut
                    ? L &&
                      e.compressedTexSubImage2D(
                        i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                        lt,
                        0,
                        0,
                        ot.width,
                        ot.height,
                        Ct,
                        ot.data,
                      )
                    : e.compressedTexImage2D(
                        i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                        lt,
                        kt,
                        ot.width,
                        ot.height,
                        0,
                        ot.data,
                      )
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                    )
                : Ut
                  ? L &&
                    e.texSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      lt,
                      0,
                      0,
                      ot.width,
                      ot.height,
                      Ct,
                      ft,
                      ot.data,
                    )
                  : e.texImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      lt,
                      kt,
                      ot.width,
                      ot.height,
                      0,
                      Ct,
                      ft,
                      ot.data,
                    );
            }
          }
        } else {
          if (((V = v.mipmaps), Ut && Qt)) {
            V.length > 0 && it++;
            let Z = bt(dt[0]);
            e.texStorage2D(i.TEXTURE_CUBE_MAP, it, kt, Z.width, Z.height);
          }
          for (let Z = 0; Z < 6; Z++)
            if (j) {
              Ut
                ? L &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    0,
                    0,
                    0,
                    dt[Z].width,
                    dt[Z].height,
                    Ct,
                    ft,
                    dt[Z].data,
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    0,
                    kt,
                    dt[Z].width,
                    dt[Z].height,
                    0,
                    Ct,
                    ft,
                    dt[Z].data,
                  );
              for (let lt = 0; lt < V.length; lt++) {
                let Pt = V[lt].image[Z].image;
                Ut
                  ? L &&
                    e.texSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      lt + 1,
                      0,
                      0,
                      Pt.width,
                      Pt.height,
                      Ct,
                      ft,
                      Pt.data,
                    )
                  : e.texImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      lt + 1,
                      kt,
                      Pt.width,
                      Pt.height,
                      0,
                      Ct,
                      ft,
                      Pt.data,
                    );
              }
            } else {
              Ut
                ? L &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    0,
                    0,
                    0,
                    Ct,
                    ft,
                    dt[Z],
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    0,
                    kt,
                    Ct,
                    ft,
                    dt[Z],
                  );
              for (let lt = 0; lt < V.length; lt++) {
                let ot = V[lt];
                Ut
                  ? L &&
                    e.texSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      lt + 1,
                      0,
                      0,
                      Ct,
                      ft,
                      ot.image[Z],
                    )
                  : e.texImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      lt + 1,
                      kt,
                      Ct,
                      ft,
                      ot.image[Z],
                    );
              }
            }
        }
        (m(v) && p(i.TEXTURE_CUBE_MAP),
          ($.__version = K.version),
          v.onUpdate && v.onUpdate(v));
      }
      T.__version = v.version;
    }
    function xt(T, v, F, Y, K, $) {
      let vt = r.convert(F.format, F.colorSpace),
        at = r.convert(F.type),
        ut = b(F.internalFormat, vt, at, F.colorSpace),
        Vt = n.get(v),
        j = n.get(F);
      if (((j.__renderTarget = v), !Vt.__hasExternalTextures)) {
        let dt = Math.max(1, v.width >> $),
          Et = Math.max(1, v.height >> $);
        K === i.TEXTURE_3D || K === i.TEXTURE_2D_ARRAY
          ? e.texImage3D(K, $, ut, dt, Et, v.depth, 0, vt, at, null)
          : e.texImage2D(K, $, ut, dt, Et, 0, vt, at, null);
      }
      (e.bindFramebuffer(i.FRAMEBUFFER, T),
        zt(v)
          ? o.framebufferTexture2DMultisampleEXT(
              i.FRAMEBUFFER,
              Y,
              K,
              j.__webglTexture,
              0,
              Bt(v),
            )
          : (K === i.TEXTURE_2D ||
              (K >= i.TEXTURE_CUBE_MAP_POSITIVE_X &&
                K <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
            i.framebufferTexture2D(i.FRAMEBUFFER, Y, K, j.__webglTexture, $),
        e.bindFramebuffer(i.FRAMEBUFFER, null));
    }
    function rt(T, v, F) {
      if ((i.bindRenderbuffer(i.RENDERBUFFER, T), v.depthBuffer)) {
        let Y = v.depthTexture,
          K = Y && Y.isDepthTexture ? Y.type : null,
          $ = x(v.stencilBuffer, K),
          vt = v.stencilBuffer
            ? i.DEPTH_STENCIL_ATTACHMENT
            : i.DEPTH_ATTACHMENT,
          at = Bt(v);
        (zt(v)
          ? o.renderbufferStorageMultisampleEXT(
              i.RENDERBUFFER,
              at,
              $,
              v.width,
              v.height,
            )
          : F
            ? i.renderbufferStorageMultisample(
                i.RENDERBUFFER,
                at,
                $,
                v.width,
                v.height,
              )
            : i.renderbufferStorage(i.RENDERBUFFER, $, v.width, v.height),
          i.framebufferRenderbuffer(i.FRAMEBUFFER, vt, i.RENDERBUFFER, T));
      } else {
        let Y = v.textures;
        for (let K = 0; K < Y.length; K++) {
          let $ = Y[K],
            vt = r.convert($.format, $.colorSpace),
            at = r.convert($.type),
            ut = b($.internalFormat, vt, at, $.colorSpace),
            Vt = Bt(v);
          F && zt(v) === !1
            ? i.renderbufferStorageMultisample(
                i.RENDERBUFFER,
                Vt,
                ut,
                v.width,
                v.height,
              )
            : zt(v)
              ? o.renderbufferStorageMultisampleEXT(
                  i.RENDERBUFFER,
                  Vt,
                  ut,
                  v.width,
                  v.height,
                )
              : i.renderbufferStorage(i.RENDERBUFFER, ut, v.width, v.height);
        }
      }
      i.bindRenderbuffer(i.RENDERBUFFER, null);
    }
    function wt(T, v) {
      if (v && v.isWebGLCubeRenderTarget)
        throw new Error(
          "Depth Texture with cube render targets is not supported",
        );
      if (
        (e.bindFramebuffer(i.FRAMEBUFFER, T),
        !(v.depthTexture && v.depthTexture.isDepthTexture))
      )
        throw new Error(
          "renderTarget.depthTexture must be an instance of THREE.DepthTexture",
        );
      let Y = n.get(v.depthTexture);
      ((Y.__renderTarget = v),
        (!Y.__webglTexture ||
          v.depthTexture.image.width !== v.width ||
          v.depthTexture.image.height !== v.height) &&
          ((v.depthTexture.image.width = v.width),
          (v.depthTexture.image.height = v.height),
          (v.depthTexture.needsUpdate = !0)),
        J(v.depthTexture, 0));
      let K = Y.__webglTexture,
        $ = Bt(v);
      if (v.depthTexture.format === Hi)
        zt(v)
          ? o.framebufferTexture2DMultisampleEXT(
              i.FRAMEBUFFER,
              i.DEPTH_ATTACHMENT,
              i.TEXTURE_2D,
              K,
              0,
              $,
            )
          : i.framebufferTexture2D(
              i.FRAMEBUFFER,
              i.DEPTH_ATTACHMENT,
              i.TEXTURE_2D,
              K,
              0,
            );
      else if (v.depthTexture.format === Zi)
        zt(v)
          ? o.framebufferTexture2DMultisampleEXT(
              i.FRAMEBUFFER,
              i.DEPTH_STENCIL_ATTACHMENT,
              i.TEXTURE_2D,
              K,
              0,
              $,
            )
          : i.framebufferTexture2D(
              i.FRAMEBUFFER,
              i.DEPTH_STENCIL_ATTACHMENT,
              i.TEXTURE_2D,
              K,
              0,
            );
      else throw new Error("Unknown depthTexture format");
    }
    function It(T) {
      let v = n.get(T),
        F = T.isWebGLCubeRenderTarget === !0;
      if (v.__boundDepthTexture !== T.depthTexture) {
        let Y = T.depthTexture;
        if ((v.__depthDisposeCallback && v.__depthDisposeCallback(), Y)) {
          let K = () => {
            (delete v.__boundDepthTexture,
              delete v.__depthDisposeCallback,
              Y.removeEventListener("dispose", K));
          };
          (Y.addEventListener("dispose", K), (v.__depthDisposeCallback = K));
        }
        v.__boundDepthTexture = Y;
      }
      if (T.depthTexture && !v.__autoAllocateDepthBuffer) {
        if (F)
          throw new Error(
            "target.depthTexture not supported in Cube render targets",
          );
        wt(v.__webglFramebuffer, T);
      } else if (F) {
        v.__webglDepthbuffer = [];
        for (let Y = 0; Y < 6; Y++)
          if (
            (e.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer[Y]),
            v.__webglDepthbuffer[Y] === void 0)
          )
            ((v.__webglDepthbuffer[Y] = i.createRenderbuffer()),
              rt(v.__webglDepthbuffer[Y], T, !1));
          else {
            let K = T.stencilBuffer
                ? i.DEPTH_STENCIL_ATTACHMENT
                : i.DEPTH_ATTACHMENT,
              $ = v.__webglDepthbuffer[Y];
            (i.bindRenderbuffer(i.RENDERBUFFER, $),
              i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, $));
          }
      } else if (
        (e.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer),
        v.__webglDepthbuffer === void 0)
      )
        ((v.__webglDepthbuffer = i.createRenderbuffer()),
          rt(v.__webglDepthbuffer, T, !1));
      else {
        let Y = T.stencilBuffer
            ? i.DEPTH_STENCIL_ATTACHMENT
            : i.DEPTH_ATTACHMENT,
          K = v.__webglDepthbuffer;
        (i.bindRenderbuffer(i.RENDERBUFFER, K),
          i.framebufferRenderbuffer(i.FRAMEBUFFER, Y, i.RENDERBUFFER, K));
      }
      e.bindFramebuffer(i.FRAMEBUFFER, null);
    }
    function Ot(T, v, F) {
      let Y = n.get(T);
      (v !== void 0 &&
        xt(
          Y.__webglFramebuffer,
          T,
          T.texture,
          i.COLOR_ATTACHMENT0,
          i.TEXTURE_2D,
          0,
        ),
        F !== void 0 && It(T));
    }
    function ae(T) {
      let v = T.texture,
        F = n.get(T),
        Y = n.get(v);
      T.addEventListener("dispose", A);
      let K = T.textures,
        $ = T.isWebGLCubeRenderTarget === !0,
        vt = K.length > 1;
      if (
        (vt ||
          (Y.__webglTexture === void 0 &&
            (Y.__webglTexture = i.createTexture()),
          (Y.__version = v.version),
          a.memory.textures++),
        $)
      ) {
        F.__webglFramebuffer = [];
        for (let at = 0; at < 6; at++)
          if (v.mipmaps && v.mipmaps.length > 0) {
            F.__webglFramebuffer[at] = [];
            for (let ut = 0; ut < v.mipmaps.length; ut++)
              F.__webglFramebuffer[at][ut] = i.createFramebuffer();
          } else F.__webglFramebuffer[at] = i.createFramebuffer();
      } else {
        if (v.mipmaps && v.mipmaps.length > 0) {
          F.__webglFramebuffer = [];
          for (let at = 0; at < v.mipmaps.length; at++)
            F.__webglFramebuffer[at] = i.createFramebuffer();
        } else F.__webglFramebuffer = i.createFramebuffer();
        if (vt)
          for (let at = 0, ut = K.length; at < ut; at++) {
            let Vt = n.get(K[at]);
            Vt.__webglTexture === void 0 &&
              ((Vt.__webglTexture = i.createTexture()), a.memory.textures++);
          }
        if (T.samples > 0 && zt(T) === !1) {
          ((F.__webglMultisampledFramebuffer = i.createFramebuffer()),
            (F.__webglColorRenderbuffer = []),
            e.bindFramebuffer(i.FRAMEBUFFER, F.__webglMultisampledFramebuffer));
          for (let at = 0; at < K.length; at++) {
            let ut = K[at];
            ((F.__webglColorRenderbuffer[at] = i.createRenderbuffer()),
              i.bindRenderbuffer(
                i.RENDERBUFFER,
                F.__webglColorRenderbuffer[at],
              ));
            let Vt = r.convert(ut.format, ut.colorSpace),
              j = r.convert(ut.type),
              dt = b(
                ut.internalFormat,
                Vt,
                j,
                ut.colorSpace,
                T.isXRRenderTarget === !0,
              ),
              Et = Bt(T);
            (i.renderbufferStorageMultisample(
              i.RENDERBUFFER,
              Et,
              dt,
              T.width,
              T.height,
            ),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + at,
                i.RENDERBUFFER,
                F.__webglColorRenderbuffer[at],
              ));
          }
          (i.bindRenderbuffer(i.RENDERBUFFER, null),
            T.depthBuffer &&
              ((F.__webglDepthRenderbuffer = i.createRenderbuffer()),
              rt(F.__webglDepthRenderbuffer, T, !0)),
            e.bindFramebuffer(i.FRAMEBUFFER, null));
        }
      }
      if ($) {
        (e.bindTexture(i.TEXTURE_CUBE_MAP, Y.__webglTexture),
          Ft(i.TEXTURE_CUBE_MAP, v));
        for (let at = 0; at < 6; at++)
          if (v.mipmaps && v.mipmaps.length > 0)
            for (let ut = 0; ut < v.mipmaps.length; ut++)
              xt(
                F.__webglFramebuffer[at][ut],
                T,
                v,
                i.COLOR_ATTACHMENT0,
                i.TEXTURE_CUBE_MAP_POSITIVE_X + at,
                ut,
              );
          else
            xt(
              F.__webglFramebuffer[at],
              T,
              v,
              i.COLOR_ATTACHMENT0,
              i.TEXTURE_CUBE_MAP_POSITIVE_X + at,
              0,
            );
        (m(v) && p(i.TEXTURE_CUBE_MAP), e.unbindTexture());
      } else if (vt) {
        for (let at = 0, ut = K.length; at < ut; at++) {
          let Vt = K[at],
            j = n.get(Vt);
          (e.bindTexture(i.TEXTURE_2D, j.__webglTexture),
            Ft(i.TEXTURE_2D, Vt),
            xt(
              F.__webglFramebuffer,
              T,
              Vt,
              i.COLOR_ATTACHMENT0 + at,
              i.TEXTURE_2D,
              0,
            ),
            m(Vt) && p(i.TEXTURE_2D));
        }
        e.unbindTexture();
      } else {
        let at = i.TEXTURE_2D;
        if (
          ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) &&
            (at = T.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
          e.bindTexture(at, Y.__webglTexture),
          Ft(at, v),
          v.mipmaps && v.mipmaps.length > 0)
        )
          for (let ut = 0; ut < v.mipmaps.length; ut++)
            xt(F.__webglFramebuffer[ut], T, v, i.COLOR_ATTACHMENT0, at, ut);
        else xt(F.__webglFramebuffer, T, v, i.COLOR_ATTACHMENT0, at, 0);
        (m(v) && p(at), e.unbindTexture());
      }
      T.depthBuffer && It(T);
    }
    function Ht(T) {
      let v = T.textures;
      for (let F = 0, Y = v.length; F < Y; F++) {
        let K = v[F];
        if (m(K)) {
          let $ = E(T),
            vt = n.get(K).__webglTexture;
          (e.bindTexture($, vt), p($), e.unbindTexture());
        }
      }
    }
    let le = [],
      N = [];
    function We(T) {
      if (T.samples > 0) {
        if (zt(T) === !1) {
          let v = T.textures,
            F = T.width,
            Y = T.height,
            K = i.COLOR_BUFFER_BIT,
            $ = T.stencilBuffer
              ? i.DEPTH_STENCIL_ATTACHMENT
              : i.DEPTH_ATTACHMENT,
            vt = n.get(T),
            at = v.length > 1;
          if (at)
            for (let ut = 0; ut < v.length; ut++)
              (e.bindFramebuffer(
                i.FRAMEBUFFER,
                vt.__webglMultisampledFramebuffer,
              ),
                i.framebufferRenderbuffer(
                  i.FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + ut,
                  i.RENDERBUFFER,
                  null,
                ),
                e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglFramebuffer),
                i.framebufferTexture2D(
                  i.DRAW_FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + ut,
                  i.TEXTURE_2D,
                  null,
                  0,
                ));
          (e.bindFramebuffer(
            i.READ_FRAMEBUFFER,
            vt.__webglMultisampledFramebuffer,
          ),
            e.bindFramebuffer(i.DRAW_FRAMEBUFFER, vt.__webglFramebuffer));
          for (let ut = 0; ut < v.length; ut++) {
            if (
              (T.resolveDepthBuffer &&
                (T.depthBuffer && (K |= i.DEPTH_BUFFER_BIT),
                T.stencilBuffer &&
                  T.resolveStencilBuffer &&
                  (K |= i.STENCIL_BUFFER_BIT)),
              at)
            ) {
              i.framebufferRenderbuffer(
                i.READ_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0,
                i.RENDERBUFFER,
                vt.__webglColorRenderbuffer[ut],
              );
              let Vt = n.get(v[ut]).__webglTexture;
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0,
                i.TEXTURE_2D,
                Vt,
                0,
              );
            }
            (i.blitFramebuffer(0, 0, F, Y, 0, 0, F, Y, K, i.NEAREST),
              c === !0 &&
                ((le.length = 0),
                (N.length = 0),
                le.push(i.COLOR_ATTACHMENT0 + ut),
                T.depthBuffer &&
                  T.resolveDepthBuffer === !1 &&
                  (le.push($),
                  N.push($),
                  i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, N)),
                i.invalidateFramebuffer(i.READ_FRAMEBUFFER, le)));
          }
          if (
            (e.bindFramebuffer(i.READ_FRAMEBUFFER, null),
            e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
            at)
          )
            for (let ut = 0; ut < v.length; ut++) {
              (e.bindFramebuffer(
                i.FRAMEBUFFER,
                vt.__webglMultisampledFramebuffer,
              ),
                i.framebufferRenderbuffer(
                  i.FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + ut,
                  i.RENDERBUFFER,
                  vt.__webglColorRenderbuffer[ut],
                ));
              let Vt = n.get(v[ut]).__webglTexture;
              (e.bindFramebuffer(i.FRAMEBUFFER, vt.__webglFramebuffer),
                i.framebufferTexture2D(
                  i.DRAW_FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + ut,
                  i.TEXTURE_2D,
                  Vt,
                  0,
                ));
            }
          e.bindFramebuffer(
            i.DRAW_FRAMEBUFFER,
            vt.__webglMultisampledFramebuffer,
          );
        } else if (T.depthBuffer && T.resolveDepthBuffer === !1 && c) {
          let v = T.stencilBuffer
            ? i.DEPTH_STENCIL_ATTACHMENT
            : i.DEPTH_ATTACHMENT;
          i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [v]);
        }
      }
    }
    function Bt(T) {
      return Math.min(s.maxSamples, T.samples);
    }
    function zt(T) {
      let v = n.get(T);
      return (
        T.samples > 0 &&
        t.has("WEBGL_multisampled_render_to_texture") === !0 &&
        v.__useRenderToTexture !== !1
      );
    }
    function St(T) {
      let v = a.render.frame;
      h.get(T) !== v && (h.set(T, v), T.update());
    }
    function ne(T, v) {
      let F = T.colorSpace,
        Y = T.format,
        K = T.type;
      return (
        T.isCompressedTexture === !0 ||
          T.isVideoTexture === !0 ||
          (F !== Qi &&
            F !== Hn &&
            (Gt.getTransfer(F) === Kt
              ? (Y !== on || K !== An) &&
                console.warn(
                  "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
                )
              : console.error(
                  "THREE.WebGLTextures: Unsupported texture color space:",
                  F,
                ))),
        v
      );
    }
    function bt(T) {
      return (
        typeof HTMLImageElement < "u" && T instanceof HTMLImageElement
          ? ((l.width = T.naturalWidth || T.width),
            (l.height = T.naturalHeight || T.height))
          : typeof VideoFrame < "u" && T instanceof VideoFrame
            ? ((l.width = T.displayWidth), (l.height = T.displayHeight))
            : ((l.width = T.width), (l.height = T.height)),
        l
      );
    }
    ((this.allocateTextureUnit = O),
      (this.resetTextureUnits = k),
      (this.setTexture2D = J),
      (this.setTexture2DArray = W),
      (this.setTexture3D = tt),
      (this.setTextureCube = G),
      (this.rebindTextures = Ot),
      (this.setupRenderTarget = ae),
      (this.updateRenderTargetMipmap = Ht),
      (this.updateMultisampleRenderTarget = We),
      (this.setupDepthRenderbuffer = It),
      (this.setupFrameBufferTexture = xt),
      (this.useMultisampledRTT = zt));
  }
  function mg(i, t) {
    function e(n, s = Hn) {
      let r,
        a = Gt.getTransfer(s);
      if (n === An) return i.UNSIGNED_BYTE;
      if (n === Sc) return i.UNSIGNED_SHORT_4_4_4_4;
      if (n === Ec) return i.UNSIGNED_SHORT_5_5_5_1;
      if (n === Ch) return i.UNSIGNED_INT_5_9_9_9_REV;
      if (n === Th) return i.BYTE;
      if (n === Ah) return i.SHORT;
      if (n === Ms) return i.UNSIGNED_SHORT;
      if (n === bc) return i.INT;
      if (n === fi) return i.UNSIGNED_INT;
      if (n === fn) return i.FLOAT;
      if (n === Ls) return i.HALF_FLOAT;
      if (n === Rh) return i.ALPHA;
      if (n === Ih) return i.RGB;
      if (n === on) return i.RGBA;
      if (n === Ph) return i.LUMINANCE;
      if (n === Lh) return i.LUMINANCE_ALPHA;
      if (n === Hi) return i.DEPTH_COMPONENT;
      if (n === Zi) return i.DEPTH_STENCIL;
      if (n === wc) return i.RED;
      if (n === Tc) return i.RED_INTEGER;
      if (n === Dh) return i.RG;
      if (n === Ac) return i.RG_INTEGER;
      if (n === Cc) return i.RGBA_INTEGER;
      if (n === br || n === Sr || n === Er || n === wr)
        if (a === Kt)
          if (((r = t.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
            if (n === br) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
            if (n === Sr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
            if (n === Er) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
            if (n === wr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
          } else return null;
        else if (((r = t.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
          if (n === br) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
          if (n === Sr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
          if (n === Er) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
          if (n === wr) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
        } else return null;
      if (n === oo || n === co || n === lo || n === ho)
        if (((r = t.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
          if (n === oo) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
          if (n === co) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
          if (n === lo) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
          if (n === ho) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        } else return null;
      if (n === uo || n === fo || n === po)
        if (((r = t.get("WEBGL_compressed_texture_etc")), r !== null)) {
          if (n === uo || n === fo)
            return a === Kt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
          if (n === po)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC
              : r.COMPRESSED_RGBA8_ETC2_EAC;
        } else return null;
      if (
        n === mo ||
        n === go ||
        n === _o ||
        n === xo ||
        n === vo ||
        n === yo ||
        n === Mo ||
        n === bo ||
        n === So ||
        n === Eo ||
        n === wo ||
        n === To ||
        n === Ao ||
        n === Co
      )
        if (((r = t.get("WEBGL_compressed_texture_astc")), r !== null)) {
          if (n === mo)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR
              : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
          if (n === go)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR
              : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
          if (n === _o)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR
              : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
          if (n === xo)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR
              : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
          if (n === vo)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR
              : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
          if (n === yo)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR
              : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
          if (n === Mo)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR
              : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
          if (n === bo)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR
              : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
          if (n === So)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
              : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
          if (n === Eo)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
              : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
          if (n === wo)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
              : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
          if (n === To)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
              : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
          if (n === Ao)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
              : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
          if (n === Co)
            return a === Kt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
              : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
        } else return null;
      if (n === Tr || n === Ro || n === Io)
        if (((r = t.get("EXT_texture_compression_bptc")), r !== null)) {
          if (n === Tr)
            return a === Kt
              ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
              : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
          if (n === Ro) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
          if (n === Io) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
        } else return null;
      if (n === Uh || n === Po || n === Lo || n === Do)
        if (((r = t.get("EXT_texture_compression_rgtc")), r !== null)) {
          if (n === Tr) return r.COMPRESSED_RED_RGTC1_EXT;
          if (n === Po) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
          if (n === Lo) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
          if (n === Do) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
        } else return null;
      return n === Yi ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
    }
    return { convert: e };
  }
  var Zo = class extends Ee {
      constructor(t = []) {
        (super(), (this.isArrayCamera = !0), (this.cameras = t));
      }
    },
    zi = class extends de {
      constructor() {
        (super(), (this.isGroup = !0), (this.type = "Group"));
      }
    },
    gg = { type: "move" },
    xs = class {
      constructor() {
        ((this._targetRay = null), (this._grip = null), (this._hand = null));
      }
      getHandSpace() {
        return (
          this._hand === null &&
            ((this._hand = new zi()),
            (this._hand.matrixAutoUpdate = !1),
            (this._hand.visible = !1),
            (this._hand.joints = {}),
            (this._hand.inputState = { pinching: !1 })),
          this._hand
        );
      }
      getTargetRaySpace() {
        return (
          this._targetRay === null &&
            ((this._targetRay = new zi()),
            (this._targetRay.matrixAutoUpdate = !1),
            (this._targetRay.visible = !1),
            (this._targetRay.hasLinearVelocity = !1),
            (this._targetRay.linearVelocity = new I()),
            (this._targetRay.hasAngularVelocity = !1),
            (this._targetRay.angularVelocity = new I())),
          this._targetRay
        );
      }
      getGripSpace() {
        return (
          this._grip === null &&
            ((this._grip = new zi()),
            (this._grip.matrixAutoUpdate = !1),
            (this._grip.visible = !1),
            (this._grip.hasLinearVelocity = !1),
            (this._grip.linearVelocity = new I()),
            (this._grip.hasAngularVelocity = !1),
            (this._grip.angularVelocity = new I())),
          this._grip
        );
      }
      dispatchEvent(t) {
        return (
          this._targetRay !== null && this._targetRay.dispatchEvent(t),
          this._grip !== null && this._grip.dispatchEvent(t),
          this._hand !== null && this._hand.dispatchEvent(t),
          this
        );
      }
      connect(t) {
        if (t && t.hand) {
          let e = this._hand;
          if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
        }
        return (this.dispatchEvent({ type: "connected", data: t }), this);
      }
      disconnect(t) {
        return (
          this.dispatchEvent({ type: "disconnected", data: t }),
          this._targetRay !== null && (this._targetRay.visible = !1),
          this._grip !== null && (this._grip.visible = !1),
          this._hand !== null && (this._hand.visible = !1),
          this
        );
      }
      update(t, e, n) {
        let s = null,
          r = null,
          a = null,
          o = this._targetRay,
          c = this._grip,
          l = this._hand;
        if (t && e.session.visibilityState !== "visible-blurred") {
          if (l && t.hand) {
            a = !0;
            for (let _ of t.hand.values()) {
              let m = e.getJointPose(_, n),
                p = this._getHandJoint(l, _);
              (m !== null &&
                (p.matrix.fromArray(m.transform.matrix),
                p.matrix.decompose(p.position, p.rotation, p.scale),
                (p.matrixWorldNeedsUpdate = !0),
                (p.jointRadius = m.radius)),
                (p.visible = m !== null));
            }
            let h = l.joints["index-finger-tip"],
              d = l.joints["thumb-tip"],
              u = h.position.distanceTo(d.position),
              f = 0.02,
              g = 0.005;
            l.inputState.pinching && u > f + g
              ? ((l.inputState.pinching = !1),
                this.dispatchEvent({
                  type: "pinchend",
                  handedness: t.handedness,
                  target: this,
                }))
              : !l.inputState.pinching &&
                u <= f - g &&
                ((l.inputState.pinching = !0),
                this.dispatchEvent({
                  type: "pinchstart",
                  handedness: t.handedness,
                  target: this,
                }));
          } else
            c !== null &&
              t.gripSpace &&
              ((r = e.getPose(t.gripSpace, n)),
              r !== null &&
                (c.matrix.fromArray(r.transform.matrix),
                c.matrix.decompose(c.position, c.rotation, c.scale),
                (c.matrixWorldNeedsUpdate = !0),
                r.linearVelocity
                  ? ((c.hasLinearVelocity = !0),
                    c.linearVelocity.copy(r.linearVelocity))
                  : (c.hasLinearVelocity = !1),
                r.angularVelocity
                  ? ((c.hasAngularVelocity = !0),
                    c.angularVelocity.copy(r.angularVelocity))
                  : (c.hasAngularVelocity = !1)));
          o !== null &&
            ((s = e.getPose(t.targetRaySpace, n)),
            s === null && r !== null && (s = r),
            s !== null &&
              (o.matrix.fromArray(s.transform.matrix),
              o.matrix.decompose(o.position, o.rotation, o.scale),
              (o.matrixWorldNeedsUpdate = !0),
              s.linearVelocity
                ? ((o.hasLinearVelocity = !0),
                  o.linearVelocity.copy(s.linearVelocity))
                : (o.hasLinearVelocity = !1),
              s.angularVelocity
                ? ((o.hasAngularVelocity = !0),
                  o.angularVelocity.copy(s.angularVelocity))
                : (o.hasAngularVelocity = !1),
              this.dispatchEvent(gg)));
        }
        return (
          o !== null && (o.visible = s !== null),
          c !== null && (c.visible = r !== null),
          l !== null && (l.visible = a !== null),
          this
        );
      }
      _getHandJoint(t, e) {
        if (t.joints[e.jointName] === void 0) {
          let n = new zi();
          ((n.matrixAutoUpdate = !1),
            (n.visible = !1),
            (t.joints[e.jointName] = n),
            t.add(n));
        }
        return t.joints[e.jointName];
      }
    },
    _g = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
    xg = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
    Jo = class {
      constructor() {
        ((this.texture = null),
          (this.mesh = null),
          (this.depthNear = 0),
          (this.depthFar = 0));
      }
      init(t, e, n) {
        if (this.texture === null) {
          let s = new Re(),
            r = t.properties.get(s);
          ((r.__webglTexture = e.texture),
            (e.depthNear != n.depthNear || e.depthFar != n.depthFar) &&
              ((this.depthNear = e.depthNear), (this.depthFar = e.depthFar)),
            (this.texture = s));
        }
      }
      getMesh(t) {
        if (this.texture !== null && this.mesh === null) {
          let e = t.cameras[0].viewport,
            n = new Ze({
              vertexShader: _g,
              fragmentShader: xg,
              uniforms: {
                depthColor: { value: this.texture },
                depthWidth: { value: e.z },
                depthHeight: { value: e.w },
              },
            });
          this.mesh = new ye(new Je(20, 20), n);
        }
        return this.mesh;
      }
      reset() {
        ((this.texture = null), (this.mesh = null));
      }
      getDepthTexture() {
        return this.texture;
      }
    },
    Ko = class extends Xn {
      constructor(t, e) {
        super();
        let n = this,
          s = null,
          r = 1,
          a = null,
          o = "local-floor",
          c = 1,
          l = null,
          h = null,
          d = null,
          u = null,
          f = null,
          g = null,
          _ = new Jo(),
          m = e.getContextAttributes(),
          p = null,
          E = null,
          b = [],
          x = [],
          C = new pt(),
          w = null,
          A = new Ee();
        A.viewport = new qt();
        let R = new Ee();
        R.viewport = new qt();
        let S = [A, R],
          y = new Zo(),
          P = null,
          k = null;
        ((this.cameraAutoUpdate = !0),
          (this.enabled = !1),
          (this.isPresenting = !1),
          (this.getController = function (q) {
            let et = b[q];
            return (
              et === void 0 && ((et = new xs()), (b[q] = et)),
              et.getTargetRaySpace()
            );
          }),
          (this.getControllerGrip = function (q) {
            let et = b[q];
            return (
              et === void 0 && ((et = new xs()), (b[q] = et)),
              et.getGripSpace()
            );
          }),
          (this.getHand = function (q) {
            let et = b[q];
            return (
              et === void 0 && ((et = new xs()), (b[q] = et)),
              et.getHandSpace()
            );
          }));
        function O(q) {
          let et = x.indexOf(q.inputSource);
          if (et === -1) return;
          let xt = b[et];
          xt !== void 0 &&
            (xt.update(q.inputSource, q.frame, l || a),
            xt.dispatchEvent({ type: q.type, data: q.inputSource }));
        }
        function H() {
          (s.removeEventListener("select", O),
            s.removeEventListener("selectstart", O),
            s.removeEventListener("selectend", O),
            s.removeEventListener("squeeze", O),
            s.removeEventListener("squeezestart", O),
            s.removeEventListener("squeezeend", O),
            s.removeEventListener("end", H),
            s.removeEventListener("inputsourceschange", J));
          for (let q = 0; q < b.length; q++) {
            let et = x[q];
            et !== null && ((x[q] = null), b[q].disconnect(et));
          }
          ((P = null),
            (k = null),
            _.reset(),
            t.setRenderTarget(p),
            (f = null),
            (u = null),
            (d = null),
            (s = null),
            (E = null),
            jt.stop(),
            (n.isPresenting = !1),
            t.setPixelRatio(w),
            t.setSize(C.width, C.height, !1),
            n.dispatchEvent({ type: "sessionend" }));
        }
        ((this.setFramebufferScaleFactor = function (q) {
          ((r = q),
            n.isPresenting === !0 &&
              console.warn(
                "THREE.WebXRManager: Cannot change framebuffer scale while presenting.",
              ));
        }),
          (this.setReferenceSpaceType = function (q) {
            ((o = q),
              n.isPresenting === !0 &&
                console.warn(
                  "THREE.WebXRManager: Cannot change reference space type while presenting.",
                ));
          }),
          (this.getReferenceSpace = function () {
            return l || a;
          }),
          (this.setReferenceSpace = function (q) {
            l = q;
          }),
          (this.getBaseLayer = function () {
            return u !== null ? u : f;
          }),
          (this.getBinding = function () {
            return d;
          }),
          (this.getFrame = function () {
            return g;
          }),
          (this.getSession = function () {
            return s;
          }),
          (this.setSession = async function (q) {
            if (((s = q), s !== null)) {
              if (
                ((p = t.getRenderTarget()),
                s.addEventListener("select", O),
                s.addEventListener("selectstart", O),
                s.addEventListener("selectend", O),
                s.addEventListener("squeeze", O),
                s.addEventListener("squeezestart", O),
                s.addEventListener("squeezeend", O),
                s.addEventListener("end", H),
                s.addEventListener("inputsourceschange", J),
                m.xrCompatible !== !0 && (await e.makeXRCompatible()),
                (w = t.getPixelRatio()),
                t.getSize(C),
                s.renderState.layers === void 0)
              ) {
                let et = {
                  antialias: m.antialias,
                  alpha: !0,
                  depth: m.depth,
                  stencil: m.stencil,
                  framebufferScaleFactor: r,
                };
                ((f = new XRWebGLLayer(s, e, et)),
                  s.updateRenderState({ baseLayer: f }),
                  t.setPixelRatio(1),
                  t.setSize(f.framebufferWidth, f.framebufferHeight, !1),
                  (E = new Cn(f.framebufferWidth, f.framebufferHeight, {
                    format: on,
                    type: An,
                    colorSpace: t.outputColorSpace,
                    stencilBuffer: m.stencil,
                  })));
              } else {
                let et = null,
                  xt = null,
                  rt = null;
                m.depth &&
                  ((rt = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24),
                  (et = m.stencil ? Zi : Hi),
                  (xt = m.stencil ? Yi : fi));
                let wt = {
                  colorFormat: e.RGBA8,
                  depthFormat: rt,
                  scaleFactor: r,
                };
                ((d = new XRWebGLBinding(s, e)),
                  (u = d.createProjectionLayer(wt)),
                  s.updateRenderState({ layers: [u] }),
                  t.setPixelRatio(1),
                  t.setSize(u.textureWidth, u.textureHeight, !1),
                  (E = new Cn(u.textureWidth, u.textureHeight, {
                    format: on,
                    type: An,
                    depthTexture: new Or(
                      u.textureWidth,
                      u.textureHeight,
                      xt,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      et,
                    ),
                    stencilBuffer: m.stencil,
                    colorSpace: t.outputColorSpace,
                    samples: m.antialias ? 4 : 0,
                    resolveDepthBuffer: u.ignoreDepthValues === !1,
                  })));
              }
              ((E.isXRRenderTarget = !0),
                this.setFoveation(c),
                (l = null),
                (a = await s.requestReferenceSpace(o)),
                jt.setContext(s),
                jt.start(),
                (n.isPresenting = !0),
                n.dispatchEvent({ type: "sessionstart" }));
            }
          }),
          (this.getEnvironmentBlendMode = function () {
            if (s !== null) return s.environmentBlendMode;
          }),
          (this.getDepthTexture = function () {
            return _.getDepthTexture();
          }));
        function J(q) {
          for (let et = 0; et < q.removed.length; et++) {
            let xt = q.removed[et],
              rt = x.indexOf(xt);
            rt >= 0 && ((x[rt] = null), b[rt].disconnect(xt));
          }
          for (let et = 0; et < q.added.length; et++) {
            let xt = q.added[et],
              rt = x.indexOf(xt);
            if (rt === -1) {
              for (let It = 0; It < b.length; It++)
                if (It >= x.length) {
                  (x.push(xt), (rt = It));
                  break;
                } else if (x[It] === null) {
                  ((x[It] = xt), (rt = It));
                  break;
                }
              if (rt === -1) break;
            }
            let wt = b[rt];
            wt && wt.connect(xt);
          }
        }
        let W = new I(),
          tt = new I();
        function G(q, et, xt) {
          (W.setFromMatrixPosition(et.matrixWorld),
            tt.setFromMatrixPosition(xt.matrixWorld));
          let rt = W.distanceTo(tt),
            wt = et.projectionMatrix.elements,
            It = xt.projectionMatrix.elements,
            Ot = wt[14] / (wt[10] - 1),
            ae = wt[14] / (wt[10] + 1),
            Ht = (wt[9] + 1) / wt[5],
            le = (wt[9] - 1) / wt[5],
            N = (wt[8] - 1) / wt[0],
            We = (It[8] + 1) / It[0],
            Bt = Ot * N,
            zt = Ot * We,
            St = rt / (-N + We),
            ne = St * -N;
          if (
            (et.matrixWorld.decompose(q.position, q.quaternion, q.scale),
            q.translateX(ne),
            q.translateZ(St),
            q.matrixWorld.compose(q.position, q.quaternion, q.scale),
            q.matrixWorldInverse.copy(q.matrixWorld).invert(),
            wt[10] === -1)
          )
            (q.projectionMatrix.copy(et.projectionMatrix),
              q.projectionMatrixInverse.copy(et.projectionMatrixInverse));
          else {
            let bt = Ot + St,
              T = ae + St,
              v = Bt - ne,
              F = zt + (rt - ne),
              Y = ((Ht * ae) / T) * bt,
              K = ((le * ae) / T) * bt;
            (q.projectionMatrix.makePerspective(v, F, Y, K, bt, T),
              q.projectionMatrixInverse.copy(q.projectionMatrix).invert());
          }
        }
        function st(q, et) {
          (et === null
            ? q.matrixWorld.copy(q.matrix)
            : q.matrixWorld.multiplyMatrices(et.matrixWorld, q.matrix),
            q.matrixWorldInverse.copy(q.matrixWorld).invert());
        }
        this.updateCamera = function (q) {
          if (s === null) return;
          let et = q.near,
            xt = q.far;
          (_.texture !== null &&
            (_.depthNear > 0 && (et = _.depthNear),
            _.depthFar > 0 && (xt = _.depthFar)),
            (y.near = R.near = A.near = et),
            (y.far = R.far = A.far = xt),
            (P !== y.near || k !== y.far) &&
              (s.updateRenderState({ depthNear: y.near, depthFar: y.far }),
              (P = y.near),
              (k = y.far)),
            (A.layers.mask = q.layers.mask | 2),
            (R.layers.mask = q.layers.mask | 4),
            (y.layers.mask = A.layers.mask | R.layers.mask));
          let rt = q.parent,
            wt = y.cameras;
          st(y, rt);
          for (let It = 0; It < wt.length; It++) st(wt[It], rt);
          (wt.length === 2
            ? G(y, A, R)
            : y.projectionMatrix.copy(A.projectionMatrix),
            ht(q, y, rt));
        };
        function ht(q, et, xt) {
          (xt === null
            ? q.matrix.copy(et.matrixWorld)
            : (q.matrix.copy(xt.matrixWorld),
              q.matrix.invert(),
              q.matrix.multiply(et.matrixWorld)),
            q.matrix.decompose(q.position, q.quaternion, q.scale),
            q.updateMatrixWorld(!0),
            q.projectionMatrix.copy(et.projectionMatrix),
            q.projectionMatrixInverse.copy(et.projectionMatrixInverse),
            q.isPerspectiveCamera &&
              ((q.fov = bs * 2 * Math.atan(1 / q.projectionMatrix.elements[5])),
              (q.zoom = 1)));
        }
        ((this.getCamera = function () {
          return y;
        }),
          (this.getFoveation = function () {
            if (!(u === null && f === null)) return c;
          }),
          (this.setFoveation = function (q) {
            ((c = q),
              u !== null && (u.fixedFoveation = q),
              f !== null &&
                f.fixedFoveation !== void 0 &&
                (f.fixedFoveation = q));
          }),
          (this.hasDepthSensing = function () {
            return _.texture !== null;
          }),
          (this.getDepthSensingMesh = function () {
            return _.getMesh(y);
          }));
        let Mt = null;
        function Ft(q, et) {
          if (((h = et.getViewerPose(l || a)), (g = et), h !== null)) {
            let xt = h.views;
            f !== null &&
              (t.setRenderTargetFramebuffer(E, f.framebuffer),
              t.setRenderTarget(E));
            let rt = !1;
            xt.length !== y.cameras.length &&
              ((y.cameras.length = 0), (rt = !0));
            for (let It = 0; It < xt.length; It++) {
              let Ot = xt[It],
                ae = null;
              if (f !== null) ae = f.getViewport(Ot);
              else {
                let le = d.getViewSubImage(u, Ot);
                ((ae = le.viewport),
                  It === 0 &&
                    (t.setRenderTargetTextures(
                      E,
                      le.colorTexture,
                      u.ignoreDepthValues ? void 0 : le.depthStencilTexture,
                    ),
                    t.setRenderTarget(E)));
              }
              let Ht = S[It];
              (Ht === void 0 &&
                ((Ht = new Ee()),
                Ht.layers.enable(It),
                (Ht.viewport = new qt()),
                (S[It] = Ht)),
                Ht.matrix.fromArray(Ot.transform.matrix),
                Ht.matrix.decompose(Ht.position, Ht.quaternion, Ht.scale),
                Ht.projectionMatrix.fromArray(Ot.projectionMatrix),
                Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),
                Ht.viewport.set(ae.x, ae.y, ae.width, ae.height),
                It === 0 &&
                  (y.matrix.copy(Ht.matrix),
                  y.matrix.decompose(y.position, y.quaternion, y.scale)),
                rt === !0 && y.cameras.push(Ht));
            }
            let wt = s.enabledFeatures;
            if (wt && wt.includes("depth-sensing")) {
              let It = d.getDepthInformation(xt[0]);
              It && It.isValid && It.texture && _.init(t, It, s.renderState);
            }
          }
          for (let xt = 0; xt < b.length; xt++) {
            let rt = x[xt],
              wt = b[xt];
            rt !== null && wt !== void 0 && wt.update(rt, et, l || a);
          }
          (Mt && Mt(q, et),
            et.detectedPlanes &&
              n.dispatchEvent({ type: "planesdetected", data: et }),
            (g = null));
        }
        let jt = new zh();
        (jt.setAnimationLoop(Ft),
          (this.setAnimationLoop = function (q) {
            Mt = q;
          }),
          (this.dispose = function () {}));
      }
    },
    ai = new ke(),
    vg = new Yt();
  function yg(i, t) {
    function e(m, p) {
      (m.matrixAutoUpdate === !0 && m.updateMatrix(), p.value.copy(m.matrix));
    }
    function n(m, p) {
      (p.color.getRGB(m.fogColor.value, Bh(i)),
        p.isFog
          ? ((m.fogNear.value = p.near), (m.fogFar.value = p.far))
          : p.isFogExp2 && (m.fogDensity.value = p.density));
    }
    function s(m, p, E, b, x) {
      p.isMeshBasicMaterial || p.isMeshLambertMaterial
        ? r(m, p)
        : p.isMeshToonMaterial
          ? (r(m, p), d(m, p))
          : p.isMeshPhongMaterial
            ? (r(m, p), h(m, p))
            : p.isMeshStandardMaterial
              ? (r(m, p), u(m, p), p.isMeshPhysicalMaterial && f(m, p, x))
              : p.isMeshMatcapMaterial
                ? (r(m, p), g(m, p))
                : p.isMeshDepthMaterial
                  ? r(m, p)
                  : p.isMeshDistanceMaterial
                    ? (r(m, p), _(m, p))
                    : p.isMeshNormalMaterial
                      ? r(m, p)
                      : p.isLineBasicMaterial
                        ? (a(m, p), p.isLineDashedMaterial && o(m, p))
                        : p.isPointsMaterial
                          ? c(m, p, E, b)
                          : p.isSpriteMaterial
                            ? l(m, p)
                            : p.isShadowMaterial
                              ? (m.color.value.copy(p.color),
                                (m.opacity.value = p.opacity))
                              : p.isShaderMaterial &&
                                (p.uniformsNeedUpdate = !1);
    }
    function r(m, p) {
      ((m.opacity.value = p.opacity),
        p.color && m.diffuse.value.copy(p.color),
        p.emissive &&
          m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),
        p.map && ((m.map.value = p.map), e(p.map, m.mapTransform)),
        p.alphaMap &&
          ((m.alphaMap.value = p.alphaMap), e(p.alphaMap, m.alphaMapTransform)),
        p.bumpMap &&
          ((m.bumpMap.value = p.bumpMap),
          e(p.bumpMap, m.bumpMapTransform),
          (m.bumpScale.value = p.bumpScale),
          p.side === Pe && (m.bumpScale.value *= -1)),
        p.normalMap &&
          ((m.normalMap.value = p.normalMap),
          e(p.normalMap, m.normalMapTransform),
          m.normalScale.value.copy(p.normalScale),
          p.side === Pe && m.normalScale.value.negate()),
        p.displacementMap &&
          ((m.displacementMap.value = p.displacementMap),
          e(p.displacementMap, m.displacementMapTransform),
          (m.displacementScale.value = p.displacementScale),
          (m.displacementBias.value = p.displacementBias)),
        p.emissiveMap &&
          ((m.emissiveMap.value = p.emissiveMap),
          e(p.emissiveMap, m.emissiveMapTransform)),
        p.specularMap &&
          ((m.specularMap.value = p.specularMap),
          e(p.specularMap, m.specularMapTransform)),
        p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest));
      let E = t.get(p),
        b = E.envMap,
        x = E.envMapRotation;
      (b &&
        ((m.envMap.value = b),
        ai.copy(x),
        (ai.x *= -1),
        (ai.y *= -1),
        (ai.z *= -1),
        b.isCubeTexture &&
          b.isRenderTargetTexture === !1 &&
          ((ai.y *= -1), (ai.z *= -1)),
        m.envMapRotation.value.setFromMatrix4(vg.makeRotationFromEuler(ai)),
        (m.flipEnvMap.value =
          b.isCubeTexture && b.isRenderTargetTexture === !1 ? -1 : 1),
        (m.reflectivity.value = p.reflectivity),
        (m.ior.value = p.ior),
        (m.refractionRatio.value = p.refractionRatio)),
        p.lightMap &&
          ((m.lightMap.value = p.lightMap),
          (m.lightMapIntensity.value = p.lightMapIntensity),
          e(p.lightMap, m.lightMapTransform)),
        p.aoMap &&
          ((m.aoMap.value = p.aoMap),
          (m.aoMapIntensity.value = p.aoMapIntensity),
          e(p.aoMap, m.aoMapTransform)));
    }
    function a(m, p) {
      (m.diffuse.value.copy(p.color),
        (m.opacity.value = p.opacity),
        p.map && ((m.map.value = p.map), e(p.map, m.mapTransform)));
    }
    function o(m, p) {
      ((m.dashSize.value = p.dashSize),
        (m.totalSize.value = p.dashSize + p.gapSize),
        (m.scale.value = p.scale));
    }
    function c(m, p, E, b) {
      (m.diffuse.value.copy(p.color),
        (m.opacity.value = p.opacity),
        (m.size.value = p.size * E),
        (m.scale.value = b * 0.5),
        p.map && ((m.map.value = p.map), e(p.map, m.uvTransform)),
        p.alphaMap &&
          ((m.alphaMap.value = p.alphaMap), e(p.alphaMap, m.alphaMapTransform)),
        p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest));
    }
    function l(m, p) {
      (m.diffuse.value.copy(p.color),
        (m.opacity.value = p.opacity),
        (m.rotation.value = p.rotation),
        p.map && ((m.map.value = p.map), e(p.map, m.mapTransform)),
        p.alphaMap &&
          ((m.alphaMap.value = p.alphaMap), e(p.alphaMap, m.alphaMapTransform)),
        p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest));
    }
    function h(m, p) {
      (m.specular.value.copy(p.specular),
        (m.shininess.value = Math.max(p.shininess, 1e-4)));
    }
    function d(m, p) {
      p.gradientMap && (m.gradientMap.value = p.gradientMap);
    }
    function u(m, p) {
      ((m.metalness.value = p.metalness),
        p.metalnessMap &&
          ((m.metalnessMap.value = p.metalnessMap),
          e(p.metalnessMap, m.metalnessMapTransform)),
        (m.roughness.value = p.roughness),
        p.roughnessMap &&
          ((m.roughnessMap.value = p.roughnessMap),
          e(p.roughnessMap, m.roughnessMapTransform)),
        p.envMap && (m.envMapIntensity.value = p.envMapIntensity));
    }
    function f(m, p, E) {
      ((m.ior.value = p.ior),
        p.sheen > 0 &&
          (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),
          (m.sheenRoughness.value = p.sheenRoughness),
          p.sheenColorMap &&
            ((m.sheenColorMap.value = p.sheenColorMap),
            e(p.sheenColorMap, m.sheenColorMapTransform)),
          p.sheenRoughnessMap &&
            ((m.sheenRoughnessMap.value = p.sheenRoughnessMap),
            e(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))),
        p.clearcoat > 0 &&
          ((m.clearcoat.value = p.clearcoat),
          (m.clearcoatRoughness.value = p.clearcoatRoughness),
          p.clearcoatMap &&
            ((m.clearcoatMap.value = p.clearcoatMap),
            e(p.clearcoatMap, m.clearcoatMapTransform)),
          p.clearcoatRoughnessMap &&
            ((m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap),
            e(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)),
          p.clearcoatNormalMap &&
            ((m.clearcoatNormalMap.value = p.clearcoatNormalMap),
            e(p.clearcoatNormalMap, m.clearcoatNormalMapTransform),
            m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),
            p.side === Pe && m.clearcoatNormalScale.value.negate())),
        p.dispersion > 0 && (m.dispersion.value = p.dispersion),
        p.iridescence > 0 &&
          ((m.iridescence.value = p.iridescence),
          (m.iridescenceIOR.value = p.iridescenceIOR),
          (m.iridescenceThicknessMinimum.value =
            p.iridescenceThicknessRange[0]),
          (m.iridescenceThicknessMaximum.value =
            p.iridescenceThicknessRange[1]),
          p.iridescenceMap &&
            ((m.iridescenceMap.value = p.iridescenceMap),
            e(p.iridescenceMap, m.iridescenceMapTransform)),
          p.iridescenceThicknessMap &&
            ((m.iridescenceThicknessMap.value = p.iridescenceThicknessMap),
            e(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))),
        p.transmission > 0 &&
          ((m.transmission.value = p.transmission),
          (m.transmissionSamplerMap.value = E.texture),
          m.transmissionSamplerSize.value.set(E.width, E.height),
          p.transmissionMap &&
            ((m.transmissionMap.value = p.transmissionMap),
            e(p.transmissionMap, m.transmissionMapTransform)),
          (m.thickness.value = p.thickness),
          p.thicknessMap &&
            ((m.thicknessMap.value = p.thicknessMap),
            e(p.thicknessMap, m.thicknessMapTransform)),
          (m.attenuationDistance.value = p.attenuationDistance),
          m.attenuationColor.value.copy(p.attenuationColor)),
        p.anisotropy > 0 &&
          (m.anisotropyVector.value.set(
            p.anisotropy * Math.cos(p.anisotropyRotation),
            p.anisotropy * Math.sin(p.anisotropyRotation),
          ),
          p.anisotropyMap &&
            ((m.anisotropyMap.value = p.anisotropyMap),
            e(p.anisotropyMap, m.anisotropyMapTransform))),
        (m.specularIntensity.value = p.specularIntensity),
        m.specularColor.value.copy(p.specularColor),
        p.specularColorMap &&
          ((m.specularColorMap.value = p.specularColorMap),
          e(p.specularColorMap, m.specularColorMapTransform)),
        p.specularIntensityMap &&
          ((m.specularIntensityMap.value = p.specularIntensityMap),
          e(p.specularIntensityMap, m.specularIntensityMapTransform)));
    }
    function g(m, p) {
      p.matcap && (m.matcap.value = p.matcap);
    }
    function _(m, p) {
      let E = t.get(p).light;
      (m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),
        (m.nearDistance.value = E.shadow.camera.near),
        (m.farDistance.value = E.shadow.camera.far));
    }
    return { refreshFogUniforms: n, refreshMaterialUniforms: s };
  }
  function Mg(i, t, e, n) {
    let s = {},
      r = {},
      a = [],
      o = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
    function c(E, b) {
      let x = b.program;
      n.uniformBlockBinding(E, x);
    }
    function l(E, b) {
      let x = s[E.id];
      x === void 0 &&
        (g(E), (x = h(E)), (s[E.id] = x), E.addEventListener("dispose", m));
      let C = b.program;
      n.updateUBOMapping(E, C);
      let w = t.render.frame;
      r[E.id] !== w && (u(E), (r[E.id] = w));
    }
    function h(E) {
      let b = d();
      E.__bindingPointIndex = b;
      let x = i.createBuffer(),
        C = E.__size,
        w = E.usage;
      return (
        i.bindBuffer(i.UNIFORM_BUFFER, x),
        i.bufferData(i.UNIFORM_BUFFER, C, w),
        i.bindBuffer(i.UNIFORM_BUFFER, null),
        i.bindBufferBase(i.UNIFORM_BUFFER, b, x),
        x
      );
    }
    function d() {
      for (let E = 0; E < o; E++)
        if (a.indexOf(E) === -1) return (a.push(E), E);
      return (
        console.error(
          "THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.",
        ),
        0
      );
    }
    function u(E) {
      let b = s[E.id],
        x = E.uniforms,
        C = E.__cache;
      i.bindBuffer(i.UNIFORM_BUFFER, b);
      for (let w = 0, A = x.length; w < A; w++) {
        let R = Array.isArray(x[w]) ? x[w] : [x[w]];
        for (let S = 0, y = R.length; S < y; S++) {
          let P = R[S];
          if (f(P, w, S, C) === !0) {
            let k = P.__offset,
              O = Array.isArray(P.value) ? P.value : [P.value],
              H = 0;
            for (let J = 0; J < O.length; J++) {
              let W = O[J],
                tt = _(W);
              typeof W == "number" || typeof W == "boolean"
                ? ((P.__data[0] = W),
                  i.bufferSubData(i.UNIFORM_BUFFER, k + H, P.__data))
                : W.isMatrix3
                  ? ((P.__data[0] = W.elements[0]),
                    (P.__data[1] = W.elements[1]),
                    (P.__data[2] = W.elements[2]),
                    (P.__data[3] = 0),
                    (P.__data[4] = W.elements[3]),
                    (P.__data[5] = W.elements[4]),
                    (P.__data[6] = W.elements[5]),
                    (P.__data[7] = 0),
                    (P.__data[8] = W.elements[6]),
                    (P.__data[9] = W.elements[7]),
                    (P.__data[10] = W.elements[8]),
                    (P.__data[11] = 0))
                  : (W.toArray(P.__data, H),
                    (H += tt.storage / Float32Array.BYTES_PER_ELEMENT));
            }
            i.bufferSubData(i.UNIFORM_BUFFER, k, P.__data);
          }
        }
      }
      i.bindBuffer(i.UNIFORM_BUFFER, null);
    }
    function f(E, b, x, C) {
      let w = E.value,
        A = b + "_" + x;
      if (C[A] === void 0)
        return (
          typeof w == "number" || typeof w == "boolean"
            ? (C[A] = w)
            : (C[A] = w.clone()),
          !0
        );
      {
        let R = C[A];
        if (typeof w == "number" || typeof w == "boolean") {
          if (R !== w) return ((C[A] = w), !0);
        } else if (R.equals(w) === !1) return (R.copy(w), !0);
      }
      return !1;
    }
    function g(E) {
      let b = E.uniforms,
        x = 0,
        C = 16;
      for (let A = 0, R = b.length; A < R; A++) {
        let S = Array.isArray(b[A]) ? b[A] : [b[A]];
        for (let y = 0, P = S.length; y < P; y++) {
          let k = S[y],
            O = Array.isArray(k.value) ? k.value : [k.value];
          for (let H = 0, J = O.length; H < J; H++) {
            let W = O[H],
              tt = _(W),
              G = x % C,
              st = G % tt.boundary,
              ht = G + st;
            ((x += st),
              ht !== 0 && C - ht < tt.storage && (x += C - ht),
              (k.__data = new Float32Array(
                tt.storage / Float32Array.BYTES_PER_ELEMENT,
              )),
              (k.__offset = x),
              (x += tt.storage));
          }
        }
      }
      let w = x % C;
      return (w > 0 && (x += C - w), (E.__size = x), (E.__cache = {}), this);
    }
    function _(E) {
      let b = { boundary: 0, storage: 0 };
      return (
        typeof E == "number" || typeof E == "boolean"
          ? ((b.boundary = 4), (b.storage = 4))
          : E.isVector2
            ? ((b.boundary = 8), (b.storage = 8))
            : E.isVector3 || E.isColor
              ? ((b.boundary = 16), (b.storage = 12))
              : E.isVector4
                ? ((b.boundary = 16), (b.storage = 16))
                : E.isMatrix3
                  ? ((b.boundary = 48), (b.storage = 48))
                  : E.isMatrix4
                    ? ((b.boundary = 64), (b.storage = 64))
                    : E.isTexture
                      ? console.warn(
                          "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.",
                        )
                      : console.warn(
                          "THREE.WebGLRenderer: Unsupported uniform value type.",
                          E,
                        ),
        b
      );
    }
    function m(E) {
      let b = E.target;
      b.removeEventListener("dispose", m);
      let x = a.indexOf(b.__bindingPointIndex);
      (a.splice(x, 1), i.deleteBuffer(s[b.id]), delete s[b.id], delete r[b.id]);
    }
    function p() {
      for (let E in s) i.deleteBuffer(s[E]);
      ((a = []), (s = {}), (r = {}));
    }
    return { bind: c, update: l, dispose: p };
  }
  var Br = class {
    constructor(t = {}) {
      let {
        canvas: e = Ed(),
        context: n = null,
        depth: s = !0,
        stencil: r = !1,
        alpha: a = !1,
        antialias: o = !1,
        premultipliedAlpha: c = !0,
        preserveDrawingBuffer: l = !1,
        powerPreference: h = "default",
        failIfMajorPerformanceCaveat: d = !1,
        reverseDepthBuffer: u = !1,
      } = t;
      this.isWebGLRenderer = !0;
      let f;
      if (n !== null) {
        if (
          typeof WebGLRenderingContext < "u" &&
          n instanceof WebGLRenderingContext
        )
          throw new Error(
            "THREE.WebGLRenderer: WebGL 1 is not supported since r163.",
          );
        f = n.getContextAttributes().alpha;
      } else f = a;
      let g = new Uint32Array(4),
        _ = new Int32Array(4),
        m = null,
        p = null,
        E = [],
        b = [];
      ((this.domElement = e),
        (this.debug = { checkShaderErrors: !0, onShaderError: null }),
        (this.autoClear = !0),
        (this.autoClearColor = !0),
        (this.autoClearDepth = !0),
        (this.autoClearStencil = !0),
        (this.sortObjects = !0),
        (this.clippingPlanes = []),
        (this.localClippingEnabled = !1),
        (this._outputColorSpace = fe),
        (this.toneMapping = Gn),
        (this.toneMappingExposure = 1));
      let x = this,
        C = !1,
        w = 0,
        A = 0,
        R = null,
        S = -1,
        y = null,
        P = new qt(),
        k = new qt(),
        O = null,
        H = new Tt(0),
        J = 0,
        W = e.width,
        tt = e.height,
        G = 1,
        st = null,
        ht = null,
        Mt = new qt(0, 0, W, tt),
        Ft = new qt(0, 0, W, tt),
        jt = !1,
        q = new ws(),
        et = !1,
        xt = !1,
        rt = new Yt(),
        wt = new Yt(),
        It = new I(),
        Ot = new qt(),
        ae = {
          background: null,
          fog: null,
          environment: null,
          overrideMaterial: null,
          isScene: !0,
        },
        Ht = !1;
      function le() {
        return R === null ? G : 1;
      }
      let N = n;
      function We(M, D) {
        return e.getContext(M, D);
      }
      try {
        let M = {
          alpha: !0,
          depth: s,
          stencil: r,
          antialias: o,
          premultipliedAlpha: c,
          preserveDrawingBuffer: l,
          powerPreference: h,
          failIfMajorPerformanceCaveat: d,
        };
        if (
          ("setAttribute" in e &&
            e.setAttribute("data-engine", "three.js r170"),
          e.addEventListener("webglcontextlost", Z, !1),
          e.addEventListener("webglcontextrestored", lt, !1),
          e.addEventListener("webglcontextcreationerror", ot, !1),
          N === null)
        ) {
          let D = "webgl2";
          if (((N = We(D, M)), N === null))
            throw We(D)
              ? new Error(
                  "Error creating WebGL context with your selected attributes.",
                )
              : new Error("Error creating WebGL context.");
        }
      } catch (M) {
        throw (console.error("THREE.WebGLRenderer: " + M.message), M);
      }
      let Bt,
        zt,
        St,
        ne,
        bt,
        T,
        v,
        F,
        Y,
        K,
        $,
        vt,
        at,
        ut,
        Vt,
        j,
        dt,
        Et,
        Ct,
        ft,
        kt,
        Ut,
        Qt,
        L;
      function it() {
        ((Bt = new Om(N)),
          Bt.init(),
          (Ut = new mg(N, Bt)),
          (zt = new Pm(N, Bt, t, Ut)),
          (St = new dg(N, Bt)),
          zt.reverseDepthBuffer && u && St.buffers.depth.setReversed(!0),
          (ne = new km(N)),
          (bt = new Q0()),
          (T = new pg(N, Bt, St, bt, zt, Ut, ne)),
          (v = new Dm(x)),
          (F = new Fm(x)),
          (Y = new $d(N)),
          (Qt = new Rm(N, Y)),
          (K = new Bm(N, Y, ne, Qt)),
          ($ = new Vm(N, K, Y, ne)),
          (Ct = new Hm(N, zt, T)),
          (j = new Lm(bt)),
          (vt = new j0(x, v, F, Bt, zt, Qt, j)),
          (at = new yg(x, bt)),
          (ut = new eg()),
          (Vt = new og(Bt)),
          (Et = new Cm(x, v, F, St, $, f, c)),
          (dt = new hg(x, $, zt)),
          (L = new Mg(N, ne, zt, St)),
          (ft = new Im(N, Bt, ne)),
          (kt = new zm(N, Bt, ne)),
          (ne.programs = vt.programs),
          (x.capabilities = zt),
          (x.extensions = Bt),
          (x.properties = bt),
          (x.renderLists = ut),
          (x.shadowMap = dt),
          (x.state = St),
          (x.info = ne));
      }
      it();
      let V = new Ko(x, N);
      ((this.xr = V),
        (this.getContext = function () {
          return N;
        }),
        (this.getContextAttributes = function () {
          return N.getContextAttributes();
        }),
        (this.forceContextLoss = function () {
          let M = Bt.get("WEBGL_lose_context");
          M && M.loseContext();
        }),
        (this.forceContextRestore = function () {
          let M = Bt.get("WEBGL_lose_context");
          M && M.restoreContext();
        }),
        (this.getPixelRatio = function () {
          return G;
        }),
        (this.setPixelRatio = function (M) {
          M !== void 0 && ((G = M), this.setSize(W, tt, !1));
        }),
        (this.getSize = function (M) {
          return M.set(W, tt);
        }),
        (this.setSize = function (M, D, B = !0) {
          if (V.isPresenting) {
            console.warn(
              "THREE.WebGLRenderer: Can't change size while VR device is presenting.",
            );
            return;
          }
          ((W = M),
            (tt = D),
            (e.width = Math.floor(M * G)),
            (e.height = Math.floor(D * G)),
            B === !0 &&
              ((e.style.width = M + "px"), (e.style.height = D + "px")),
            this.setViewport(0, 0, M, D));
        }),
        (this.getDrawingBufferSize = function (M) {
          return M.set(W * G, tt * G).floor();
        }),
        (this.setDrawingBufferSize = function (M, D, B) {
          ((W = M),
            (tt = D),
            (G = B),
            (e.width = Math.floor(M * B)),
            (e.height = Math.floor(D * B)),
            this.setViewport(0, 0, M, D));
        }),
        (this.getCurrentViewport = function (M) {
          return M.copy(P);
        }),
        (this.getViewport = function (M) {
          return M.copy(Mt);
        }),
        (this.setViewport = function (M, D, B, z) {
          (M.isVector4 ? Mt.set(M.x, M.y, M.z, M.w) : Mt.set(M, D, B, z),
            St.viewport(P.copy(Mt).multiplyScalar(G).round()));
        }),
        (this.getScissor = function (M) {
          return M.copy(Ft);
        }),
        (this.setScissor = function (M, D, B, z) {
          (M.isVector4 ? Ft.set(M.x, M.y, M.z, M.w) : Ft.set(M, D, B, z),
            St.scissor(k.copy(Ft).multiplyScalar(G).round()));
        }),
        (this.getScissorTest = function () {
          return jt;
        }),
        (this.setScissorTest = function (M) {
          St.setScissorTest((jt = M));
        }),
        (this.setOpaqueSort = function (M) {
          st = M;
        }),
        (this.setTransparentSort = function (M) {
          ht = M;
        }),
        (this.getClearColor = function (M) {
          return M.copy(Et.getClearColor());
        }),
        (this.setClearColor = function () {
          Et.setClearColor.apply(Et, arguments);
        }),
        (this.getClearAlpha = function () {
          return Et.getClearAlpha();
        }),
        (this.setClearAlpha = function () {
          Et.setClearAlpha.apply(Et, arguments);
        }),
        (this.clear = function (M = !0, D = !0, B = !0) {
          let z = 0;
          if (M) {
            let U = !1;
            if (R !== null) {
              let Q = R.texture.format;
              U = Q === Cc || Q === Ac || Q === Tc;
            }
            if (U) {
              let Q = R.texture.type,
                ct =
                  Q === An ||
                  Q === fi ||
                  Q === Ms ||
                  Q === Yi ||
                  Q === Sc ||
                  Q === Ec,
                mt = Et.getClearColor(),
                gt = Et.getClearAlpha(),
                Rt = mt.r,
                Lt = mt.g,
                _t = mt.b;
              ct
                ? ((g[0] = Rt),
                  (g[1] = Lt),
                  (g[2] = _t),
                  (g[3] = gt),
                  N.clearBufferuiv(N.COLOR, 0, g))
                : ((_[0] = Rt),
                  (_[1] = Lt),
                  (_[2] = _t),
                  (_[3] = gt),
                  N.clearBufferiv(N.COLOR, 0, _));
            } else z |= N.COLOR_BUFFER_BIT;
          }
          (D && (z |= N.DEPTH_BUFFER_BIT),
            B &&
              ((z |= N.STENCIL_BUFFER_BIT),
              this.state.buffers.stencil.setMask(4294967295)),
            N.clear(z));
        }),
        (this.clearColor = function () {
          this.clear(!0, !1, !1);
        }),
        (this.clearDepth = function () {
          this.clear(!1, !0, !1);
        }),
        (this.clearStencil = function () {
          this.clear(!1, !1, !0);
        }),
        (this.dispose = function () {
          (e.removeEventListener("webglcontextlost", Z, !1),
            e.removeEventListener("webglcontextrestored", lt, !1),
            e.removeEventListener("webglcontextcreationerror", ot, !1),
            ut.dispose(),
            Vt.dispose(),
            bt.dispose(),
            v.dispose(),
            F.dispose(),
            $.dispose(),
            Qt.dispose(),
            L.dispose(),
            vt.dispose(),
            V.dispose(),
            V.removeEventListener("sessionstart", il),
            V.removeEventListener("sessionend", sl),
            ti.stop());
        }));
      function Z(M) {
        (M.preventDefault(),
          console.log("THREE.WebGLRenderer: Context Lost."),
          (C = !0));
      }
      function lt() {
        (console.log("THREE.WebGLRenderer: Context Restored."), (C = !1));
        let M = ne.autoReset,
          D = dt.enabled,
          B = dt.autoUpdate,
          z = dt.needsUpdate,
          U = dt.type;
        (it(),
          (ne.autoReset = M),
          (dt.enabled = D),
          (dt.autoUpdate = B),
          (dt.needsUpdate = z),
          (dt.type = U));
      }
      function ot(M) {
        console.error(
          "THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",
          M.statusMessage,
        );
      }
      function Pt(M) {
        let D = M.target;
        (D.removeEventListener("dispose", Pt), oe(D));
      }
      function oe(M) {
        (Me(M), bt.remove(M));
      }
      function Me(M) {
        let D = bt.get(M).programs;
        D !== void 0 &&
          (D.forEach(function (B) {
            vt.releaseProgram(B);
          }),
          M.isShaderMaterial && vt.releaseShaderCache(M));
      }
      this.renderBufferDirect = function (M, D, B, z, U, Q) {
        D === null && (D = ae);
        let ct = U.isMesh && U.matrixWorld.determinant() < 0,
          mt = vu(M, D, B, z, U);
        St.setMaterial(z, ct);
        let gt = B.index,
          Rt = 1;
        if (z.wireframe === !0) {
          if (((gt = K.getWireframeAttribute(B)), gt === void 0)) return;
          Rt = 2;
        }
        let Lt = B.drawRange,
          _t = B.attributes.position,
          Wt = Lt.start * Rt,
          te = (Lt.start + Lt.count) * Rt;
        (Q !== null &&
          ((Wt = Math.max(Wt, Q.start * Rt)),
          (te = Math.min(te, (Q.start + Q.count) * Rt))),
          gt !== null
            ? ((Wt = Math.max(Wt, 0)), (te = Math.min(te, gt.count)))
            : _t != null &&
              ((Wt = Math.max(Wt, 0)), (te = Math.min(te, _t.count))));
        let ie = te - Wt;
        if (ie < 0 || ie === 1 / 0) return;
        Qt.setup(U, z, mt, B, gt);
        let Ie,
          Xt = ft;
        if (
          (gt !== null && ((Ie = Y.get(gt)), (Xt = kt), Xt.setIndex(Ie)),
          U.isMesh)
        )
          z.wireframe === !0
            ? (St.setLineWidth(z.wireframeLinewidth * le()),
              Xt.setMode(N.LINES))
            : Xt.setMode(N.TRIANGLES);
        else if (U.isLine) {
          let yt = z.linewidth;
          (yt === void 0 && (yt = 1),
            St.setLineWidth(yt * le()),
            U.isLineSegments
              ? Xt.setMode(N.LINES)
              : U.isLineLoop
                ? Xt.setMode(N.LINE_LOOP)
                : Xt.setMode(N.LINE_STRIP));
        } else
          U.isPoints
            ? Xt.setMode(N.POINTS)
            : U.isSprite && Xt.setMode(N.TRIANGLES);
        if (U.isBatchedMesh)
          if (U._multiDrawInstances !== null)
            Xt.renderMultiDrawInstances(
              U._multiDrawStarts,
              U._multiDrawCounts,
              U._multiDrawCount,
              U._multiDrawInstances,
            );
          else if (Bt.get("WEBGL_multi_draw"))
            Xt.renderMultiDraw(
              U._multiDrawStarts,
              U._multiDrawCounts,
              U._multiDrawCount,
            );
          else {
            let yt = U._multiDrawStarts,
              _n = U._multiDrawCounts,
              $t = U._multiDrawCount,
              tn = gt ? Y.get(gt).bytesPerElement : 1,
              yi = bt.get(z).currentProgram.getUniforms();
            for (let Ne = 0; Ne < $t; Ne++)
              (yi.setValue(N, "_gl_DrawID", Ne),
                Xt.render(yt[Ne] / tn, _n[Ne]));
          }
        else if (U.isInstancedMesh) Xt.renderInstances(Wt, ie, U.count);
        else if (B.isInstancedBufferGeometry) {
          let yt = B._maxInstanceCount !== void 0 ? B._maxInstanceCount : 1 / 0,
            _n = Math.min(B.instanceCount, yt);
          Xt.renderInstances(Wt, ie, _n);
        } else Xt.render(Wt, ie);
      };
      function Zt(M, D, B) {
        M.transparent === !0 && M.side === an && M.forceSinglePass === !1
          ? ((M.side = Pe),
            (M.needsUpdate = !0),
            Ys(M, D, B),
            (M.side = Wn),
            (M.needsUpdate = !0),
            Ys(M, D, B),
            (M.side = an))
          : Ys(M, D, B);
      }
      ((this.compile = function (M, D, B = null) {
        (B === null && (B = M),
          (p = Vt.get(B)),
          p.init(D),
          b.push(p),
          B.traverseVisible(function (U) {
            U.isLight &&
              U.layers.test(D.layers) &&
              (p.pushLight(U), U.castShadow && p.pushShadow(U));
          }),
          M !== B &&
            M.traverseVisible(function (U) {
              U.isLight &&
                U.layers.test(D.layers) &&
                (p.pushLight(U), U.castShadow && p.pushShadow(U));
            }),
          p.setupLights());
        let z = new Set();
        return (
          M.traverse(function (U) {
            if (!(U.isMesh || U.isPoints || U.isLine || U.isSprite)) return;
            let Q = U.material;
            if (Q)
              if (Array.isArray(Q))
                for (let ct = 0; ct < Q.length; ct++) {
                  let mt = Q[ct];
                  (Zt(mt, B, U), z.add(mt));
                }
              else (Zt(Q, B, U), z.add(Q));
          }),
          b.pop(),
          (p = null),
          z
        );
      }),
        (this.compileAsync = function (M, D, B = null) {
          let z = this.compile(M, D, B);
          return new Promise((U) => {
            function Q() {
              if (
                (z.forEach(function (ct) {
                  bt.get(ct).currentProgram.isReady() && z.delete(ct);
                }),
                z.size === 0)
              ) {
                U(M);
                return;
              }
              setTimeout(Q, 10);
            }
            Bt.get("KHR_parallel_shader_compile") !== null
              ? Q()
              : setTimeout(Q, 10);
          });
        }));
      let Qe = null;
      function gn(M) {
        Qe && Qe(M);
      }
      function il() {
        ti.stop();
      }
      function sl() {
        ti.start();
      }
      let ti = new zh();
      (ti.setAnimationLoop(gn),
        typeof self < "u" && ti.setContext(self),
        (this.setAnimationLoop = function (M) {
          ((Qe = M),
            V.setAnimationLoop(M),
            M === null ? ti.stop() : ti.start());
        }),
        V.addEventListener("sessionstart", il),
        V.addEventListener("sessionend", sl),
        (this.render = function (M, D) {
          if (D !== void 0 && D.isCamera !== !0) {
            console.error(
              "THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.",
            );
            return;
          }
          if (C === !0) return;
          if (
            (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(),
            D.parent === null &&
              D.matrixWorldAutoUpdate === !0 &&
              D.updateMatrixWorld(),
            V.enabled === !0 &&
              V.isPresenting === !0 &&
              (V.cameraAutoUpdate === !0 && V.updateCamera(D),
              (D = V.getCamera())),
            M.isScene === !0 && M.onBeforeRender(x, M, D, R),
            (p = Vt.get(M, b.length)),
            p.init(D),
            b.push(p),
            wt.multiplyMatrices(D.projectionMatrix, D.matrixWorldInverse),
            q.setFromProjectionMatrix(wt),
            (xt = this.localClippingEnabled),
            (et = j.init(this.clippingPlanes, xt)),
            (m = ut.get(M, E.length)),
            m.init(),
            E.push(m),
            V.enabled === !0 && V.isPresenting === !0)
          ) {
            let Q = x.xr.getDepthSensingMesh();
            Q !== null && da(Q, D, -1 / 0, x.sortObjects);
          }
          (da(M, D, 0, x.sortObjects),
            m.finish(),
            x.sortObjects === !0 && m.sort(st, ht),
            (Ht =
              V.enabled === !1 ||
              V.isPresenting === !1 ||
              V.hasDepthSensing() === !1),
            Ht && Et.addToRenderList(m, M),
            this.info.render.frame++,
            et === !0 && j.beginShadows());
          let B = p.state.shadowsArray;
          (dt.render(B, M, D),
            et === !0 && j.endShadows(),
            this.info.autoReset === !0 && this.info.reset());
          let z = m.opaque,
            U = m.transmissive;
          if ((p.setupLights(), D.isArrayCamera)) {
            let Q = D.cameras;
            if (U.length > 0)
              for (let ct = 0, mt = Q.length; ct < mt; ct++) {
                let gt = Q[ct];
                al(z, U, M, gt);
              }
            Ht && Et.render(M);
            for (let ct = 0, mt = Q.length; ct < mt; ct++) {
              let gt = Q[ct];
              rl(m, M, gt, gt.viewport);
            }
          } else
            (U.length > 0 && al(z, U, M, D), Ht && Et.render(M), rl(m, M, D));
          (R !== null &&
            (T.updateMultisampleRenderTarget(R), T.updateRenderTargetMipmap(R)),
            M.isScene === !0 && M.onAfterRender(x, M, D),
            Qt.resetDefaultState(),
            (S = -1),
            (y = null),
            b.pop(),
            b.length > 0
              ? ((p = b[b.length - 1]),
                et === !0 && j.setGlobalState(x.clippingPlanes, p.state.camera))
              : (p = null),
            E.pop(),
            E.length > 0 ? (m = E[E.length - 1]) : (m = null));
        }));
      function da(M, D, B, z) {
        if (M.visible === !1) return;
        if (M.layers.test(D.layers)) {
          if (M.isGroup) B = M.renderOrder;
          else if (M.isLOD) M.autoUpdate === !0 && M.update(D);
          else if (M.isLight) (p.pushLight(M), M.castShadow && p.pushShadow(M));
          else if (M.isSprite) {
            if (!M.frustumCulled || q.intersectsSprite(M)) {
              z && Ot.setFromMatrixPosition(M.matrixWorld).applyMatrix4(wt);
              let ct = $.update(M),
                mt = M.material;
              mt.visible && m.push(M, ct, mt, B, Ot.z, null);
            }
          } else if (
            (M.isMesh || M.isLine || M.isPoints) &&
            (!M.frustumCulled || q.intersectsObject(M))
          ) {
            let ct = $.update(M),
              mt = M.material;
            if (
              (z &&
                (M.boundingSphere !== void 0
                  ? (M.boundingSphere === null && M.computeBoundingSphere(),
                    Ot.copy(M.boundingSphere.center))
                  : (ct.boundingSphere === null && ct.computeBoundingSphere(),
                    Ot.copy(ct.boundingSphere.center)),
                Ot.applyMatrix4(M.matrixWorld).applyMatrix4(wt)),
              Array.isArray(mt))
            ) {
              let gt = ct.groups;
              for (let Rt = 0, Lt = gt.length; Rt < Lt; Rt++) {
                let _t = gt[Rt],
                  Wt = mt[_t.materialIndex];
                Wt && Wt.visible && m.push(M, ct, Wt, B, Ot.z, _t);
              }
            } else mt.visible && m.push(M, ct, mt, B, Ot.z, null);
          }
        }
        let Q = M.children;
        for (let ct = 0, mt = Q.length; ct < mt; ct++) da(Q[ct], D, B, z);
      }
      function rl(M, D, B, z) {
        let U = M.opaque,
          Q = M.transmissive,
          ct = M.transparent;
        (p.setupLightsView(B),
          et === !0 && j.setGlobalState(x.clippingPlanes, B),
          z && St.viewport(P.copy(z)),
          U.length > 0 && qs(U, D, B),
          Q.length > 0 && qs(Q, D, B),
          ct.length > 0 && qs(ct, D, B),
          St.buffers.depth.setTest(!0),
          St.buffers.depth.setMask(!0),
          St.buffers.color.setMask(!0),
          St.setPolygonOffset(!1));
      }
      function al(M, D, B, z) {
        if ((B.isScene === !0 ? B.overrideMaterial : null) !== null) return;
        p.state.transmissionRenderTarget[z.id] === void 0 &&
          (p.state.transmissionRenderTarget[z.id] = new Cn(1, 1, {
            generateMipmaps: !0,
            type:
              Bt.has("EXT_color_buffer_half_float") ||
              Bt.has("EXT_color_buffer_float")
                ? Ls
                : An,
            minFilter: di,
            samples: 4,
            stencilBuffer: r,
            resolveDepthBuffer: !1,
            resolveStencilBuffer: !1,
            colorSpace: Gt.workingColorSpace,
          }));
        let Q = p.state.transmissionRenderTarget[z.id],
          ct = z.viewport || P;
        Q.setSize(ct.z, ct.w);
        let mt = x.getRenderTarget();
        (x.setRenderTarget(Q),
          x.getClearColor(H),
          (J = x.getClearAlpha()),
          J < 1 && x.setClearColor(16777215, 0.5),
          x.clear(),
          Ht && Et.render(B));
        let gt = x.toneMapping;
        x.toneMapping = Gn;
        let Rt = z.viewport;
        if (
          (z.viewport !== void 0 && (z.viewport = void 0),
          p.setupLightsView(z),
          et === !0 && j.setGlobalState(x.clippingPlanes, z),
          qs(M, B, z),
          T.updateMultisampleRenderTarget(Q),
          T.updateRenderTargetMipmap(Q),
          Bt.has("WEBGL_multisampled_render_to_texture") === !1)
        ) {
          let Lt = !1;
          for (let _t = 0, Wt = D.length; _t < Wt; _t++) {
            let te = D[_t],
              ie = te.object,
              Ie = te.geometry,
              Xt = te.material,
              yt = te.group;
            if (Xt.side === an && ie.layers.test(z.layers)) {
              let _n = Xt.side;
              ((Xt.side = Pe),
                (Xt.needsUpdate = !0),
                ol(ie, B, z, Ie, Xt, yt),
                (Xt.side = _n),
                (Xt.needsUpdate = !0),
                (Lt = !0));
            }
          }
          Lt === !0 &&
            (T.updateMultisampleRenderTarget(Q), T.updateRenderTargetMipmap(Q));
        }
        (x.setRenderTarget(mt),
          x.setClearColor(H, J),
          Rt !== void 0 && (z.viewport = Rt),
          (x.toneMapping = gt));
      }
      function qs(M, D, B) {
        let z = D.isScene === !0 ? D.overrideMaterial : null;
        for (let U = 0, Q = M.length; U < Q; U++) {
          let ct = M[U],
            mt = ct.object,
            gt = ct.geometry,
            Rt = z === null ? ct.material : z,
            Lt = ct.group;
          mt.layers.test(B.layers) && ol(mt, D, B, gt, Rt, Lt);
        }
      }
      function ol(M, D, B, z, U, Q) {
        (M.onBeforeRender(x, D, B, z, U, Q),
          M.modelViewMatrix.multiplyMatrices(
            B.matrixWorldInverse,
            M.matrixWorld,
          ),
          M.normalMatrix.getNormalMatrix(M.modelViewMatrix),
          U.onBeforeRender(x, D, B, z, M, Q),
          U.transparent === !0 && U.side === an && U.forceSinglePass === !1
            ? ((U.side = Pe),
              (U.needsUpdate = !0),
              x.renderBufferDirect(B, D, z, U, M, Q),
              (U.side = Wn),
              (U.needsUpdate = !0),
              x.renderBufferDirect(B, D, z, U, M, Q),
              (U.side = an))
            : x.renderBufferDirect(B, D, z, U, M, Q),
          M.onAfterRender(x, D, B, z, U, Q));
      }
      function Ys(M, D, B) {
        D.isScene !== !0 && (D = ae);
        let z = bt.get(M),
          U = p.state.lights,
          Q = p.state.shadowsArray,
          ct = U.state.version,
          mt = vt.getParameters(M, U.state, Q, D, B),
          gt = vt.getProgramCacheKey(mt),
          Rt = z.programs;
        ((z.environment = M.isMeshStandardMaterial ? D.environment : null),
          (z.fog = D.fog),
          (z.envMap = (M.isMeshStandardMaterial ? F : v).get(
            M.envMap || z.environment,
          )),
          (z.envMapRotation =
            z.environment !== null && M.envMap === null
              ? D.environmentRotation
              : M.envMapRotation),
          Rt === void 0 &&
            (M.addEventListener("dispose", Pt),
            (Rt = new Map()),
            (z.programs = Rt)));
        let Lt = Rt.get(gt);
        if (Lt !== void 0) {
          if (z.currentProgram === Lt && z.lightsStateVersion === ct)
            return (ll(M, mt), Lt);
        } else
          ((mt.uniforms = vt.getUniforms(M)),
            M.onBeforeCompile(mt, x),
            (Lt = vt.acquireProgram(mt, gt)),
            Rt.set(gt, Lt),
            (z.uniforms = mt.uniforms));
        let _t = z.uniforms;
        return (
          ((!M.isShaderMaterial && !M.isRawShaderMaterial) ||
            M.clipping === !0) &&
            (_t.clippingPlanes = j.uniform),
          ll(M, mt),
          (z.needsLights = Mu(M)),
          (z.lightsStateVersion = ct),
          z.needsLights &&
            ((_t.ambientLightColor.value = U.state.ambient),
            (_t.lightProbe.value = U.state.probe),
            (_t.directionalLights.value = U.state.directional),
            (_t.directionalLightShadows.value = U.state.directionalShadow),
            (_t.spotLights.value = U.state.spot),
            (_t.spotLightShadows.value = U.state.spotShadow),
            (_t.rectAreaLights.value = U.state.rectArea),
            (_t.ltc_1.value = U.state.rectAreaLTC1),
            (_t.ltc_2.value = U.state.rectAreaLTC2),
            (_t.pointLights.value = U.state.point),
            (_t.pointLightShadows.value = U.state.pointShadow),
            (_t.hemisphereLights.value = U.state.hemi),
            (_t.directionalShadowMap.value = U.state.directionalShadowMap),
            (_t.directionalShadowMatrix.value =
              U.state.directionalShadowMatrix),
            (_t.spotShadowMap.value = U.state.spotShadowMap),
            (_t.spotLightMatrix.value = U.state.spotLightMatrix),
            (_t.spotLightMap.value = U.state.spotLightMap),
            (_t.pointShadowMap.value = U.state.pointShadowMap),
            (_t.pointShadowMatrix.value = U.state.pointShadowMatrix)),
          (z.currentProgram = Lt),
          (z.uniformsList = null),
          Lt
        );
      }
      function cl(M) {
        if (M.uniformsList === null) {
          let D = M.currentProgram.getUniforms();
          M.uniformsList = Gi.seqWithValue(D.seq, M.uniforms);
        }
        return M.uniformsList;
      }
      function ll(M, D) {
        let B = bt.get(M);
        ((B.outputColorSpace = D.outputColorSpace),
          (B.batching = D.batching),
          (B.batchingColor = D.batchingColor),
          (B.instancing = D.instancing),
          (B.instancingColor = D.instancingColor),
          (B.instancingMorph = D.instancingMorph),
          (B.skinning = D.skinning),
          (B.morphTargets = D.morphTargets),
          (B.morphNormals = D.morphNormals),
          (B.morphColors = D.morphColors),
          (B.morphTargetsCount = D.morphTargetsCount),
          (B.numClippingPlanes = D.numClippingPlanes),
          (B.numIntersection = D.numClipIntersection),
          (B.vertexAlphas = D.vertexAlphas),
          (B.vertexTangents = D.vertexTangents),
          (B.toneMapping = D.toneMapping));
      }
      function vu(M, D, B, z, U) {
        (D.isScene !== !0 && (D = ae), T.resetTextureUnits());
        let Q = D.fog,
          ct = z.isMeshStandardMaterial ? D.environment : null,
          mt =
            R === null
              ? x.outputColorSpace
              : R.isXRRenderTarget === !0
                ? R.texture.colorSpace
                : Qi,
          gt = (z.isMeshStandardMaterial ? F : v).get(z.envMap || ct),
          Rt =
            z.vertexColors === !0 &&
            !!B.attributes.color &&
            B.attributes.color.itemSize === 4,
          Lt = !!B.attributes.tangent && (!!z.normalMap || z.anisotropy > 0),
          _t = !!B.morphAttributes.position,
          Wt = !!B.morphAttributes.normal,
          te = !!B.morphAttributes.color,
          ie = Gn;
        z.toneMapped &&
          (R === null || R.isXRRenderTarget === !0) &&
          (ie = x.toneMapping);
        let Ie =
            B.morphAttributes.position ||
            B.morphAttributes.normal ||
            B.morphAttributes.color,
          Xt = Ie !== void 0 ? Ie.length : 0,
          yt = bt.get(z),
          _n = p.state.lights;
        if (et === !0 && (xt === !0 || M !== y)) {
          let Xe = M === y && z.id === S;
          j.setState(z, M, Xe);
        }
        let $t = !1;
        z.version === yt.__version
          ? ((yt.needsLights && yt.lightsStateVersion !== _n.state.version) ||
              yt.outputColorSpace !== mt ||
              (U.isBatchedMesh && yt.batching === !1) ||
              (!U.isBatchedMesh && yt.batching === !0) ||
              (U.isBatchedMesh &&
                yt.batchingColor === !0 &&
                U.colorTexture === null) ||
              (U.isBatchedMesh &&
                yt.batchingColor === !1 &&
                U.colorTexture !== null) ||
              (U.isInstancedMesh && yt.instancing === !1) ||
              (!U.isInstancedMesh && yt.instancing === !0) ||
              (U.isSkinnedMesh && yt.skinning === !1) ||
              (!U.isSkinnedMesh && yt.skinning === !0) ||
              (U.isInstancedMesh &&
                yt.instancingColor === !0 &&
                U.instanceColor === null) ||
              (U.isInstancedMesh &&
                yt.instancingColor === !1 &&
                U.instanceColor !== null) ||
              (U.isInstancedMesh &&
                yt.instancingMorph === !0 &&
                U.morphTexture === null) ||
              (U.isInstancedMesh &&
                yt.instancingMorph === !1 &&
                U.morphTexture !== null) ||
              yt.envMap !== gt ||
              (z.fog === !0 && yt.fog !== Q) ||
              (yt.numClippingPlanes !== void 0 &&
                (yt.numClippingPlanes !== j.numPlanes ||
                  yt.numIntersection !== j.numIntersection)) ||
              yt.vertexAlphas !== Rt ||
              yt.vertexTangents !== Lt ||
              yt.morphTargets !== _t ||
              yt.morphNormals !== Wt ||
              yt.morphColors !== te ||
              yt.toneMapping !== ie ||
              yt.morphTargetsCount !== Xt) &&
            ($t = !0)
          : (($t = !0), (yt.__version = z.version));
        let tn = yt.currentProgram;
        $t === !0 && (tn = Ys(z, D, U));
        let yi = !1,
          Ne = !1,
          ss = !1,
          se = tn.getUniforms(),
          un = yt.uniforms;
        if (
          (St.useProgram(tn.program) && ((yi = !0), (Ne = !0), (ss = !0)),
          z.id !== S && ((S = z.id), (Ne = !0)),
          yi || y !== M)
        ) {
          (St.buffers.depth.getReversed()
            ? (rt.copy(M.projectionMatrix),
              Td(rt),
              Ad(rt),
              se.setValue(N, "projectionMatrix", rt))
            : se.setValue(N, "projectionMatrix", M.projectionMatrix),
            se.setValue(N, "viewMatrix", M.matrixWorldInverse));
          let Dn = se.map.cameraPosition;
          (Dn !== void 0 &&
            Dn.setValue(N, It.setFromMatrixPosition(M.matrixWorld)),
            zt.logarithmicDepthBuffer &&
              se.setValue(
                N,
                "logDepthBufFC",
                2 / (Math.log(M.far + 1) / Math.LN2),
              ),
            (z.isMeshPhongMaterial ||
              z.isMeshToonMaterial ||
              z.isMeshLambertMaterial ||
              z.isMeshBasicMaterial ||
              z.isMeshStandardMaterial ||
              z.isShaderMaterial) &&
              se.setValue(N, "isOrthographic", M.isOrthographicCamera === !0),
            y !== M && ((y = M), (Ne = !0), (ss = !0)));
        }
        if (U.isSkinnedMesh) {
          (se.setOptional(N, U, "bindMatrix"),
            se.setOptional(N, U, "bindMatrixInverse"));
          let Xe = U.skeleton;
          Xe &&
            (Xe.boneTexture === null && Xe.computeBoneTexture(),
            se.setValue(N, "boneTexture", Xe.boneTexture, T));
        }
        U.isBatchedMesh &&
          (se.setOptional(N, U, "batchingTexture"),
          se.setValue(N, "batchingTexture", U._matricesTexture, T),
          se.setOptional(N, U, "batchingIdTexture"),
          se.setValue(N, "batchingIdTexture", U._indirectTexture, T),
          se.setOptional(N, U, "batchingColorTexture"),
          U._colorsTexture !== null &&
            se.setValue(N, "batchingColorTexture", U._colorsTexture, T));
        let rs = B.morphAttributes;
        if (
          ((rs.position !== void 0 ||
            rs.normal !== void 0 ||
            rs.color !== void 0) &&
            Ct.update(U, B, tn),
          (Ne || yt.receiveShadow !== U.receiveShadow) &&
            ((yt.receiveShadow = U.receiveShadow),
            se.setValue(N, "receiveShadow", U.receiveShadow)),
          z.isMeshGouraudMaterial &&
            z.envMap !== null &&
            ((un.envMap.value = gt),
            (un.flipEnvMap.value =
              gt.isCubeTexture && gt.isRenderTargetTexture === !1 ? -1 : 1)),
          z.isMeshStandardMaterial &&
            z.envMap === null &&
            D.environment !== null &&
            (un.envMapIntensity.value = D.environmentIntensity),
          Ne &&
            (se.setValue(N, "toneMappingExposure", x.toneMappingExposure),
            yt.needsLights && yu(un, ss),
            Q && z.fog === !0 && at.refreshFogUniforms(un, Q),
            at.refreshMaterialUniforms(
              un,
              z,
              G,
              tt,
              p.state.transmissionRenderTarget[M.id],
            ),
            Gi.upload(N, cl(yt), un, T)),
          z.isShaderMaterial &&
            z.uniformsNeedUpdate === !0 &&
            (Gi.upload(N, cl(yt), un, T), (z.uniformsNeedUpdate = !1)),
          z.isSpriteMaterial && se.setValue(N, "center", U.center),
          se.setValue(N, "modelViewMatrix", U.modelViewMatrix),
          se.setValue(N, "normalMatrix", U.normalMatrix),
          se.setValue(N, "modelMatrix", U.matrixWorld),
          z.isShaderMaterial || z.isRawShaderMaterial)
        ) {
          let Xe = z.uniformsGroups;
          for (let Dn = 0, Un = Xe.length; Dn < Un; Dn++) {
            let hl = Xe[Dn];
            (L.update(hl, tn), L.bind(hl, tn));
          }
        }
        return tn;
      }
      function yu(M, D) {
        ((M.ambientLightColor.needsUpdate = D),
          (M.lightProbe.needsUpdate = D),
          (M.directionalLights.needsUpdate = D),
          (M.directionalLightShadows.needsUpdate = D),
          (M.pointLights.needsUpdate = D),
          (M.pointLightShadows.needsUpdate = D),
          (M.spotLights.needsUpdate = D),
          (M.spotLightShadows.needsUpdate = D),
          (M.rectAreaLights.needsUpdate = D),
          (M.hemisphereLights.needsUpdate = D));
      }
      function Mu(M) {
        return (
          M.isMeshLambertMaterial ||
          M.isMeshToonMaterial ||
          M.isMeshPhongMaterial ||
          M.isMeshStandardMaterial ||
          M.isShadowMaterial ||
          (M.isShaderMaterial && M.lights === !0)
        );
      }
      ((this.getActiveCubeFace = function () {
        return w;
      }),
        (this.getActiveMipmapLevel = function () {
          return A;
        }),
        (this.getRenderTarget = function () {
          return R;
        }),
        (this.setRenderTargetTextures = function (M, D, B) {
          ((bt.get(M.texture).__webglTexture = D),
            (bt.get(M.depthTexture).__webglTexture = B));
          let z = bt.get(M);
          ((z.__hasExternalTextures = !0),
            (z.__autoAllocateDepthBuffer = B === void 0),
            z.__autoAllocateDepthBuffer ||
              (Bt.has("WEBGL_multisampled_render_to_texture") === !0 &&
                (console.warn(
                  "THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided",
                ),
                (z.__useRenderToTexture = !1))));
        }),
        (this.setRenderTargetFramebuffer = function (M, D) {
          let B = bt.get(M);
          ((B.__webglFramebuffer = D),
            (B.__useDefaultFramebuffer = D === void 0));
        }),
        (this.setRenderTarget = function (M, D = 0, B = 0) {
          ((R = M), (w = D), (A = B));
          let z = !0,
            U = null,
            Q = !1,
            ct = !1;
          if (M) {
            let gt = bt.get(M);
            if (gt.__useDefaultFramebuffer !== void 0)
              (St.bindFramebuffer(N.FRAMEBUFFER, null), (z = !1));
            else if (gt.__webglFramebuffer === void 0) T.setupRenderTarget(M);
            else if (gt.__hasExternalTextures)
              T.rebindTextures(
                M,
                bt.get(M.texture).__webglTexture,
                bt.get(M.depthTexture).__webglTexture,
              );
            else if (M.depthBuffer) {
              let _t = M.depthTexture;
              if (gt.__boundDepthTexture !== _t) {
                if (
                  _t !== null &&
                  bt.has(_t) &&
                  (M.width !== _t.image.width || M.height !== _t.image.height)
                )
                  throw new Error(
                    "WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.",
                  );
                T.setupDepthRenderbuffer(M);
              }
            }
            let Rt = M.texture;
            (Rt.isData3DTexture ||
              Rt.isDataArrayTexture ||
              Rt.isCompressedArrayTexture) &&
              (ct = !0);
            let Lt = bt.get(M).__webglFramebuffer;
            (M.isWebGLCubeRenderTarget
              ? (Array.isArray(Lt[D]) ? (U = Lt[D][B]) : (U = Lt[D]), (Q = !0))
              : M.samples > 0 && T.useMultisampledRTT(M) === !1
                ? (U = bt.get(M).__webglMultisampledFramebuffer)
                : Array.isArray(Lt)
                  ? (U = Lt[B])
                  : (U = Lt),
              P.copy(M.viewport),
              k.copy(M.scissor),
              (O = M.scissorTest));
          } else
            (P.copy(Mt).multiplyScalar(G).floor(),
              k.copy(Ft).multiplyScalar(G).floor(),
              (O = jt));
          if (
            (St.bindFramebuffer(N.FRAMEBUFFER, U) && z && St.drawBuffers(M, U),
            St.viewport(P),
            St.scissor(k),
            St.setScissorTest(O),
            Q)
          ) {
            let gt = bt.get(M.texture);
            N.framebufferTexture2D(
              N.FRAMEBUFFER,
              N.COLOR_ATTACHMENT0,
              N.TEXTURE_CUBE_MAP_POSITIVE_X + D,
              gt.__webglTexture,
              B,
            );
          } else if (ct) {
            let gt = bt.get(M.texture),
              Rt = D || 0;
            N.framebufferTextureLayer(
              N.FRAMEBUFFER,
              N.COLOR_ATTACHMENT0,
              gt.__webglTexture,
              B || 0,
              Rt,
            );
          }
          S = -1;
        }),
        (this.readRenderTargetPixels = function (M, D, B, z, U, Q, ct) {
          if (!(M && M.isWebGLRenderTarget)) {
            console.error(
              "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
            );
            return;
          }
          let mt = bt.get(M).__webglFramebuffer;
          if (
            (M.isWebGLCubeRenderTarget && ct !== void 0 && (mt = mt[ct]), mt)
          ) {
            St.bindFramebuffer(N.FRAMEBUFFER, mt);
            try {
              let gt = M.texture,
                Rt = gt.format,
                Lt = gt.type;
              if (!zt.textureFormatReadable(Rt)) {
                console.error(
                  "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
                );
                return;
              }
              if (!zt.textureTypeReadable(Lt)) {
                console.error(
                  "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
                return;
              }
              D >= 0 &&
                D <= M.width - z &&
                B >= 0 &&
                B <= M.height - U &&
                N.readPixels(D, B, z, U, Ut.convert(Rt), Ut.convert(Lt), Q);
            } finally {
              let gt = R !== null ? bt.get(R).__webglFramebuffer : null;
              St.bindFramebuffer(N.FRAMEBUFFER, gt);
            }
          }
        }),
        (this.readRenderTargetPixelsAsync = async function (
          M,
          D,
          B,
          z,
          U,
          Q,
          ct,
        ) {
          if (!(M && M.isWebGLRenderTarget))
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
            );
          let mt = bt.get(M).__webglFramebuffer;
          if (
            (M.isWebGLCubeRenderTarget && ct !== void 0 && (mt = mt[ct]), mt)
          ) {
            let gt = M.texture,
              Rt = gt.format,
              Lt = gt.type;
            if (!zt.textureFormatReadable(Rt))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
              );
            if (!zt.textureTypeReadable(Lt))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
            if (D >= 0 && D <= M.width - z && B >= 0 && B <= M.height - U) {
              St.bindFramebuffer(N.FRAMEBUFFER, mt);
              let _t = N.createBuffer();
              (N.bindBuffer(N.PIXEL_PACK_BUFFER, _t),
                N.bufferData(N.PIXEL_PACK_BUFFER, Q.byteLength, N.STREAM_READ),
                N.readPixels(D, B, z, U, Ut.convert(Rt), Ut.convert(Lt), 0));
              let Wt = R !== null ? bt.get(R).__webglFramebuffer : null;
              St.bindFramebuffer(N.FRAMEBUFFER, Wt);
              let te = N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE, 0);
              return (
                N.flush(),
                await wd(N, te, 4),
                N.bindBuffer(N.PIXEL_PACK_BUFFER, _t),
                N.getBufferSubData(N.PIXEL_PACK_BUFFER, 0, Q),
                N.deleteBuffer(_t),
                N.deleteSync(te),
                Q
              );
            } else
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
              );
          }
        }),
        (this.copyFramebufferToTexture = function (M, D = null, B = 0) {
          M.isTexture !== !0 &&
            (ps(
              "WebGLRenderer: copyFramebufferToTexture function signature has changed.",
            ),
            (D = arguments[0] || null),
            (M = arguments[1]));
          let z = Math.pow(2, -B),
            U = Math.floor(M.image.width * z),
            Q = Math.floor(M.image.height * z),
            ct = D !== null ? D.x : 0,
            mt = D !== null ? D.y : 0;
          (T.setTexture2D(M, 0),
            N.copyTexSubImage2D(N.TEXTURE_2D, B, 0, 0, ct, mt, U, Q),
            St.unbindTexture());
        }),
        (this.copyTextureToTexture = function (
          M,
          D,
          B = null,
          z = null,
          U = 0,
        ) {
          M.isTexture !== !0 &&
            (ps(
              "WebGLRenderer: copyTextureToTexture function signature has changed.",
            ),
            (z = arguments[0] || null),
            (M = arguments[1]),
            (D = arguments[2]),
            (U = arguments[3] || 0),
            (B = null));
          let Q,
            ct,
            mt,
            gt,
            Rt,
            Lt,
            _t,
            Wt,
            te,
            ie = M.isCompressedTexture ? M.mipmaps[U] : M.image;
          (B !== null
            ? ((Q = B.max.x - B.min.x),
              (ct = B.max.y - B.min.y),
              (mt = B.isBox3 ? B.max.z - B.min.z : 1),
              (gt = B.min.x),
              (Rt = B.min.y),
              (Lt = B.isBox3 ? B.min.z : 0))
            : ((Q = ie.width),
              (ct = ie.height),
              (mt = ie.depth || 1),
              (gt = 0),
              (Rt = 0),
              (Lt = 0)),
            z !== null
              ? ((_t = z.x), (Wt = z.y), (te = z.z))
              : ((_t = 0), (Wt = 0), (te = 0)));
          let Ie = Ut.convert(D.format),
            Xt = Ut.convert(D.type),
            yt;
          (D.isData3DTexture
            ? (T.setTexture3D(D, 0), (yt = N.TEXTURE_3D))
            : D.isDataArrayTexture || D.isCompressedArrayTexture
              ? (T.setTexture2DArray(D, 0), (yt = N.TEXTURE_2D_ARRAY))
              : (T.setTexture2D(D, 0), (yt = N.TEXTURE_2D)),
            N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL, D.flipY),
            N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL, D.premultiplyAlpha),
            N.pixelStorei(N.UNPACK_ALIGNMENT, D.unpackAlignment));
          let _n = N.getParameter(N.UNPACK_ROW_LENGTH),
            $t = N.getParameter(N.UNPACK_IMAGE_HEIGHT),
            tn = N.getParameter(N.UNPACK_SKIP_PIXELS),
            yi = N.getParameter(N.UNPACK_SKIP_ROWS),
            Ne = N.getParameter(N.UNPACK_SKIP_IMAGES);
          (N.pixelStorei(N.UNPACK_ROW_LENGTH, ie.width),
            N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, ie.height),
            N.pixelStorei(N.UNPACK_SKIP_PIXELS, gt),
            N.pixelStorei(N.UNPACK_SKIP_ROWS, Rt),
            N.pixelStorei(N.UNPACK_SKIP_IMAGES, Lt));
          let ss = M.isDataArrayTexture || M.isData3DTexture,
            se = D.isDataArrayTexture || D.isData3DTexture;
          if (M.isRenderTargetTexture || M.isDepthTexture) {
            let un = bt.get(M),
              rs = bt.get(D),
              Xe = bt.get(un.__renderTarget),
              Dn = bt.get(rs.__renderTarget);
            (St.bindFramebuffer(N.READ_FRAMEBUFFER, Xe.__webglFramebuffer),
              St.bindFramebuffer(N.DRAW_FRAMEBUFFER, Dn.__webglFramebuffer));
            for (let Un = 0; Un < mt; Un++)
              (ss &&
                N.framebufferTextureLayer(
                  N.READ_FRAMEBUFFER,
                  N.COLOR_ATTACHMENT0,
                  bt.get(M).__webglTexture,
                  U,
                  Lt + Un,
                ),
                M.isDepthTexture
                  ? (se &&
                      N.framebufferTextureLayer(
                        N.DRAW_FRAMEBUFFER,
                        N.COLOR_ATTACHMENT0,
                        bt.get(D).__webglTexture,
                        U,
                        te + Un,
                      ),
                    N.blitFramebuffer(
                      gt,
                      Rt,
                      Q,
                      ct,
                      _t,
                      Wt,
                      Q,
                      ct,
                      N.DEPTH_BUFFER_BIT,
                      N.NEAREST,
                    ))
                  : se
                    ? N.copyTexSubImage3D(yt, U, _t, Wt, te + Un, gt, Rt, Q, ct)
                    : N.copyTexSubImage2D(
                        yt,
                        U,
                        _t,
                        Wt,
                        te + Un,
                        gt,
                        Rt,
                        Q,
                        ct,
                      ));
            (St.bindFramebuffer(N.READ_FRAMEBUFFER, null),
              St.bindFramebuffer(N.DRAW_FRAMEBUFFER, null));
          } else
            se
              ? M.isDataTexture || M.isData3DTexture
                ? N.texSubImage3D(yt, U, _t, Wt, te, Q, ct, mt, Ie, Xt, ie.data)
                : D.isCompressedArrayTexture
                  ? N.compressedTexSubImage3D(
                      yt,
                      U,
                      _t,
                      Wt,
                      te,
                      Q,
                      ct,
                      mt,
                      Ie,
                      ie.data,
                    )
                  : N.texSubImage3D(yt, U, _t, Wt, te, Q, ct, mt, Ie, Xt, ie)
              : M.isDataTexture
                ? N.texSubImage2D(
                    N.TEXTURE_2D,
                    U,
                    _t,
                    Wt,
                    Q,
                    ct,
                    Ie,
                    Xt,
                    ie.data,
                  )
                : M.isCompressedTexture
                  ? N.compressedTexSubImage2D(
                      N.TEXTURE_2D,
                      U,
                      _t,
                      Wt,
                      ie.width,
                      ie.height,
                      Ie,
                      ie.data,
                    )
                  : N.texSubImage2D(N.TEXTURE_2D, U, _t, Wt, Q, ct, Ie, Xt, ie);
          (N.pixelStorei(N.UNPACK_ROW_LENGTH, _n),
            N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, $t),
            N.pixelStorei(N.UNPACK_SKIP_PIXELS, tn),
            N.pixelStorei(N.UNPACK_SKIP_ROWS, yi),
            N.pixelStorei(N.UNPACK_SKIP_IMAGES, Ne),
            U === 0 && D.generateMipmaps && N.generateMipmap(yt),
            St.unbindTexture());
        }),
        (this.copyTextureToTexture3D = function (
          M,
          D,
          B = null,
          z = null,
          U = 0,
        ) {
          return (
            M.isTexture !== !0 &&
              (ps(
                "WebGLRenderer: copyTextureToTexture3D function signature has changed.",
              ),
              (B = arguments[0] || null),
              (z = arguments[1] || null),
              (M = arguments[2]),
              (D = arguments[3]),
              (U = arguments[4] || 0)),
            ps(
              'WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.',
            ),
            this.copyTextureToTexture(M, D, B, z, U)
          );
        }),
        (this.initRenderTarget = function (M) {
          bt.get(M).__webglFramebuffer === void 0 && T.setupRenderTarget(M);
        }),
        (this.initTexture = function (M) {
          (M.isCubeTexture
            ? T.setTextureCube(M, 0)
            : M.isData3DTexture
              ? T.setTexture3D(M, 0)
              : M.isDataArrayTexture || M.isCompressedArrayTexture
                ? T.setTexture2DArray(M, 0)
                : T.setTexture2D(M, 0),
            St.unbindTexture());
        }),
        (this.resetState = function () {
          ((w = 0), (A = 0), (R = null), St.reset(), Qt.reset());
        }),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(
            new CustomEvent("observe", { detail: this }),
          ));
    }
    get coordinateSystem() {
      return wn;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(t) {
      this._outputColorSpace = t;
      let e = this.getContext();
      ((e.drawingBufferColorspace = Gt._getDrawingBufferColorSpace(t)),
        (e.unpackColorSpace = Gt._getUnpackColorSpace()));
    }
  };
  var zr = class extends de {
    constructor() {
      (super(),
        (this.isScene = !0),
        (this.type = "Scene"),
        (this.background = null),
        (this.environment = null),
        (this.fog = null),
        (this.backgroundBlurriness = 0),
        (this.backgroundIntensity = 1),
        (this.backgroundRotation = new ke()),
        (this.environmentIntensity = 1),
        (this.environmentRotation = new ke()),
        (this.overrideMaterial = null),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(
            new CustomEvent("observe", { detail: this }),
          ));
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        t.background !== null && (this.background = t.background.clone()),
        t.environment !== null && (this.environment = t.environment.clone()),
        t.fog !== null && (this.fog = t.fog.clone()),
        (this.backgroundBlurriness = t.backgroundBlurriness),
        (this.backgroundIntensity = t.backgroundIntensity),
        this.backgroundRotation.copy(t.backgroundRotation),
        (this.environmentIntensity = t.environmentIntensity),
        this.environmentRotation.copy(t.environmentRotation),
        t.overrideMaterial !== null &&
          (this.overrideMaterial = t.overrideMaterial.clone()),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        this
      );
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        this.fog !== null && (e.object.fog = this.fog.toJSON()),
        this.backgroundBlurriness > 0 &&
          (e.object.backgroundBlurriness = this.backgroundBlurriness),
        this.backgroundIntensity !== 1 &&
          (e.object.backgroundIntensity = this.backgroundIntensity),
        (e.object.backgroundRotation = this.backgroundRotation.toArray()),
        this.environmentIntensity !== 1 &&
          (e.object.environmentIntensity = this.environmentIntensity),
        (e.object.environmentRotation = this.environmentRotation.toArray()),
        e
      );
    }
  };
  var jo = class extends Re {
    constructor(t = null, e = 1, n = 1, s, r, a, o, c, l = ze, h = ze, d, u) {
      (super(null, a, o, c, l, h, s, r, d, u),
        (this.isDataTexture = !0),
        (this.image = { data: t, width: e, height: n }),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1));
    }
  };
  var Ts = class extends ve {
      constructor(t, e, n, s = 1) {
        (super(t, e, n),
          (this.isInstancedBufferAttribute = !0),
          (this.meshPerAttribute = s));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.meshPerAttribute = t.meshPerAttribute),
          this
        );
      }
      toJSON() {
        let t = super.toJSON();
        return (
          (t.meshPerAttribute = this.meshPerAttribute),
          (t.isInstancedBufferAttribute = !0),
          t
        );
      }
    },
    Fi = new Yt(),
    fh = new Yt(),
    _r = [],
    ph = new Rn(),
    bg = new Yt(),
    us = new ye(),
    ds = new qn(),
    Yn = class extends ye {
      constructor(t, e, n) {
        (super(t, e),
          (this.isInstancedMesh = !0),
          (this.instanceMatrix = new Ts(new Float32Array(n * 16), 16)),
          (this.instanceColor = null),
          (this.morphTexture = null),
          (this.count = n),
          (this.boundingBox = null),
          (this.boundingSphere = null));
        for (let s = 0; s < n; s++) this.setMatrixAt(s, bg);
      }
      computeBoundingBox() {
        let t = this.geometry,
          e = this.count;
        (this.boundingBox === null && (this.boundingBox = new Rn()),
          t.boundingBox === null && t.computeBoundingBox(),
          this.boundingBox.makeEmpty());
        for (let n = 0; n < e; n++)
          (this.getMatrixAt(n, Fi),
            ph.copy(t.boundingBox).applyMatrix4(Fi),
            this.boundingBox.union(ph));
      }
      computeBoundingSphere() {
        let t = this.geometry,
          e = this.count;
        (this.boundingSphere === null && (this.boundingSphere = new qn()),
          t.boundingSphere === null && t.computeBoundingSphere(),
          this.boundingSphere.makeEmpty());
        for (let n = 0; n < e; n++)
          (this.getMatrixAt(n, Fi),
            ds.copy(t.boundingSphere).applyMatrix4(Fi),
            this.boundingSphere.union(ds));
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          this.instanceMatrix.copy(t.instanceMatrix),
          t.morphTexture !== null &&
            (this.morphTexture = t.morphTexture.clone()),
          t.instanceColor !== null &&
            (this.instanceColor = t.instanceColor.clone()),
          (this.count = t.count),
          t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()),
          t.boundingSphere !== null &&
            (this.boundingSphere = t.boundingSphere.clone()),
          this
        );
      }
      getColorAt(t, e) {
        e.fromArray(this.instanceColor.array, t * 3);
      }
      getMatrixAt(t, e) {
        e.fromArray(this.instanceMatrix.array, t * 16);
      }
      getMorphAt(t, e) {
        let n = e.morphTargetInfluences,
          s = this.morphTexture.source.data.data,
          r = n.length + 1,
          a = t * r + 1;
        for (let o = 0; o < n.length; o++) n[o] = s[a + o];
      }
      raycast(t, e) {
        let n = this.matrixWorld,
          s = this.count;
        if (
          ((us.geometry = this.geometry),
          (us.material = this.material),
          us.material !== void 0 &&
            (this.boundingSphere === null && this.computeBoundingSphere(),
            ds.copy(this.boundingSphere),
            ds.applyMatrix4(n),
            t.ray.intersectsSphere(ds) !== !1))
        )
          for (let r = 0; r < s; r++) {
            (this.getMatrixAt(r, Fi),
              fh.multiplyMatrices(n, Fi),
              (us.matrixWorld = fh),
              us.raycast(t, _r));
            for (let a = 0, o = _r.length; a < o; a++) {
              let c = _r[a];
              ((c.instanceId = r), (c.object = this), e.push(c));
            }
            _r.length = 0;
          }
      }
      setColorAt(t, e) {
        (this.instanceColor === null &&
          (this.instanceColor = new Ts(
            new Float32Array(this.instanceMatrix.count * 3).fill(1),
            3,
          )),
          e.toArray(this.instanceColor.array, t * 3));
      }
      setMatrixAt(t, e) {
        e.toArray(this.instanceMatrix.array, t * 16);
      }
      setMorphAt(t, e) {
        let n = e.morphTargetInfluences,
          s = n.length + 1;
        this.morphTexture === null &&
          (this.morphTexture = new jo(
            new Float32Array(s * this.count),
            s,
            this.count,
            wc,
            fn,
          ));
        let r = this.morphTexture.source.data.data,
          a = 0;
        for (let l = 0; l < n.length; l++) a += n[l];
        let o = this.geometry.morphTargetsRelative ? 1 : 1 - a,
          c = s * t;
        ((r[c] = o), r.set(n, c + 1));
      }
      updateMorphTargets() {}
      dispose() {
        return (
          this.dispatchEvent({ type: "dispose" }),
          this.morphTexture !== null &&
            (this.morphTexture.dispose(), (this.morphTexture = null)),
          this
        );
      }
    };
  var As = class extends In {
      static get type() {
        return "PointsMaterial";
      }
      constructor(t) {
        (super(),
          (this.isPointsMaterial = !0),
          (this.color = new Tt(16777215)),
          (this.map = null),
          (this.alphaMap = null),
          (this.size = 1),
          (this.sizeAttenuation = !0),
          (this.fog = !0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          this.color.copy(t.color),
          (this.map = t.map),
          (this.alphaMap = t.alphaMap),
          (this.size = t.size),
          (this.sizeAttenuation = t.sizeAttenuation),
          (this.fog = t.fog),
          this
        );
      }
    },
    mh = new Yt(),
    Qo = new Ss(),
    xr = new qn(),
    vr = new I(),
    kr = class extends de {
      constructor(t = new we(), e = new As()) {
        (super(),
          (this.isPoints = !0),
          (this.type = "Points"),
          (this.geometry = t),
          (this.material = e),
          this.updateMorphTargets());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.material = Array.isArray(t.material)
            ? t.material.slice()
            : t.material),
          (this.geometry = t.geometry),
          this
        );
      }
      raycast(t, e) {
        let n = this.geometry,
          s = this.matrixWorld,
          r = t.params.Points.threshold,
          a = n.drawRange;
        if (
          (n.boundingSphere === null && n.computeBoundingSphere(),
          xr.copy(n.boundingSphere),
          xr.applyMatrix4(s),
          (xr.radius += r),
          t.ray.intersectsSphere(xr) === !1)
        )
          return;
        (mh.copy(s).invert(), Qo.copy(t.ray).applyMatrix4(mh));
        let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
          c = o * o,
          l = n.index,
          d = n.attributes.position;
        if (l !== null) {
          let u = Math.max(0, a.start),
            f = Math.min(l.count, a.start + a.count);
          for (let g = u, _ = f; g < _; g++) {
            let m = l.getX(g);
            (vr.fromBufferAttribute(d, m), gh(vr, m, c, s, t, e, this));
          }
        } else {
          let u = Math.max(0, a.start),
            f = Math.min(d.count, a.start + a.count);
          for (let g = u, _ = f; g < _; g++)
            (vr.fromBufferAttribute(d, g), gh(vr, g, c, s, t, e, this));
        }
      }
      updateMorphTargets() {
        let e = this.geometry.morphAttributes,
          n = Object.keys(e);
        if (n.length > 0) {
          let s = e[n[0]];
          if (s !== void 0) {
            ((this.morphTargetInfluences = []),
              (this.morphTargetDictionary = {}));
            for (let r = 0, a = s.length; r < a; r++) {
              let o = s[r].name || String(r);
              (this.morphTargetInfluences.push(0),
                (this.morphTargetDictionary[o] = r));
            }
          }
        }
      }
    };
  function gh(i, t, e, n, s, r, a) {
    let o = Qo.distanceSqToPoint(i);
    if (o < e) {
      let c = new I();
      (Qo.closestPointToPoint(i, c), c.applyMatrix4(n));
      let l = s.ray.origin.distanceTo(c);
      if (l < s.near || l > s.far) return;
      r.push({
        distance: l,
        distanceToRay: Math.sqrt(o),
        point: c,
        index: t,
        face: null,
        faceIndex: null,
        barycoord: null,
        object: a,
      });
    }
  }
  var Ki = class extends Re {
    constructor(t, e, n, s, r, a, o, c, l) {
      (super(t, e, n, s, r, a, o, c, l),
        (this.isVideoTexture = !0),
        (this.minFilter = a !== void 0 ? a : qe),
        (this.magFilter = r !== void 0 ? r : qe),
        (this.generateMipmaps = !1));
      let h = this;
      function d() {
        ((h.needsUpdate = !0), t.requestVideoFrameCallback(d));
      }
      "requestVideoFrameCallback" in t && t.requestVideoFrameCallback(d);
    }
    clone() {
      return new this.constructor(this.image).copy(this);
    }
    update() {
      let t = this.image;
      "requestVideoFrameCallback" in t === !1 &&
        t.readyState >= t.HAVE_CURRENT_DATA &&
        (this.needsUpdate = !0);
    }
  };
  var Cs = class extends Re {
      constructor(t, e, n, s, r, a, o, c, l) {
        (super(t, e, n, s, r, a, o, c, l),
          (this.isCanvasTexture = !0),
          (this.needsUpdate = !0));
      }
    },
    Ke = class {
      constructor() {
        ((this.type = "Curve"), (this.arcLengthDivisions = 200));
      }
      getPoint() {
        return (
          console.warn("THREE.Curve: .getPoint() not implemented."),
          null
        );
      }
      getPointAt(t, e) {
        let n = this.getUtoTmapping(t);
        return this.getPoint(n, e);
      }
      getPoints(t = 5) {
        let e = [];
        for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
        return e;
      }
      getSpacedPoints(t = 5) {
        let e = [];
        for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
        return e;
      }
      getLength() {
        let t = this.getLengths();
        return t[t.length - 1];
      }
      getLengths(t = this.arcLengthDivisions) {
        if (
          this.cacheArcLengths &&
          this.cacheArcLengths.length === t + 1 &&
          !this.needsUpdate
        )
          return this.cacheArcLengths;
        this.needsUpdate = !1;
        let e = [],
          n,
          s = this.getPoint(0),
          r = 0;
        e.push(0);
        for (let a = 1; a <= t; a++)
          ((n = this.getPoint(a / t)),
            (r += n.distanceTo(s)),
            e.push(r),
            (s = n));
        return ((this.cacheArcLengths = e), e);
      }
      updateArcLengths() {
        ((this.needsUpdate = !0), this.getLengths());
      }
      getUtoTmapping(t, e) {
        let n = this.getLengths(),
          s = 0,
          r = n.length,
          a;
        e ? (a = e) : (a = t * n[r - 1]);
        let o = 0,
          c = r - 1,
          l;
        for (; o <= c;)
          if (((s = Math.floor(o + (c - o) / 2)), (l = n[s] - a), l < 0))
            o = s + 1;
          else if (l > 0) c = s - 1;
          else {
            c = s;
            break;
          }
        if (((s = c), n[s] === a)) return s / (r - 1);
        let h = n[s],
          u = n[s + 1] - h,
          f = (a - h) / u;
        return (s + f) / (r - 1);
      }
      getTangent(t, e) {
        let s = t - 1e-4,
          r = t + 1e-4;
        (s < 0 && (s = 0), r > 1 && (r = 1));
        let a = this.getPoint(s),
          o = this.getPoint(r),
          c = e || (a.isVector2 ? new pt() : new I());
        return (c.copy(o).sub(a).normalize(), c);
      }
      getTangentAt(t, e) {
        let n = this.getUtoTmapping(t);
        return this.getTangent(n, e);
      }
      computeFrenetFrames(t, e) {
        let n = new I(),
          s = [],
          r = [],
          a = [],
          o = new I(),
          c = new Yt();
        for (let f = 0; f <= t; f++) {
          let g = f / t;
          s[f] = this.getTangentAt(g, new I());
        }
        ((r[0] = new I()), (a[0] = new I()));
        let l = Number.MAX_VALUE,
          h = Math.abs(s[0].x),
          d = Math.abs(s[0].y),
          u = Math.abs(s[0].z);
        (h <= l && ((l = h), n.set(1, 0, 0)),
          d <= l && ((l = d), n.set(0, 1, 0)),
          u <= l && n.set(0, 0, 1),
          o.crossVectors(s[0], n).normalize(),
          r[0].crossVectors(s[0], o),
          a[0].crossVectors(s[0], r[0]));
        for (let f = 1; f <= t; f++) {
          if (
            ((r[f] = r[f - 1].clone()),
            (a[f] = a[f - 1].clone()),
            o.crossVectors(s[f - 1], s[f]),
            o.length() > Number.EPSILON)
          ) {
            o.normalize();
            let g = Math.acos(xe(s[f - 1].dot(s[f]), -1, 1));
            r[f].applyMatrix4(c.makeRotationAxis(o, g));
          }
          a[f].crossVectors(s[f], r[f]);
        }
        if (e === !0) {
          let f = Math.acos(xe(r[0].dot(r[t]), -1, 1));
          ((f /= t), s[0].dot(o.crossVectors(r[0], r[t])) > 0 && (f = -f));
          for (let g = 1; g <= t; g++)
            (r[g].applyMatrix4(c.makeRotationAxis(s[g], f * g)),
              a[g].crossVectors(s[g], r[g]));
        }
        return { tangents: s, normals: r, binormals: a };
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return ((this.arcLengthDivisions = t.arcLengthDivisions), this);
      }
      toJSON() {
        let t = {
          metadata: { version: 4.6, type: "Curve", generator: "Curve.toJSON" },
        };
        return (
          (t.arcLengthDivisions = this.arcLengthDivisions),
          (t.type = this.type),
          t
        );
      }
      fromJSON(t) {
        return ((this.arcLengthDivisions = t.arcLengthDivisions), this);
      }
    },
    Rs = class extends Ke {
      constructor(
        t = 0,
        e = 0,
        n = 1,
        s = 1,
        r = 0,
        a = Math.PI * 2,
        o = !1,
        c = 0,
      ) {
        (super(),
          (this.isEllipseCurve = !0),
          (this.type = "EllipseCurve"),
          (this.aX = t),
          (this.aY = e),
          (this.xRadius = n),
          (this.yRadius = s),
          (this.aStartAngle = r),
          (this.aEndAngle = a),
          (this.aClockwise = o),
          (this.aRotation = c));
      }
      getPoint(t, e = new pt()) {
        let n = e,
          s = Math.PI * 2,
          r = this.aEndAngle - this.aStartAngle,
          a = Math.abs(r) < Number.EPSILON;
        for (; r < 0;) r += s;
        for (; r > s;) r -= s;
        (r < Number.EPSILON && (a ? (r = 0) : (r = s)),
          this.aClockwise === !0 && !a && (r === s ? (r = -s) : (r = r - s)));
        let o = this.aStartAngle + t * r,
          c = this.aX + this.xRadius * Math.cos(o),
          l = this.aY + this.yRadius * Math.sin(o);
        if (this.aRotation !== 0) {
          let h = Math.cos(this.aRotation),
            d = Math.sin(this.aRotation),
            u = c - this.aX,
            f = l - this.aY;
          ((c = u * h - f * d + this.aX), (l = u * d + f * h + this.aY));
        }
        return n.set(c, l);
      }
      copy(t) {
        return (
          super.copy(t),
          (this.aX = t.aX),
          (this.aY = t.aY),
          (this.xRadius = t.xRadius),
          (this.yRadius = t.yRadius),
          (this.aStartAngle = t.aStartAngle),
          (this.aEndAngle = t.aEndAngle),
          (this.aClockwise = t.aClockwise),
          (this.aRotation = t.aRotation),
          this
        );
      }
      toJSON() {
        let t = super.toJSON();
        return (
          (t.aX = this.aX),
          (t.aY = this.aY),
          (t.xRadius = this.xRadius),
          (t.yRadius = this.yRadius),
          (t.aStartAngle = this.aStartAngle),
          (t.aEndAngle = this.aEndAngle),
          (t.aClockwise = this.aClockwise),
          (t.aRotation = this.aRotation),
          t
        );
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          (this.aX = t.aX),
          (this.aY = t.aY),
          (this.xRadius = t.xRadius),
          (this.yRadius = t.yRadius),
          (this.aStartAngle = t.aStartAngle),
          (this.aEndAngle = t.aEndAngle),
          (this.aClockwise = t.aClockwise),
          (this.aRotation = t.aRotation),
          this
        );
      }
    },
    tc = class extends Rs {
      constructor(t, e, n, s, r, a) {
        (super(t, e, n, n, s, r, a),
          (this.isArcCurve = !0),
          (this.type = "ArcCurve"));
      }
    };
  function Lc() {
    let i = 0,
      t = 0,
      e = 0,
      n = 0;
    function s(r, a, o, c) {
      ((i = r),
        (t = o),
        (e = -3 * r + 3 * a - 2 * o - c),
        (n = 2 * r - 2 * a + o + c));
    }
    return {
      initCatmullRom: function (r, a, o, c, l) {
        s(a, o, l * (o - r), l * (c - a));
      },
      initNonuniformCatmullRom: function (r, a, o, c, l, h, d) {
        let u = (a - r) / l - (o - r) / (l + h) + (o - a) / h,
          f = (o - a) / h - (c - a) / (h + d) + (c - o) / d;
        ((u *= h), (f *= h), s(a, o, u, f));
      },
      calc: function (r) {
        let a = r * r,
          o = a * r;
        return i + t * r + e * a + n * o;
      },
    };
  }
  var yr = new I(),
    Ga = new Lc(),
    Wa = new Lc(),
    Xa = new Lc(),
    Zn = class extends Ke {
      constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
        (super(),
          (this.isCatmullRomCurve3 = !0),
          (this.type = "CatmullRomCurve3"),
          (this.points = t),
          (this.closed = e),
          (this.curveType = n),
          (this.tension = s));
      }
      getPoint(t, e = new I()) {
        let n = e,
          s = this.points,
          r = s.length,
          a = (r - (this.closed ? 0 : 1)) * t,
          o = Math.floor(a),
          c = a - o;
        this.closed
          ? (o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r)
          : c === 0 && o === r - 1 && ((o = r - 2), (c = 1));
        let l, h;
        this.closed || o > 0
          ? (l = s[(o - 1) % r])
          : (yr.subVectors(s[0], s[1]).add(s[0]), (l = yr));
        let d = s[o % r],
          u = s[(o + 1) % r];
        if (
          (this.closed || o + 2 < r
            ? (h = s[(o + 2) % r])
            : (yr.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), (h = yr)),
          this.curveType === "centripetal" || this.curveType === "chordal")
        ) {
          let f = this.curveType === "chordal" ? 0.5 : 0.25,
            g = Math.pow(l.distanceToSquared(d), f),
            _ = Math.pow(d.distanceToSquared(u), f),
            m = Math.pow(u.distanceToSquared(h), f);
          (_ < 1e-4 && (_ = 1),
            g < 1e-4 && (g = _),
            m < 1e-4 && (m = _),
            Ga.initNonuniformCatmullRom(l.x, d.x, u.x, h.x, g, _, m),
            Wa.initNonuniformCatmullRom(l.y, d.y, u.y, h.y, g, _, m),
            Xa.initNonuniformCatmullRom(l.z, d.z, u.z, h.z, g, _, m));
        } else
          this.curveType === "catmullrom" &&
            (Ga.initCatmullRom(l.x, d.x, u.x, h.x, this.tension),
            Wa.initCatmullRom(l.y, d.y, u.y, h.y, this.tension),
            Xa.initCatmullRom(l.z, d.z, u.z, h.z, this.tension));
        return (n.set(Ga.calc(c), Wa.calc(c), Xa.calc(c)), n);
      }
      copy(t) {
        (super.copy(t), (this.points = []));
        for (let e = 0, n = t.points.length; e < n; e++) {
          let s = t.points[e];
          this.points.push(s.clone());
        }
        return (
          (this.closed = t.closed),
          (this.curveType = t.curveType),
          (this.tension = t.tension),
          this
        );
      }
      toJSON() {
        let t = super.toJSON();
        t.points = [];
        for (let e = 0, n = this.points.length; e < n; e++) {
          let s = this.points[e];
          t.points.push(s.toArray());
        }
        return (
          (t.closed = this.closed),
          (t.curveType = this.curveType),
          (t.tension = this.tension),
          t
        );
      }
      fromJSON(t) {
        (super.fromJSON(t), (this.points = []));
        for (let e = 0, n = t.points.length; e < n; e++) {
          let s = t.points[e];
          this.points.push(new I().fromArray(s));
        }
        return (
          (this.closed = t.closed),
          (this.curveType = t.curveType),
          (this.tension = t.tension),
          this
        );
      }
    };
  function _h(i, t, e, n, s) {
    let r = (n - t) * 0.5,
      a = (s - e) * 0.5,
      o = i * i,
      c = i * o;
    return (
      (2 * e - 2 * n + r + a) * c + (-3 * e + 3 * n - 2 * r - a) * o + r * i + e
    );
  }
  function Sg(i, t) {
    let e = 1 - i;
    return e * e * t;
  }
  function Eg(i, t) {
    return 2 * (1 - i) * i * t;
  }
  function wg(i, t) {
    return i * i * t;
  }
  function vs(i, t, e, n) {
    return Sg(i, t) + Eg(i, e) + wg(i, n);
  }
  function Tg(i, t) {
    let e = 1 - i;
    return e * e * e * t;
  }
  function Ag(i, t) {
    let e = 1 - i;
    return 3 * e * e * i * t;
  }
  function Cg(i, t) {
    return 3 * (1 - i) * i * i * t;
  }
  function Rg(i, t) {
    return i * i * i * t;
  }
  function ys(i, t, e, n, s) {
    return Tg(i, t) + Ag(i, e) + Cg(i, n) + Rg(i, s);
  }
  var Hr = class extends Ke {
      constructor(t = new pt(), e = new pt(), n = new pt(), s = new pt()) {
        (super(),
          (this.isCubicBezierCurve = !0),
          (this.type = "CubicBezierCurve"),
          (this.v0 = t),
          (this.v1 = e),
          (this.v2 = n),
          (this.v3 = s));
      }
      getPoint(t, e = new pt()) {
        let n = e,
          s = this.v0,
          r = this.v1,
          a = this.v2,
          o = this.v3;
        return (n.set(ys(t, s.x, r.x, a.x, o.x), ys(t, s.y, r.y, a.y, o.y)), n);
      }
      copy(t) {
        return (
          super.copy(t),
          this.v0.copy(t.v0),
          this.v1.copy(t.v1),
          this.v2.copy(t.v2),
          this.v3.copy(t.v3),
          this
        );
      }
      toJSON() {
        let t = super.toJSON();
        return (
          (t.v0 = this.v0.toArray()),
          (t.v1 = this.v1.toArray()),
          (t.v2 = this.v2.toArray()),
          (t.v3 = this.v3.toArray()),
          t
        );
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          this.v0.fromArray(t.v0),
          this.v1.fromArray(t.v1),
          this.v2.fromArray(t.v2),
          this.v3.fromArray(t.v3),
          this
        );
      }
    },
    ec = class extends Ke {
      constructor(t = new I(), e = new I(), n = new I(), s = new I()) {
        (super(),
          (this.isCubicBezierCurve3 = !0),
          (this.type = "CubicBezierCurve3"),
          (this.v0 = t),
          (this.v1 = e),
          (this.v2 = n),
          (this.v3 = s));
      }
      getPoint(t, e = new I()) {
        let n = e,
          s = this.v0,
          r = this.v1,
          a = this.v2,
          o = this.v3;
        return (
          n.set(
            ys(t, s.x, r.x, a.x, o.x),
            ys(t, s.y, r.y, a.y, o.y),
            ys(t, s.z, r.z, a.z, o.z),
          ),
          n
        );
      }
      copy(t) {
        return (
          super.copy(t),
          this.v0.copy(t.v0),
          this.v1.copy(t.v1),
          this.v2.copy(t.v2),
          this.v3.copy(t.v3),
          this
        );
      }
      toJSON() {
        let t = super.toJSON();
        return (
          (t.v0 = this.v0.toArray()),
          (t.v1 = this.v1.toArray()),
          (t.v2 = this.v2.toArray()),
          (t.v3 = this.v3.toArray()),
          t
        );
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          this.v0.fromArray(t.v0),
          this.v1.fromArray(t.v1),
          this.v2.fromArray(t.v2),
          this.v3.fromArray(t.v3),
          this
        );
      }
    },
    Vr = class extends Ke {
      constructor(t = new pt(), e = new pt()) {
        (super(),
          (this.isLineCurve = !0),
          (this.type = "LineCurve"),
          (this.v1 = t),
          (this.v2 = e));
      }
      getPoint(t, e = new pt()) {
        let n = e;
        return (
          t === 1
            ? n.copy(this.v2)
            : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)),
          n
        );
      }
      getPointAt(t, e) {
        return this.getPoint(t, e);
      }
      getTangent(t, e = new pt()) {
        return e.subVectors(this.v2, this.v1).normalize();
      }
      getTangentAt(t, e) {
        return this.getTangent(t, e);
      }
      copy(t) {
        return (super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t);
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          this.v1.fromArray(t.v1),
          this.v2.fromArray(t.v2),
          this
        );
      }
    },
    nc = class extends Ke {
      constructor(t = new I(), e = new I()) {
        (super(),
          (this.isLineCurve3 = !0),
          (this.type = "LineCurve3"),
          (this.v1 = t),
          (this.v2 = e));
      }
      getPoint(t, e = new I()) {
        let n = e;
        return (
          t === 1
            ? n.copy(this.v2)
            : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)),
          n
        );
      }
      getPointAt(t, e) {
        return this.getPoint(t, e);
      }
      getTangent(t, e = new I()) {
        return e.subVectors(this.v2, this.v1).normalize();
      }
      getTangentAt(t, e) {
        return this.getTangent(t, e);
      }
      copy(t) {
        return (super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t);
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          this.v1.fromArray(t.v1),
          this.v2.fromArray(t.v2),
          this
        );
      }
    },
    Gr = class extends Ke {
      constructor(t = new pt(), e = new pt(), n = new pt()) {
        (super(),
          (this.isQuadraticBezierCurve = !0),
          (this.type = "QuadraticBezierCurve"),
          (this.v0 = t),
          (this.v1 = e),
          (this.v2 = n));
      }
      getPoint(t, e = new pt()) {
        let n = e,
          s = this.v0,
          r = this.v1,
          a = this.v2;
        return (n.set(vs(t, s.x, r.x, a.x), vs(t, s.y, r.y, a.y)), n);
      }
      copy(t) {
        return (
          super.copy(t),
          this.v0.copy(t.v0),
          this.v1.copy(t.v1),
          this.v2.copy(t.v2),
          this
        );
      }
      toJSON() {
        let t = super.toJSON();
        return (
          (t.v0 = this.v0.toArray()),
          (t.v1 = this.v1.toArray()),
          (t.v2 = this.v2.toArray()),
          t
        );
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          this.v0.fromArray(t.v0),
          this.v1.fromArray(t.v1),
          this.v2.fromArray(t.v2),
          this
        );
      }
    },
    ic = class extends Ke {
      constructor(t = new I(), e = new I(), n = new I()) {
        (super(),
          (this.isQuadraticBezierCurve3 = !0),
          (this.type = "QuadraticBezierCurve3"),
          (this.v0 = t),
          (this.v1 = e),
          (this.v2 = n));
      }
      getPoint(t, e = new I()) {
        let n = e,
          s = this.v0,
          r = this.v1,
          a = this.v2;
        return (
          n.set(
            vs(t, s.x, r.x, a.x),
            vs(t, s.y, r.y, a.y),
            vs(t, s.z, r.z, a.z),
          ),
          n
        );
      }
      copy(t) {
        return (
          super.copy(t),
          this.v0.copy(t.v0),
          this.v1.copy(t.v1),
          this.v2.copy(t.v2),
          this
        );
      }
      toJSON() {
        let t = super.toJSON();
        return (
          (t.v0 = this.v0.toArray()),
          (t.v1 = this.v1.toArray()),
          (t.v2 = this.v2.toArray()),
          t
        );
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          this.v0.fromArray(t.v0),
          this.v1.fromArray(t.v1),
          this.v2.fromArray(t.v2),
          this
        );
      }
    },
    Wr = class extends Ke {
      constructor(t = []) {
        (super(),
          (this.isSplineCurve = !0),
          (this.type = "SplineCurve"),
          (this.points = t));
      }
      getPoint(t, e = new pt()) {
        let n = e,
          s = this.points,
          r = (s.length - 1) * t,
          a = Math.floor(r),
          o = r - a,
          c = s[a === 0 ? a : a - 1],
          l = s[a],
          h = s[a > s.length - 2 ? s.length - 1 : a + 1],
          d = s[a > s.length - 3 ? s.length - 1 : a + 2];
        return (n.set(_h(o, c.x, l.x, h.x, d.x), _h(o, c.y, l.y, h.y, d.y)), n);
      }
      copy(t) {
        (super.copy(t), (this.points = []));
        for (let e = 0, n = t.points.length; e < n; e++) {
          let s = t.points[e];
          this.points.push(s.clone());
        }
        return this;
      }
      toJSON() {
        let t = super.toJSON();
        t.points = [];
        for (let e = 0, n = this.points.length; e < n; e++) {
          let s = this.points[e];
          t.points.push(s.toArray());
        }
        return t;
      }
      fromJSON(t) {
        (super.fromJSON(t), (this.points = []));
        for (let e = 0, n = t.points.length; e < n; e++) {
          let s = t.points[e];
          this.points.push(new pt().fromArray(s));
        }
        return this;
      }
    },
    xh = Object.freeze({
      __proto__: null,
      ArcCurve: tc,
      CatmullRomCurve3: Zn,
      CubicBezierCurve: Hr,
      CubicBezierCurve3: ec,
      EllipseCurve: Rs,
      LineCurve: Vr,
      LineCurve3: nc,
      QuadraticBezierCurve: Gr,
      QuadraticBezierCurve3: ic,
      SplineCurve: Wr,
    }),
    sc = class extends Ke {
      constructor() {
        (super(),
          (this.type = "CurvePath"),
          (this.curves = []),
          (this.autoClose = !1));
      }
      add(t) {
        this.curves.push(t);
      }
      closePath() {
        let t = this.curves[0].getPoint(0),
          e = this.curves[this.curves.length - 1].getPoint(1);
        if (!t.equals(e)) {
          let n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
          this.curves.push(new xh[n](e, t));
        }
        return this;
      }
      getPoint(t, e) {
        let n = t * this.getLength(),
          s = this.getCurveLengths(),
          r = 0;
        for (; r < s.length;) {
          if (s[r] >= n) {
            let a = s[r] - n,
              o = this.curves[r],
              c = o.getLength(),
              l = c === 0 ? 0 : 1 - a / c;
            return o.getPointAt(l, e);
          }
          r++;
        }
        return null;
      }
      getLength() {
        let t = this.getCurveLengths();
        return t[t.length - 1];
      }
      updateArcLengths() {
        ((this.needsUpdate = !0),
          (this.cacheLengths = null),
          this.getCurveLengths());
      }
      getCurveLengths() {
        if (
          this.cacheLengths &&
          this.cacheLengths.length === this.curves.length
        )
          return this.cacheLengths;
        let t = [],
          e = 0;
        for (let n = 0, s = this.curves.length; n < s; n++)
          ((e += this.curves[n].getLength()), t.push(e));
        return ((this.cacheLengths = t), t);
      }
      getSpacedPoints(t = 40) {
        let e = [];
        for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
        return (this.autoClose && e.push(e[0]), e);
      }
      getPoints(t = 12) {
        let e = [],
          n;
        for (let s = 0, r = this.curves; s < r.length; s++) {
          let a = r[s],
            o = a.isEllipseCurve
              ? t * 2
              : a.isLineCurve || a.isLineCurve3
                ? 1
                : a.isSplineCurve
                  ? t * a.points.length
                  : t,
            c = a.getPoints(o);
          for (let l = 0; l < c.length; l++) {
            let h = c[l];
            (n && n.equals(h)) || (e.push(h), (n = h));
          }
        }
        return (
          this.autoClose &&
            e.length > 1 &&
            !e[e.length - 1].equals(e[0]) &&
            e.push(e[0]),
          e
        );
      }
      copy(t) {
        (super.copy(t), (this.curves = []));
        for (let e = 0, n = t.curves.length; e < n; e++) {
          let s = t.curves[e];
          this.curves.push(s.clone());
        }
        return ((this.autoClose = t.autoClose), this);
      }
      toJSON() {
        let t = super.toJSON();
        ((t.autoClose = this.autoClose), (t.curves = []));
        for (let e = 0, n = this.curves.length; e < n; e++) {
          let s = this.curves[e];
          t.curves.push(s.toJSON());
        }
        return t;
      }
      fromJSON(t) {
        (super.fromJSON(t), (this.autoClose = t.autoClose), (this.curves = []));
        for (let e = 0, n = t.curves.length; e < n; e++) {
          let s = t.curves[e];
          this.curves.push(new xh[s.type]().fromJSON(s));
        }
        return this;
      }
    },
    rc = class extends sc {
      constructor(t) {
        (super(),
          (this.type = "Path"),
          (this.currentPoint = new pt()),
          t && this.setFromPoints(t));
      }
      setFromPoints(t) {
        this.moveTo(t[0].x, t[0].y);
        for (let e = 1, n = t.length; e < n; e++) this.lineTo(t[e].x, t[e].y);
        return this;
      }
      moveTo(t, e) {
        return (this.currentPoint.set(t, e), this);
      }
      lineTo(t, e) {
        let n = new Vr(this.currentPoint.clone(), new pt(t, e));
        return (this.curves.push(n), this.currentPoint.set(t, e), this);
      }
      quadraticCurveTo(t, e, n, s) {
        let r = new Gr(this.currentPoint.clone(), new pt(t, e), new pt(n, s));
        return (this.curves.push(r), this.currentPoint.set(n, s), this);
      }
      bezierCurveTo(t, e, n, s, r, a) {
        let o = new Hr(
          this.currentPoint.clone(),
          new pt(t, e),
          new pt(n, s),
          new pt(r, a),
        );
        return (this.curves.push(o), this.currentPoint.set(r, a), this);
      }
      splineThru(t) {
        let e = [this.currentPoint.clone()].concat(t),
          n = new Wr(e);
        return (
          this.curves.push(n),
          this.currentPoint.copy(t[t.length - 1]),
          this
        );
      }
      arc(t, e, n, s, r, a) {
        let o = this.currentPoint.x,
          c = this.currentPoint.y;
        return (this.absarc(t + o, e + c, n, s, r, a), this);
      }
      absarc(t, e, n, s, r, a) {
        return (this.absellipse(t, e, n, n, s, r, a), this);
      }
      ellipse(t, e, n, s, r, a, o, c) {
        let l = this.currentPoint.x,
          h = this.currentPoint.y;
        return (this.absellipse(t + l, e + h, n, s, r, a, o, c), this);
      }
      absellipse(t, e, n, s, r, a, o, c) {
        let l = new Rs(t, e, n, s, r, a, o, c);
        if (this.curves.length > 0) {
          let d = l.getPoint(0);
          d.equals(this.currentPoint) || this.lineTo(d.x, d.y);
        }
        this.curves.push(l);
        let h = l.getPoint(1);
        return (this.currentPoint.copy(h), this);
      }
      copy(t) {
        return (super.copy(t), this.currentPoint.copy(t.currentPoint), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.currentPoint = this.currentPoint.toArray()), t);
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          this.currentPoint.fromArray(t.currentPoint),
          this
        );
      }
    },
    ac = class i extends we {
      constructor(
        t = [new pt(0, -0.5), new pt(0.5, 0), new pt(0, 0.5)],
        e = 12,
        n = 0,
        s = Math.PI * 2,
      ) {
        (super(),
          (this.type = "LatheGeometry"),
          (this.parameters = {
            points: t,
            segments: e,
            phiStart: n,
            phiLength: s,
          }),
          (e = Math.floor(e)),
          (s = xe(s, 0, Math.PI * 2)));
        let r = [],
          a = [],
          o = [],
          c = [],
          l = [],
          h = 1 / e,
          d = new I(),
          u = new pt(),
          f = new I(),
          g = new I(),
          _ = new I(),
          m = 0,
          p = 0;
        for (let E = 0; E <= t.length - 1; E++)
          switch (E) {
            case 0:
              ((m = t[E + 1].x - t[E].x),
                (p = t[E + 1].y - t[E].y),
                (f.x = p * 1),
                (f.y = -m),
                (f.z = p * 0),
                _.copy(f),
                f.normalize(),
                c.push(f.x, f.y, f.z));
              break;
            case t.length - 1:
              c.push(_.x, _.y, _.z);
              break;
            default:
              ((m = t[E + 1].x - t[E].x),
                (p = t[E + 1].y - t[E].y),
                (f.x = p * 1),
                (f.y = -m),
                (f.z = p * 0),
                g.copy(f),
                (f.x += _.x),
                (f.y += _.y),
                (f.z += _.z),
                f.normalize(),
                c.push(f.x, f.y, f.z),
                _.copy(g));
          }
        for (let E = 0; E <= e; E++) {
          let b = n + E * h * s,
            x = Math.sin(b),
            C = Math.cos(b);
          for (let w = 0; w <= t.length - 1; w++) {
            ((d.x = t[w].x * x),
              (d.y = t[w].y),
              (d.z = t[w].x * C),
              a.push(d.x, d.y, d.z),
              (u.x = E / e),
              (u.y = w / (t.length - 1)),
              o.push(u.x, u.y));
            let A = c[3 * w + 0] * x,
              R = c[3 * w + 1],
              S = c[3 * w + 0] * C;
            l.push(A, R, S);
          }
        }
        for (let E = 0; E < e; E++)
          for (let b = 0; b < t.length - 1; b++) {
            let x = b + E * t.length,
              C = x,
              w = x + t.length,
              A = x + t.length + 1,
              R = x + 1;
            (r.push(C, w, R), r.push(A, R, w));
          }
        (this.setIndex(r),
          this.setAttribute("position", new ce(a, 3)),
          this.setAttribute("uv", new ce(o, 2)),
          this.setAttribute("normal", new ce(l, 3)));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.parameters = Object.assign({}, t.parameters)),
          this
        );
      }
      static fromJSON(t) {
        return new i(t.points, t.segments, t.phiStart, t.phiLength);
      }
    },
    Xr = class i extends ac {
      constructor(t = 1, e = 1, n = 4, s = 8) {
        let r = new rc();
        (r.absarc(0, -e / 2, t, Math.PI * 1.5, 0),
          r.absarc(0, e / 2, t, 0, Math.PI * 0.5),
          super(r.getPoints(n), s),
          (this.type = "CapsuleGeometry"),
          (this.parameters = {
            radius: t,
            length: e,
            capSegments: n,
            radialSegments: s,
          }));
      }
      static fromJSON(t) {
        return new i(t.radius, t.length, t.capSegments, t.radialSegments);
      }
    };
  var $r = class i extends we {
    constructor(
      t = 1,
      e = 1,
      n = 1,
      s = 32,
      r = 1,
      a = !1,
      o = 0,
      c = Math.PI * 2,
    ) {
      (super(),
        (this.type = "CylinderGeometry"),
        (this.parameters = {
          radiusTop: t,
          radiusBottom: e,
          height: n,
          radialSegments: s,
          heightSegments: r,
          openEnded: a,
          thetaStart: o,
          thetaLength: c,
        }));
      let l = this;
      ((s = Math.floor(s)), (r = Math.floor(r)));
      let h = [],
        d = [],
        u = [],
        f = [],
        g = 0,
        _ = [],
        m = n / 2,
        p = 0;
      (E(),
        a === !1 && (t > 0 && b(!0), e > 0 && b(!1)),
        this.setIndex(h),
        this.setAttribute("position", new ce(d, 3)),
        this.setAttribute("normal", new ce(u, 3)),
        this.setAttribute("uv", new ce(f, 2)));
      function E() {
        let x = new I(),
          C = new I(),
          w = 0,
          A = (e - t) / n;
        for (let R = 0; R <= r; R++) {
          let S = [],
            y = R / r,
            P = y * (e - t) + t;
          for (let k = 0; k <= s; k++) {
            let O = k / s,
              H = O * c + o,
              J = Math.sin(H),
              W = Math.cos(H);
            ((C.x = P * J),
              (C.y = -y * n + m),
              (C.z = P * W),
              d.push(C.x, C.y, C.z),
              x.set(J, A, W).normalize(),
              u.push(x.x, x.y, x.z),
              f.push(O, 1 - y),
              S.push(g++));
          }
          _.push(S);
        }
        for (let R = 0; R < s; R++)
          for (let S = 0; S < r; S++) {
            let y = _[S][R],
              P = _[S + 1][R],
              k = _[S + 1][R + 1],
              O = _[S][R + 1];
            ((t > 0 || S !== 0) && (h.push(y, P, O), (w += 3)),
              (e > 0 || S !== r - 1) && (h.push(P, k, O), (w += 3)));
          }
        (l.addGroup(p, w, 0), (p += w));
      }
      function b(x) {
        let C = g,
          w = new pt(),
          A = new I(),
          R = 0,
          S = x === !0 ? t : e,
          y = x === !0 ? 1 : -1;
        for (let k = 1; k <= s; k++)
          (d.push(0, m * y, 0), u.push(0, y, 0), f.push(0.5, 0.5), g++);
        let P = g;
        for (let k = 0; k <= s; k++) {
          let H = (k / s) * c + o,
            J = Math.cos(H),
            W = Math.sin(H);
          ((A.x = S * W),
            (A.y = m * y),
            (A.z = S * J),
            d.push(A.x, A.y, A.z),
            u.push(0, y, 0),
            (w.x = J * 0.5 + 0.5),
            (w.y = W * 0.5 * y + 0.5),
            f.push(w.x, w.y),
            g++);
        }
        for (let k = 0; k < s; k++) {
          let O = C + k,
            H = P + k;
          (x === !0 ? h.push(H, H + 1, O) : h.push(H + 1, H, O), (R += 3));
        }
        (l.addGroup(p, R, x === !0 ? 1 : 2), (p += R));
      }
    }
    copy(t) {
      return (
        super.copy(t),
        (this.parameters = Object.assign({}, t.parameters)),
        this
      );
    }
    static fromJSON(t) {
      return new i(
        t.radiusTop,
        t.radiusBottom,
        t.height,
        t.radialSegments,
        t.heightSegments,
        t.openEnded,
        t.thetaStart,
        t.thetaLength,
      );
    }
  };
  var qr = class i extends we {
    constructor(
      t = 1,
      e = 32,
      n = 16,
      s = 0,
      r = Math.PI * 2,
      a = 0,
      o = Math.PI,
    ) {
      (super(),
        (this.type = "SphereGeometry"),
        (this.parameters = {
          radius: t,
          widthSegments: e,
          heightSegments: n,
          phiStart: s,
          phiLength: r,
          thetaStart: a,
          thetaLength: o,
        }),
        (e = Math.max(3, Math.floor(e))),
        (n = Math.max(2, Math.floor(n))));
      let c = Math.min(a + o, Math.PI),
        l = 0,
        h = [],
        d = new I(),
        u = new I(),
        f = [],
        g = [],
        _ = [],
        m = [];
      for (let p = 0; p <= n; p++) {
        let E = [],
          b = p / n,
          x = 0;
        p === 0 && a === 0
          ? (x = 0.5 / e)
          : p === n && c === Math.PI && (x = -0.5 / e);
        for (let C = 0; C <= e; C++) {
          let w = C / e;
          ((d.x = -t * Math.cos(s + w * r) * Math.sin(a + b * o)),
            (d.y = t * Math.cos(a + b * o)),
            (d.z = t * Math.sin(s + w * r) * Math.sin(a + b * o)),
            g.push(d.x, d.y, d.z),
            u.copy(d).normalize(),
            _.push(u.x, u.y, u.z),
            m.push(w + x, 1 - b),
            E.push(l++));
        }
        h.push(E);
      }
      for (let p = 0; p < n; p++)
        for (let E = 0; E < e; E++) {
          let b = h[p][E + 1],
            x = h[p][E],
            C = h[p + 1][E],
            w = h[p + 1][E + 1];
          ((p !== 0 || a > 0) && f.push(b, x, w),
            (p !== n - 1 || c < Math.PI) && f.push(x, C, w));
        }
      (this.setIndex(f),
        this.setAttribute("position", new ce(g, 3)),
        this.setAttribute("normal", new ce(_, 3)),
        this.setAttribute("uv", new ce(m, 2)));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.parameters = Object.assign({}, t.parameters)),
        this
      );
    }
    static fromJSON(t) {
      return new i(
        t.radius,
        t.widthSegments,
        t.heightSegments,
        t.phiStart,
        t.phiLength,
        t.thetaStart,
        t.thetaLength,
      );
    }
  };
  var Is = class extends In {
    static get type() {
      return "MeshStandardMaterial";
    }
    constructor(t) {
      (super(),
        (this.isMeshStandardMaterial = !0),
        (this.defines = { STANDARD: "" }),
        (this.color = new Tt(16777215)),
        (this.roughness = 1),
        (this.metalness = 0),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new Tt(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = Rc),
        (this.normalScale = new pt(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.roughnessMap = null),
        (this.metalnessMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new ke()),
        (this.envMapIntensity = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.defines = { STANDARD: "" }),
        this.color.copy(t.color),
        (this.roughness = t.roughness),
        (this.metalness = t.metalness),
        (this.map = t.map),
        (this.lightMap = t.lightMap),
        (this.lightMapIntensity = t.lightMapIntensity),
        (this.aoMap = t.aoMap),
        (this.aoMapIntensity = t.aoMapIntensity),
        this.emissive.copy(t.emissive),
        (this.emissiveMap = t.emissiveMap),
        (this.emissiveIntensity = t.emissiveIntensity),
        (this.bumpMap = t.bumpMap),
        (this.bumpScale = t.bumpScale),
        (this.normalMap = t.normalMap),
        (this.normalMapType = t.normalMapType),
        this.normalScale.copy(t.normalScale),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        (this.roughnessMap = t.roughnessMap),
        (this.metalnessMap = t.metalnessMap),
        (this.alphaMap = t.alphaMap),
        (this.envMap = t.envMap),
        this.envMapRotation.copy(t.envMapRotation),
        (this.envMapIntensity = t.envMapIntensity),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.wireframeLinecap = t.wireframeLinecap),
        (this.wireframeLinejoin = t.wireframeLinejoin),
        (this.flatShading = t.flatShading),
        (this.fog = t.fog),
        this
      );
    }
  };
  var pi = class extends In {
    static get type() {
      return "MeshLambertMaterial";
    }
    constructor(t) {
      (super(),
        (this.isMeshLambertMaterial = !0),
        (this.color = new Tt(16777215)),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new Tt(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = Rc),
        (this.normalScale = new pt(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.specularMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new ke()),
        (this.combine = yc),
        (this.reflectivity = 1),
        (this.refractionRatio = 0.98),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        this.color.copy(t.color),
        (this.map = t.map),
        (this.lightMap = t.lightMap),
        (this.lightMapIntensity = t.lightMapIntensity),
        (this.aoMap = t.aoMap),
        (this.aoMapIntensity = t.aoMapIntensity),
        this.emissive.copy(t.emissive),
        (this.emissiveMap = t.emissiveMap),
        (this.emissiveIntensity = t.emissiveIntensity),
        (this.bumpMap = t.bumpMap),
        (this.bumpScale = t.bumpScale),
        (this.normalMap = t.normalMap),
        (this.normalMapType = t.normalMapType),
        this.normalScale.copy(t.normalScale),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        (this.specularMap = t.specularMap),
        (this.alphaMap = t.alphaMap),
        (this.envMap = t.envMap),
        this.envMapRotation.copy(t.envMapRotation),
        (this.combine = t.combine),
        (this.reflectivity = t.reflectivity),
        (this.refractionRatio = t.refractionRatio),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.wireframeLinecap = t.wireframeLinecap),
        (this.wireframeLinejoin = t.wireframeLinejoin),
        (this.flatShading = t.flatShading),
        (this.fog = t.fog),
        this
      );
    }
  };
  function Mr(i, t, e) {
    return !i || (!e && i.constructor === t)
      ? i
      : typeof t.BYTES_PER_ELEMENT == "number"
        ? new t(i)
        : Array.prototype.slice.call(i);
  }
  function Ig(i) {
    return ArrayBuffer.isView(i) && !(i instanceof DataView);
  }
  var ji = class {
      constructor(t, e, n, s) {
        ((this.parameterPositions = t),
          (this._cachedIndex = 0),
          (this.resultBuffer = s !== void 0 ? s : new e.constructor(n)),
          (this.sampleValues = e),
          (this.valueSize = n),
          (this.settings = null),
          (this.DefaultSettings_ = {}));
      }
      evaluate(t) {
        let e = this.parameterPositions,
          n = this._cachedIndex,
          s = e[n],
          r = e[n - 1];
        n: {
          t: {
            let a;
            e: {
              i: if (!(t < s)) {
                for (let o = n + 2; ;) {
                  if (s === void 0) {
                    if (t < r) break i;
                    return (
                      (n = e.length),
                      (this._cachedIndex = n),
                      this.copySampleValue_(n - 1)
                    );
                  }
                  if (n === o) break;
                  if (((r = s), (s = e[++n]), t < s)) break t;
                }
                a = e.length;
                break e;
              }
              if (!(t >= r)) {
                let o = e[1];
                t < o && ((n = 2), (r = o));
                for (let c = n - 2; ;) {
                  if (r === void 0)
                    return ((this._cachedIndex = 0), this.copySampleValue_(0));
                  if (n === c) break;
                  if (((s = r), (r = e[--n - 1]), t >= r)) break t;
                }
                ((a = n), (n = 0));
                break e;
              }
              break n;
            }
            for (; n < a;) {
              let o = (n + a) >>> 1;
              t < e[o] ? (a = o) : (n = o + 1);
            }
            if (((s = e[n]), (r = e[n - 1]), r === void 0))
              return ((this._cachedIndex = 0), this.copySampleValue_(0));
            if (s === void 0)
              return (
                (n = e.length),
                (this._cachedIndex = n),
                this.copySampleValue_(n - 1)
              );
          }
          ((this._cachedIndex = n), this.intervalChanged_(n, r, s));
        }
        return this.interpolate_(n, r, t, s);
      }
      getSettings_() {
        return this.settings || this.DefaultSettings_;
      }
      copySampleValue_(t) {
        let e = this.resultBuffer,
          n = this.sampleValues,
          s = this.valueSize,
          r = t * s;
        for (let a = 0; a !== s; ++a) e[a] = n[r + a];
        return e;
      }
      interpolate_() {
        throw new Error("call to abstract method");
      }
      intervalChanged_() {}
    },
    oc = class extends ji {
      constructor(t, e, n, s) {
        (super(t, e, n, s),
          (this._weightPrev = -0),
          (this._offsetPrev = -0),
          (this._weightNext = -0),
          (this._offsetNext = -0),
          (this.DefaultSettings_ = { endingStart: gl, endingEnd: gl }));
      }
      intervalChanged_(t, e, n) {
        let s = this.parameterPositions,
          r = t - 2,
          a = t + 1,
          o = s[r],
          c = s[a];
        if (o === void 0)
          switch (this.getSettings_().endingStart) {
            case _l:
              ((r = t), (o = 2 * e - n));
              break;
            case xl:
              ((r = s.length - 2), (o = e + s[r] - s[r + 1]));
              break;
            default:
              ((r = t), (o = n));
          }
        if (c === void 0)
          switch (this.getSettings_().endingEnd) {
            case _l:
              ((a = t), (c = 2 * n - e));
              break;
            case xl:
              ((a = 1), (c = n + s[1] - s[0]));
              break;
            default:
              ((a = t - 1), (c = e));
          }
        let l = (n - e) * 0.5,
          h = this.valueSize;
        ((this._weightPrev = l / (e - o)),
          (this._weightNext = l / (c - n)),
          (this._offsetPrev = r * h),
          (this._offsetNext = a * h));
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          c = t * o,
          l = c - o,
          h = this._offsetPrev,
          d = this._offsetNext,
          u = this._weightPrev,
          f = this._weightNext,
          g = (n - e) / (s - e),
          _ = g * g,
          m = _ * g,
          p = -u * m + 2 * u * _ - u * g,
          E = (1 + u) * m + (-1.5 - 2 * u) * _ + (-0.5 + u) * g + 1,
          b = (-1 - f) * m + (1.5 + f) * _ + 0.5 * g,
          x = f * m - f * _;
        for (let C = 0; C !== o; ++C)
          r[C] = p * a[h + C] + E * a[l + C] + b * a[c + C] + x * a[d + C];
        return r;
      }
    },
    cc = class extends ji {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          c = t * o,
          l = c - o,
          h = (n - e) / (s - e),
          d = 1 - h;
        for (let u = 0; u !== o; ++u) r[u] = a[l + u] * d + a[c + u] * h;
        return r;
      }
    },
    lc = class extends ji {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      interpolate_(t) {
        return this.copySampleValue_(t - 1);
      }
    },
    cn = class {
      constructor(t, e, n, s) {
        if (t === void 0)
          throw new Error("THREE.KeyframeTrack: track name is undefined");
        if (e === void 0 || e.length === 0)
          throw new Error(
            "THREE.KeyframeTrack: no keyframes in track named " + t,
          );
        ((this.name = t),
          (this.times = Mr(e, this.TimeBufferType)),
          (this.values = Mr(n, this.ValueBufferType)),
          this.setInterpolation(s || this.DefaultInterpolation));
      }
      static toJSON(t) {
        let e = t.constructor,
          n;
        if (e.toJSON !== this.toJSON) n = e.toJSON(t);
        else {
          n = {
            name: t.name,
            times: Mr(t.times, Array),
            values: Mr(t.values, Array),
          };
          let s = t.getInterpolation();
          s !== t.DefaultInterpolation && (n.interpolation = s);
        }
        return ((n.type = t.ValueTypeName), n);
      }
      InterpolantFactoryMethodDiscrete(t) {
        return new lc(this.times, this.values, this.getValueSize(), t);
      }
      InterpolantFactoryMethodLinear(t) {
        return new cc(this.times, this.values, this.getValueSize(), t);
      }
      InterpolantFactoryMethodSmooth(t) {
        return new oc(this.times, this.values, this.getValueSize(), t);
      }
      setInterpolation(t) {
        let e;
        switch (t) {
          case Ar:
            e = this.InterpolantFactoryMethodDiscrete;
            break;
          case Uo:
            e = this.InterpolantFactoryMethodLinear;
            break;
          case ga:
            e = this.InterpolantFactoryMethodSmooth;
            break;
        }
        if (e === void 0) {
          let n =
            "unsupported interpolation for " +
            this.ValueTypeName +
            " keyframe track named " +
            this.name;
          if (this.createInterpolant === void 0)
            if (t !== this.DefaultInterpolation)
              this.setInterpolation(this.DefaultInterpolation);
            else throw new Error(n);
          return (console.warn("THREE.KeyframeTrack:", n), this);
        }
        return ((this.createInterpolant = e), this);
      }
      getInterpolation() {
        switch (this.createInterpolant) {
          case this.InterpolantFactoryMethodDiscrete:
            return Ar;
          case this.InterpolantFactoryMethodLinear:
            return Uo;
          case this.InterpolantFactoryMethodSmooth:
            return ga;
        }
      }
      getValueSize() {
        return this.values.length / this.times.length;
      }
      shift(t) {
        if (t !== 0) {
          let e = this.times;
          for (let n = 0, s = e.length; n !== s; ++n) e[n] += t;
        }
        return this;
      }
      scale(t) {
        if (t !== 1) {
          let e = this.times;
          for (let n = 0, s = e.length; n !== s; ++n) e[n] *= t;
        }
        return this;
      }
      trim(t, e) {
        let n = this.times,
          s = n.length,
          r = 0,
          a = s - 1;
        for (; r !== s && n[r] < t;) ++r;
        for (; a !== -1 && n[a] > e;) --a;
        if ((++a, r !== 0 || a !== s)) {
          r >= a && ((a = Math.max(a, 1)), (r = a - 1));
          let o = this.getValueSize();
          ((this.times = n.slice(r, a)),
            (this.values = this.values.slice(r * o, a * o)));
        }
        return this;
      }
      validate() {
        let t = !0,
          e = this.getValueSize();
        e - Math.floor(e) !== 0 &&
          (console.error(
            "THREE.KeyframeTrack: Invalid value size in track.",
            this,
          ),
          (t = !1));
        let n = this.times,
          s = this.values,
          r = n.length;
        r === 0 &&
          (console.error("THREE.KeyframeTrack: Track is empty.", this),
          (t = !1));
        let a = null;
        for (let o = 0; o !== r; o++) {
          let c = n[o];
          if (typeof c == "number" && isNaN(c)) {
            (console.error(
              "THREE.KeyframeTrack: Time is not a valid number.",
              this,
              o,
              c,
            ),
              (t = !1));
            break;
          }
          if (a !== null && a > c) {
            (console.error(
              "THREE.KeyframeTrack: Out of order keys.",
              this,
              o,
              c,
              a,
            ),
              (t = !1));
            break;
          }
          a = c;
        }
        if (s !== void 0 && Ig(s))
          for (let o = 0, c = s.length; o !== c; ++o) {
            let l = s[o];
            if (isNaN(l)) {
              (console.error(
                "THREE.KeyframeTrack: Value is not a valid number.",
                this,
                o,
                l,
              ),
                (t = !1));
              break;
            }
          }
        return t;
      }
      optimize() {
        let t = this.times.slice(),
          e = this.values.slice(),
          n = this.getValueSize(),
          s = this.getInterpolation() === ga,
          r = t.length - 1,
          a = 1;
        for (let o = 1; o < r; ++o) {
          let c = !1,
            l = t[o],
            h = t[o + 1];
          if (l !== h && (o !== 1 || l !== t[0]))
            if (s) c = !0;
            else {
              let d = o * n,
                u = d - n,
                f = d + n;
              for (let g = 0; g !== n; ++g) {
                let _ = e[d + g];
                if (_ !== e[u + g] || _ !== e[f + g]) {
                  c = !0;
                  break;
                }
              }
            }
          if (c) {
            if (o !== a) {
              t[a] = t[o];
              let d = o * n,
                u = a * n;
              for (let f = 0; f !== n; ++f) e[u + f] = e[d + f];
            }
            ++a;
          }
        }
        if (r > 0) {
          t[a] = t[r];
          for (let o = r * n, c = a * n, l = 0; l !== n; ++l)
            e[c + l] = e[o + l];
          ++a;
        }
        return (
          a !== t.length
            ? ((this.times = t.slice(0, a)), (this.values = e.slice(0, a * n)))
            : ((this.times = t), (this.values = e)),
          this
        );
      }
      clone() {
        let t = this.times.slice(),
          e = this.values.slice(),
          n = this.constructor,
          s = new n(this.name, t, e);
        return ((s.createInterpolant = this.createInterpolant), s);
      }
    };
  cn.prototype.TimeBufferType = Float32Array;
  cn.prototype.ValueBufferType = Float32Array;
  cn.prototype.DefaultInterpolation = Uo;
  var mi = class extends cn {
    constructor(t, e, n) {
      super(t, e, n);
    }
  };
  mi.prototype.ValueTypeName = "bool";
  mi.prototype.ValueBufferType = Array;
  mi.prototype.DefaultInterpolation = Ar;
  mi.prototype.InterpolantFactoryMethodLinear = void 0;
  mi.prototype.InterpolantFactoryMethodSmooth = void 0;
  var hc = class extends cn {};
  hc.prototype.ValueTypeName = "color";
  var uc = class extends cn {};
  uc.prototype.ValueTypeName = "number";
  var dc = class extends ji {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          c = (n - e) / (s - e),
          l = t * o;
        for (let h = l + o; l !== h; l += 4)
          $n.slerpFlat(r, 0, a, l - o, a, l, c);
        return r;
      }
    },
    Yr = class extends cn {
      InterpolantFactoryMethodLinear(t) {
        return new dc(this.times, this.values, this.getValueSize(), t);
      }
    };
  Yr.prototype.ValueTypeName = "quaternion";
  Yr.prototype.InterpolantFactoryMethodSmooth = void 0;
  var gi = class extends cn {
    constructor(t, e, n) {
      super(t, e, n);
    }
  };
  gi.prototype.ValueTypeName = "string";
  gi.prototype.ValueBufferType = Array;
  gi.prototype.DefaultInterpolation = Ar;
  gi.prototype.InterpolantFactoryMethodLinear = void 0;
  gi.prototype.InterpolantFactoryMethodSmooth = void 0;
  var fc = class extends cn {};
  fc.prototype.ValueTypeName = "vector";
  var pc = class {
      constructor(t, e, n) {
        let s = this,
          r = !1,
          a = 0,
          o = 0,
          c,
          l = [];
        ((this.onStart = void 0),
          (this.onLoad = t),
          (this.onProgress = e),
          (this.onError = n),
          (this.itemStart = function (h) {
            (o++,
              r === !1 && s.onStart !== void 0 && s.onStart(h, a, o),
              (r = !0));
          }),
          (this.itemEnd = function (h) {
            (a++,
              s.onProgress !== void 0 && s.onProgress(h, a, o),
              a === o && ((r = !1), s.onLoad !== void 0 && s.onLoad()));
          }),
          (this.itemError = function (h) {
            s.onError !== void 0 && s.onError(h);
          }),
          (this.resolveURL = function (h) {
            return c ? c(h) : h;
          }),
          (this.setURLModifier = function (h) {
            return ((c = h), this);
          }),
          (this.addHandler = function (h, d) {
            return (l.push(h, d), this);
          }),
          (this.removeHandler = function (h) {
            let d = l.indexOf(h);
            return (d !== -1 && l.splice(d, 2), this);
          }),
          (this.getHandler = function (h) {
            for (let d = 0, u = l.length; d < u; d += 2) {
              let f = l[d],
                g = l[d + 1];
              if ((f.global && (f.lastIndex = 0), f.test(h))) return g;
            }
            return null;
          }));
      }
    },
    Pg = new pc(),
    mc = class {
      constructor(t) {
        ((this.manager = t !== void 0 ? t : Pg),
          (this.crossOrigin = "anonymous"),
          (this.withCredentials = !1),
          (this.path = ""),
          (this.resourcePath = ""),
          (this.requestHeader = {}));
      }
      load() {}
      loadAsync(t, e) {
        let n = this;
        return new Promise(function (s, r) {
          n.load(t, s, e, r);
        });
      }
      parse() {}
      setCrossOrigin(t) {
        return ((this.crossOrigin = t), this);
      }
      setWithCredentials(t) {
        return ((this.withCredentials = t), this);
      }
      setPath(t) {
        return ((this.path = t), this);
      }
      setResourcePath(t) {
        return ((this.resourcePath = t), this);
      }
      setRequestHeader(t) {
        return ((this.requestHeader = t), this);
      }
    };
  mc.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var Zr = class extends de {
      constructor(t, e = 1) {
        (super(),
          (this.isLight = !0),
          (this.type = "Light"),
          (this.color = new Tt(t)),
          (this.intensity = e));
      }
      dispose() {}
      copy(t, e) {
        return (
          super.copy(t, e),
          this.color.copy(t.color),
          (this.intensity = t.intensity),
          this
        );
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          (e.object.color = this.color.getHex()),
          (e.object.intensity = this.intensity),
          this.groundColor !== void 0 &&
            (e.object.groundColor = this.groundColor.getHex()),
          this.distance !== void 0 && (e.object.distance = this.distance),
          this.angle !== void 0 && (e.object.angle = this.angle),
          this.decay !== void 0 && (e.object.decay = this.decay),
          this.penumbra !== void 0 && (e.object.penumbra = this.penumbra),
          this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()),
          this.target !== void 0 && (e.object.target = this.target.uuid),
          e
        );
      }
    },
    Jr = class extends Zr {
      constructor(t, e, n) {
        (super(t, n),
          (this.isHemisphereLight = !0),
          (this.type = "HemisphereLight"),
          this.position.copy(de.DEFAULT_UP),
          this.updateMatrix(),
          (this.groundColor = new Tt(e)));
      }
      copy(t, e) {
        return (super.copy(t, e), this.groundColor.copy(t.groundColor), this);
      }
    },
    $a = new Yt(),
    vh = new I(),
    yh = new I(),
    gc = class {
      constructor(t) {
        ((this.camera = t),
          (this.intensity = 1),
          (this.bias = 0),
          (this.normalBias = 0),
          (this.radius = 1),
          (this.blurSamples = 8),
          (this.mapSize = new pt(512, 512)),
          (this.map = null),
          (this.mapPass = null),
          (this.matrix = new Yt()),
          (this.autoUpdate = !0),
          (this.needsUpdate = !1),
          (this._frustum = new ws()),
          (this._frameExtents = new pt(1, 1)),
          (this._viewportCount = 1),
          (this._viewports = [new qt(0, 0, 1, 1)]));
      }
      getViewportCount() {
        return this._viewportCount;
      }
      getFrustum() {
        return this._frustum;
      }
      updateMatrices(t) {
        let e = this.camera,
          n = this.matrix;
        (vh.setFromMatrixPosition(t.matrixWorld),
          e.position.copy(vh),
          yh.setFromMatrixPosition(t.target.matrixWorld),
          e.lookAt(yh),
          e.updateMatrixWorld(),
          $a.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
          this._frustum.setFromProjectionMatrix($a),
          n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
          n.multiply($a));
      }
      getViewport(t) {
        return this._viewports[t];
      }
      getFrameExtents() {
        return this._frameExtents;
      }
      dispose() {
        (this.map && this.map.dispose(),
          this.mapPass && this.mapPass.dispose());
      }
      copy(t) {
        return (
          (this.camera = t.camera.clone()),
          (this.intensity = t.intensity),
          (this.bias = t.bias),
          (this.radius = t.radius),
          this.mapSize.copy(t.mapSize),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        let t = {};
        return (
          this.intensity !== 1 && (t.intensity = this.intensity),
          this.bias !== 0 && (t.bias = this.bias),
          this.normalBias !== 0 && (t.normalBias = this.normalBias),
          this.radius !== 1 && (t.radius = this.radius),
          (this.mapSize.x !== 512 || this.mapSize.y !== 512) &&
            (t.mapSize = this.mapSize.toArray()),
          (t.camera = this.camera.toJSON(!1).object),
          delete t.camera.matrix,
          t
        );
      }
    };
  var Mh = new Yt(),
    fs = new I(),
    qa = new I(),
    _c = class extends gc {
      constructor() {
        (super(new Ee(90, 1, 0.5, 500)),
          (this.isPointLightShadow = !0),
          (this._frameExtents = new pt(4, 2)),
          (this._viewportCount = 6),
          (this._viewports = [
            new qt(2, 1, 1, 1),
            new qt(0, 1, 1, 1),
            new qt(3, 1, 1, 1),
            new qt(1, 1, 1, 1),
            new qt(3, 0, 1, 1),
            new qt(1, 0, 1, 1),
          ]),
          (this._cubeDirections = [
            new I(1, 0, 0),
            new I(-1, 0, 0),
            new I(0, 0, 1),
            new I(0, 0, -1),
            new I(0, 1, 0),
            new I(0, -1, 0),
          ]),
          (this._cubeUps = [
            new I(0, 1, 0),
            new I(0, 1, 0),
            new I(0, 1, 0),
            new I(0, 1, 0),
            new I(0, 0, 1),
            new I(0, 0, -1),
          ]));
      }
      updateMatrices(t, e = 0) {
        let n = this.camera,
          s = this.matrix,
          r = t.distance || n.far;
        (r !== n.far && ((n.far = r), n.updateProjectionMatrix()),
          fs.setFromMatrixPosition(t.matrixWorld),
          n.position.copy(fs),
          qa.copy(n.position),
          qa.add(this._cubeDirections[e]),
          n.up.copy(this._cubeUps[e]),
          n.lookAt(qa),
          n.updateMatrixWorld(),
          s.makeTranslation(-fs.x, -fs.y, -fs.z),
          Mh.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse),
          this._frustum.setFromProjectionMatrix(Mh));
      }
    },
    Ps = class extends Zr {
      constructor(t, e, n = 0, s = 2) {
        (super(t, e),
          (this.isPointLight = !0),
          (this.type = "PointLight"),
          (this.distance = n),
          (this.decay = s),
          (this.shadow = new _c()));
      }
      get power() {
        return this.intensity * 4 * Math.PI;
      }
      set power(t) {
        this.intensity = t / (4 * Math.PI);
      }
      dispose() {
        this.shadow.dispose();
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.distance = t.distance),
          (this.decay = t.decay),
          (this.shadow = t.shadow.clone()),
          this
        );
      }
    };
  var Dc = "\\[\\]\\.:\\/",
    Lg = new RegExp("[" + Dc + "]", "g"),
    Uc = "[^" + Dc + "]",
    Dg = "[^" + Dc.replace("\\.", "") + "]",
    Ug = /((?:WC+[\/:])*)/.source.replace("WC", Uc),
    Ng = /(WCOD+)?/.source.replace("WCOD", Dg),
    Fg = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Uc),
    Og = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Uc),
    Bg = new RegExp("^" + Ug + Ng + Fg + Og + "$"),
    zg = ["material", "materials", "bones", "map"],
    xc = class {
      constructor(t, e, n) {
        let s = n || re.parseTrackName(e);
        ((this._targetGroup = t), (this._bindings = t.subscribe_(e, s)));
      }
      getValue(t, e) {
        this.bind();
        let n = this._targetGroup.nCachedObjects_,
          s = this._bindings[n];
        s !== void 0 && s.getValue(t, e);
      }
      setValue(t, e) {
        let n = this._bindings;
        for (
          let s = this._targetGroup.nCachedObjects_, r = n.length;
          s !== r;
          ++s
        )
          n[s].setValue(t, e);
      }
      bind() {
        let t = this._bindings;
        for (
          let e = this._targetGroup.nCachedObjects_, n = t.length;
          e !== n;
          ++e
        )
          t[e].bind();
      }
      unbind() {
        let t = this._bindings;
        for (
          let e = this._targetGroup.nCachedObjects_, n = t.length;
          e !== n;
          ++e
        )
          t[e].unbind();
      }
    },
    re = class i {
      constructor(t, e, n) {
        ((this.path = e),
          (this.parsedPath = n || i.parseTrackName(e)),
          (this.node = i.findNode(t, this.parsedPath.nodeName)),
          (this.rootNode = t),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound));
      }
      static create(t, e, n) {
        return t && t.isAnimationObjectGroup
          ? new i.Composite(t, e, n)
          : new i(t, e, n);
      }
      static sanitizeNodeName(t) {
        return t.replace(/\s/g, "_").replace(Lg, "");
      }
      static parseTrackName(t) {
        let e = Bg.exec(t);
        if (e === null)
          throw new Error("PropertyBinding: Cannot parse trackName: " + t);
        let n = {
            nodeName: e[2],
            objectName: e[3],
            objectIndex: e[4],
            propertyName: e[5],
            propertyIndex: e[6],
          },
          s = n.nodeName && n.nodeName.lastIndexOf(".");
        if (s !== void 0 && s !== -1) {
          let r = n.nodeName.substring(s + 1);
          zg.indexOf(r) !== -1 &&
            ((n.nodeName = n.nodeName.substring(0, s)), (n.objectName = r));
        }
        if (n.propertyName === null || n.propertyName.length === 0)
          throw new Error(
            "PropertyBinding: can not parse propertyName from trackName: " + t,
          );
        return n;
      }
      static findNode(t, e) {
        if (
          e === void 0 ||
          e === "" ||
          e === "." ||
          e === -1 ||
          e === t.name ||
          e === t.uuid
        )
          return t;
        if (t.skeleton) {
          let n = t.skeleton.getBoneByName(e);
          if (n !== void 0) return n;
        }
        if (t.children) {
          let n = function (r) {
              for (let a = 0; a < r.length; a++) {
                let o = r[a];
                if (o.name === e || o.uuid === e) return o;
                let c = n(o.children);
                if (c) return c;
              }
              return null;
            },
            s = n(t.children);
          if (s) return s;
        }
        return null;
      }
      _getValue_unavailable() {}
      _setValue_unavailable() {}
      _getValue_direct(t, e) {
        t[e] = this.targetObject[this.propertyName];
      }
      _getValue_array(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) t[e++] = n[s];
      }
      _getValue_arrayElement(t, e) {
        t[e] = this.resolvedProperty[this.propertyIndex];
      }
      _getValue_toArray(t, e) {
        this.resolvedProperty.toArray(t, e);
      }
      _setValue_direct(t, e) {
        this.targetObject[this.propertyName] = t[e];
      }
      _setValue_direct_setNeedsUpdate(t, e) {
        ((this.targetObject[this.propertyName] = t[e]),
          (this.targetObject.needsUpdate = !0));
      }
      _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
        ((this.targetObject[this.propertyName] = t[e]),
          (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_array(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
      }
      _setValue_array_setNeedsUpdate(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
        this.targetObject.needsUpdate = !0;
      }
      _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
        this.targetObject.matrixWorldNeedsUpdate = !0;
      }
      _setValue_arrayElement(t, e) {
        this.resolvedProperty[this.propertyIndex] = t[e];
      }
      _setValue_arrayElement_setNeedsUpdate(t, e) {
        ((this.resolvedProperty[this.propertyIndex] = t[e]),
          (this.targetObject.needsUpdate = !0));
      }
      _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
        ((this.resolvedProperty[this.propertyIndex] = t[e]),
          (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_fromArray(t, e) {
        this.resolvedProperty.fromArray(t, e);
      }
      _setValue_fromArray_setNeedsUpdate(t, e) {
        (this.resolvedProperty.fromArray(t, e),
          (this.targetObject.needsUpdate = !0));
      }
      _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
        (this.resolvedProperty.fromArray(t, e),
          (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _getValue_unbound(t, e) {
        (this.bind(), this.getValue(t, e));
      }
      _setValue_unbound(t, e) {
        (this.bind(), this.setValue(t, e));
      }
      bind() {
        let t = this.node,
          e = this.parsedPath,
          n = e.objectName,
          s = e.propertyName,
          r = e.propertyIndex;
        if (
          (t || ((t = i.findNode(this.rootNode, e.nodeName)), (this.node = t)),
          (this.getValue = this._getValue_unavailable),
          (this.setValue = this._setValue_unavailable),
          !t)
        ) {
          console.warn(
            "THREE.PropertyBinding: No target node found for track: " +
              this.path +
              ".",
          );
          return;
        }
        if (n) {
          let l = e.objectIndex;
          switch (n) {
            case "materials":
              if (!t.material) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                  this,
                );
                return;
              }
              if (!t.material.materials) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
                  this,
                );
                return;
              }
              t = t.material.materials;
              break;
            case "bones":
              if (!t.skeleton) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",
                  this,
                );
                return;
              }
              t = t.skeleton.bones;
              for (let h = 0; h < t.length; h++)
                if (t[h].name === l) {
                  l = h;
                  break;
                }
              break;
            case "map":
              if ("map" in t) {
                t = t.map;
                break;
              }
              if (!t.material) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                  this,
                );
                return;
              }
              if (!t.material.map) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",
                  this,
                );
                return;
              }
              t = t.material.map;
              break;
            default:
              if (t[n] === void 0) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to objectName of node undefined.",
                  this,
                );
                return;
              }
              t = t[n];
          }
          if (l !== void 0) {
            if (t[l] === void 0) {
              console.error(
                "THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
                this,
                t,
              );
              return;
            }
            t = t[l];
          }
        }
        let a = t[s];
        if (a === void 0) {
          let l = e.nodeName;
          console.error(
            "THREE.PropertyBinding: Trying to update property for track: " +
              l +
              "." +
              s +
              " but it wasn't found.",
            t,
          );
          return;
        }
        let o = this.Versioning.None;
        ((this.targetObject = t),
          t.needsUpdate !== void 0
            ? (o = this.Versioning.NeedsUpdate)
            : t.matrixWorldNeedsUpdate !== void 0 &&
              (o = this.Versioning.MatrixWorldNeedsUpdate));
        let c = this.BindingType.Direct;
        if (r !== void 0) {
          if (s === "morphTargetInfluences") {
            if (!t.geometry) {
              console.error(
                "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
                this,
              );
              return;
            }
            if (!t.geometry.morphAttributes) {
              console.error(
                "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
                this,
              );
              return;
            }
            t.morphTargetDictionary[r] !== void 0 &&
              (r = t.morphTargetDictionary[r]);
          }
          ((c = this.BindingType.ArrayElement),
            (this.resolvedProperty = a),
            (this.propertyIndex = r));
        } else
          a.fromArray !== void 0 && a.toArray !== void 0
            ? ((c = this.BindingType.HasFromToArray),
              (this.resolvedProperty = a))
            : Array.isArray(a)
              ? ((c = this.BindingType.EntireArray),
                (this.resolvedProperty = a))
              : (this.propertyName = s);
        ((this.getValue = this.GetterByBindingType[c]),
          (this.setValue = this.SetterByBindingTypeAndVersioning[c][o]));
      }
      unbind() {
        ((this.node = null),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound));
      }
    };
  re.Composite = xc;
  re.prototype.BindingType = {
    Direct: 0,
    EntireArray: 1,
    ArrayElement: 2,
    HasFromToArray: 3,
  };
  re.prototype.Versioning = {
    None: 0,
    NeedsUpdate: 1,
    MatrixWorldNeedsUpdate: 2,
  };
  re.prototype.GetterByBindingType = [
    re.prototype._getValue_direct,
    re.prototype._getValue_array,
    re.prototype._getValue_arrayElement,
    re.prototype._getValue_toArray,
  ];
  re.prototype.SetterByBindingTypeAndVersioning = [
    [
      re.prototype._setValue_direct,
      re.prototype._setValue_direct_setNeedsUpdate,
      re.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
    ],
    [
      re.prototype._setValue_array,
      re.prototype._setValue_array_setNeedsUpdate,
      re.prototype._setValue_array_setMatrixWorldNeedsUpdate,
    ],
    [
      re.prototype._setValue_arrayElement,
      re.prototype._setValue_arrayElement_setNeedsUpdate,
      re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
    ],
    [
      re.prototype._setValue_fromArray,
      re.prototype._setValue_fromArray_setNeedsUpdate,
      re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
    ],
  ];
  var i_ = new Float32Array(1);
  var bh = new Yt(),
    Kr = class {
      constructor(t, e, n = 0, s = 1 / 0) {
        ((this.ray = new Ss(t, e)),
          (this.near = n),
          (this.far = s),
          (this.camera = null),
          (this.layers = new Es()),
          (this.params = {
            Mesh: {},
            Line: { threshold: 1 },
            LOD: {},
            Points: { threshold: 1 },
            Sprite: {},
          }));
      }
      set(t, e) {
        this.ray.set(t, e);
      }
      setFromCamera(t, e) {
        e.isPerspectiveCamera
          ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld),
            this.ray.direction
              .set(t.x, t.y, 0.5)
              .unproject(e)
              .sub(this.ray.origin)
              .normalize(),
            (this.camera = e))
          : e.isOrthographicCamera
            ? (this.ray.origin
                .set(t.x, t.y, (e.near + e.far) / (e.near - e.far))
                .unproject(e),
              this.ray.direction
                .set(0, 0, -1)
                .transformDirection(e.matrixWorld),
              (this.camera = e))
            : console.error(
                "THREE.Raycaster: Unsupported camera type: " + e.type,
              );
      }
      setFromXRController(t) {
        return (
          bh.identity().extractRotation(t.matrixWorld),
          this.ray.origin.setFromMatrixPosition(t.matrixWorld),
          this.ray.direction.set(0, 0, -1).applyMatrix4(bh),
          this
        );
      }
      intersectObject(t, e = !0, n = []) {
        return (vc(t, this, n, e), n.sort(Sh), n);
      }
      intersectObjects(t, e = !0, n = []) {
        for (let s = 0, r = t.length; s < r; s++) vc(t[s], this, n, e);
        return (n.sort(Sh), n);
      }
    };
  function Sh(i, t) {
    return i.distance - t.distance;
  }
  function vc(i, t, e, n) {
    let s = !0;
    if (
      (i.layers.test(t.layers) && i.raycast(t, e) === !1 && (s = !1),
      s === !0 && n === !0)
    ) {
      let r = i.children;
      for (let a = 0, o = r.length; a < o; a++) vc(r[a], t, e, !0);
    }
  }
  typeof __THREE_DEVTOOLS__ < "u" &&
    __THREE_DEVTOOLS__.dispatchEvent(
      new CustomEvent("register", { detail: { revision: "170" } }),
    );
  typeof window < "u" &&
    (window.__THREE__
      ? console.warn("WARNING: Multiple instances of Three.js being imported.")
      : (window.__THREE__ = "170"));
  var Us = new I();
  function je(i, t, e, n, s, r) {
    let a = (2 * Math.PI * s) / 4,
      o = Math.max(r - 2 * s, 0),
      c = Math.PI / 4;
    (Us.copy(t), (Us[n] = 0), Us.normalize());
    let l = (0.5 * a) / (a + o),
      h = 1 - Us.angleTo(i) / c;
    return Math.sign(Us[e]) === 1 ? h * l : o / (a + o) + l + l * (1 - h);
  }
  var _i = class extends pe {
    constructor(t = 1, e = 1, n = 1, s = 2, r = 0.1) {
      if (
        ((s = s * 2 + 1),
        (r = Math.min(t / 2, e / 2, n / 2, r)),
        super(1, 1, 1, s, s, s),
        s === 1)
      )
        return;
      let a = this.toNonIndexed();
      ((this.index = null),
        (this.attributes.position = a.attributes.position),
        (this.attributes.normal = a.attributes.normal),
        (this.attributes.uv = a.attributes.uv));
      let o = new I(),
        c = new I(),
        l = new I(t, e, n).divideScalar(2).subScalar(r),
        h = this.attributes.position.array,
        d = this.attributes.normal.array,
        u = this.attributes.uv.array,
        f = h.length / 6,
        g = new I(),
        _ = 0.5 / s;
      for (let m = 0, p = 0; m < h.length; m += 3, p += 2)
        switch (
          (o.fromArray(h, m),
          c.copy(o),
          (c.x -= Math.sign(c.x) * _),
          (c.y -= Math.sign(c.y) * _),
          (c.z -= Math.sign(c.z) * _),
          c.normalize(),
          (h[m + 0] = l.x * Math.sign(o.x) + c.x * r),
          (h[m + 1] = l.y * Math.sign(o.y) + c.y * r),
          (h[m + 2] = l.z * Math.sign(o.z) + c.z * r),
          (d[m + 0] = c.x),
          (d[m + 1] = c.y),
          (d[m + 2] = c.z),
          Math.floor(m / f))
        ) {
          case 0:
            (g.set(1, 0, 0),
              (u[p + 0] = je(g, c, "z", "y", r, n)),
              (u[p + 1] = 1 - je(g, c, "y", "z", r, e)));
            break;
          case 1:
            (g.set(-1, 0, 0),
              (u[p + 0] = 1 - je(g, c, "z", "y", r, n)),
              (u[p + 1] = 1 - je(g, c, "y", "z", r, e)));
            break;
          case 2:
            (g.set(0, 1, 0),
              (u[p + 0] = 1 - je(g, c, "x", "z", r, t)),
              (u[p + 1] = je(g, c, "z", "x", r, n)));
            break;
          case 3:
            (g.set(0, -1, 0),
              (u[p + 0] = 1 - je(g, c, "x", "z", r, t)),
              (u[p + 1] = 1 - je(g, c, "z", "x", r, n)));
            break;
          case 4:
            (g.set(0, 0, 1),
              (u[p + 0] = 1 - je(g, c, "x", "y", r, t)),
              (u[p + 1] = 1 - je(g, c, "y", "x", r, e)));
            break;
          case 5:
            (g.set(0, 0, -1),
              (u[p + 0] = je(g, c, "x", "y", r, t)),
              (u[p + 1] = 1 - je(g, c, "y", "x", r, e)));
            break;
        }
    }
  };
  function ea(i, t = !1) {
    let e = i[0].index !== null,
      n = new Set(Object.keys(i[0].attributes)),
      s = new Set(Object.keys(i[0].morphAttributes)),
      r = {},
      a = {},
      o = i[0].morphTargetsRelative,
      c = new we(),
      l = 0;
    for (let h = 0; h < i.length; ++h) {
      let d = i[h],
        u = 0;
      if (e !== (d.index !== null))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
          ),
          null
        );
      for (let f in d.attributes) {
        if (!n.has(f))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                h +
                '. All geometries must have compatible attributes; make sure "' +
                f +
                '" attribute exists among all geometries, or in none of them.',
            ),
            null
          );
        (r[f] === void 0 && (r[f] = []), r[f].push(d.attributes[f]), u++);
      }
      if (u !== n.size)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ". Make sure all geometries have the same number of attributes.",
          ),
          null
        );
      if (o !== d.morphTargetsRelative)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ". .morphTargetsRelative must be consistent throughout all geometries.",
          ),
          null
        );
      for (let f in d.morphAttributes) {
        if (!s.has(f))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                h +
                ".  .morphAttributes must be consistent throughout all geometries.",
            ),
            null
          );
        (a[f] === void 0 && (a[f] = []), a[f].push(d.morphAttributes[f]));
      }
      if (t) {
        let f;
        if (e) f = d.index.count;
        else if (d.attributes.position !== void 0)
          f = d.attributes.position.count;
        else
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                h +
                ". The geometry must have either an index or a position attribute",
            ),
            null
          );
        (c.addGroup(l, f, h), (l += f));
      }
    }
    if (e) {
      let h = 0,
        d = [];
      for (let u = 0; u < i.length; ++u) {
        let f = i[u].index;
        for (let g = 0; g < f.count; ++g) d.push(f.getX(g) + h);
        h += i[u].attributes.position.count;
      }
      c.setIndex(d);
    }
    for (let h in r) {
      let d = Xh(r[h]);
      if (!d)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
              h +
              " attribute.",
          ),
          null
        );
      c.setAttribute(h, d);
    }
    for (let h in a) {
      let d = a[h][0].length;
      if (d === 0) break;
      ((c.morphAttributes = c.morphAttributes || {}),
        (c.morphAttributes[h] = []));
      for (let u = 0; u < d; ++u) {
        let f = [];
        for (let _ = 0; _ < a[h].length; ++_) f.push(a[h][_][u]);
        let g = Xh(f);
        if (!g)
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
                h +
                " morphAttribute.",
            ),
            null
          );
        c.morphAttributes[h].push(g);
      }
    }
    return c;
  }
  function Xh(i) {
    let t,
      e,
      n,
      s = -1,
      r = 0;
    for (let l = 0; l < i.length; ++l) {
      let h = i[l];
      if (
        (t === void 0 && (t = h.array.constructor), t !== h.array.constructor)
      )
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
          ),
          null
        );
      if ((e === void 0 && (e = h.itemSize), e !== h.itemSize))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
          ),
          null
        );
      if ((n === void 0 && (n = h.normalized), n !== h.normalized))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
          ),
          null
        );
      if ((s === -1 && (s = h.gpuType), s !== h.gpuType))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
          ),
          null
        );
      r += h.count * e;
    }
    let a = new t(r),
      o = new ve(a, e, n),
      c = 0;
    for (let l = 0; l < i.length; ++l) {
      let h = i[l];
      if (h.isInterleavedBufferAttribute) {
        let d = c / e;
        for (let u = 0, f = h.count; u < f; u++)
          for (let g = 0; g < e; g++) {
            let _ = h.getComponent(u, g);
            o.setComponent(u + d, g, _);
          }
      } else a.set(h.array, c);
      c += h.count * e;
    }
    return (s !== void 0 && (o.gpuType = s), o);
  }
  var Fc = 1.9,
    Jn = "ABCDEFGHIJKLMNOPQRST",
    $h = 1.16;
  function He(i) {
    let t = i.bloques.reduce((r, a) => r + a, 0),
      e = t * i.ancho + (i.bloques.length - 1) * i.pasillo,
      n = [];
    for (let r = 0; r < i.filas; r++) {
      let a = -e / 2,
        o = 0;
      i.bloques.forEach((c, l) => {
        for (let h = 0; h < c; h++) {
          o++;
          let d = a + i.ancho / 2;
          a += i.ancho;
          let u = i.primera + r * i.paso - d * d * (i.curva ?? 0.011),
            f =
              r >= i.centro[0] &&
              r <= i.centro[1] &&
              (i.bloques.length === 3 ? l === 1 : l === 1 || l === 2);
          n.push({
            id: Jn[r] + o,
            fila: r,
            num: o,
            bloque: l,
            x: d,
            y: r * i.sube,
            z: u,
            centro: f,
          });
        }
        a += i.pasillo;
      });
    }
    let s = i.pantalla / Fc;
    return { butacas: n, porFila: t, anchoFila: e, altoP: s, yP: s / 2 + 1.08 };
  }
  function Ns(i, t) {
    let e = He(i),
      n = i.pantalla / 2,
      s = t.z,
      r =
        (Math.abs(Math.atan2(n - t.x, s) + Math.atan2(n + t.x, s)) * 180) /
        Math.PI,
      a = Math.hypot(t.x, s, t.y + $h - e.yP),
      o =
        Math.abs(t.x) < 0.4
          ? "del centro"
          : t.x < 0
            ? "a la izquierda"
            : "a la derecha",
      c = (Math.atan2(Math.abs(t.x), s) * 180) / Math.PI,
      l =
        r > 72
          ? "Muy cerca: el escenario te envuelve"
          : c > 24
            ? "De lado: ver\xE1s el escenario en \xE1ngulo"
            : r >= 42
              ? "Vista ideal: todo el escenario de frente"
              : "Vista amplia: el escenario completo y la sala";
    return { dist: a, ang: r, desvio: Math.abs(t.x), lado: o, juicio: l };
  }
  var Nc = (i, t, e) => {
      let n = document.createElement("canvas");
      ((n.width = i), (n.height = t), e(n.getContext("2d"), i, t));
      let s = new Cs(n);
      return ((s.colorSpace = fe), (s.anisotropy = 8), s);
    },
    kg = [
      "F",
      "esc",
      "s",
      "p",
      "dim",
      "emisivos",
      "puntos",
      "hemi",
      "luzP",
      "matP",
      "halo",
      "matHaz",
      "tela",
      "gente",
      "idx",
      "publico",
      "gentePos",
    ],
    ns = class {
      constructor(t, e = !1) {
        ((this.dirigida = e),
          (this.r = new Br({
            canvas: t,
            antialias: !0,
            powerPreference: "high-performance",
          })),
          (this.movil = matchMedia("(pointer: coarse)").matches),
          this.r.setPixelRatio(Math.min(devicePixelRatio, 1.5)),
          (this.r.toneMapping = Mc),
          (this.r.toneMappingExposure = 1.15),
          (this.cam = new Ee(62, 1, 0.05, 80)),
          (this.canvas = t),
          (this.quieto = matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches),
          (this.luces = 0.4),
          (this.lucesMeta = 0.4),
          (this.yaw = this.pitch = this.yawM = this.pitchM = 0),
          (this.color = new Tt(0.5, 0.5, 0.55)),
          (this.colorMeta = this.color.clone()),
          e || this.mirar(t),
          new ResizeObserver(() => this.medir()).observe(t));
      }
      medir() {
        let t = this.canvas.clientWidth,
          e = this.canvas.clientHeight;
        if (!(!t || !e) && (this.r.setSize(t, e, !1), !this.dirigida)) {
          if (
            ((this.cam.aspect = t / e),
            (this.cam.fov = t / e < 0.8 ? 88 : t / e < 1.3 ? 74 : 60),
            this.trailer && t <= 820 && this.butaca)
          ) {
            let n = this.butaca,
              s = ((this.s.pantalla / 2) * 1.05 + Math.abs(n.x) * 0.9) / n.z;
            this.cam.fov = Math.min(
              112,
              Math.max(
                this.cam.fov,
                (2 * Math.atan(s / (t / e)) * 180) / Math.PI,
              ),
            );
          }
          (t > 820
            ? this.cam.setViewOffset(
                t,
                e,
                this.trailer ? 0 : -Math.min(110, t * 0.07),
                this.trailer ? e * 0.04 : 0,
                t,
                e,
              )
            : this.cam.setViewOffset(t, e, 0, e * 0.15, t, e),
            this.cam.updateProjectionMatrix(),
            this.esc && !this.corre && this.r.render(this.esc, this.cam));
        }
      }
      mirar(t) {
        let e = 0,
          n = 0,
          s = !1;
        (t.addEventListener("pointerdown", (a) => {
          this.vuelo ||
            ((s = !0),
            (e = a.clientX),
            (n = a.clientY),
            t.setPointerCapture(a.pointerId),
            t.classList.add("agarra"),
            this.alMirar?.());
        }),
          t.addEventListener("pointermove", (a) => {
            if (!s) return;
            let o = (((this.cam.fov / t.clientHeight) * Math.PI) / 180) * 1.15;
            (this.girar((a.clientX - e) * o, (a.clientY - n) * o),
              (e = a.clientX),
              (n = a.clientY));
          }));
        let r = () => {
          ((s = !1), t.classList.remove("agarra"));
        };
        (t.addEventListener("pointerup", r),
          t.addEventListener("pointercancel", r),
          t.addEventListener("keydown", (a) => {
            let o = {
              ArrowLeft: [0.14, 0],
              ArrowRight: [-0.14, 0],
              ArrowUp: [0, 0.1],
              ArrowDown: [0, -0.1],
            }[a.key];
            (o &&
              !this.vuelo &&
              (a.preventDefault(), this.girar(...o), this.alMirar?.()),
              a.key === "Home" && (this.yawM = this.pitchM = 0));
          }),
          t.addEventListener("dblclick", () => {
            this.yawM = this.pitchM = 0;
          }));
      }
      girar(t, e) {
        let n = this.trailer ? 0.7 : 2.9;
        ((this.yawM = Math.max(-n, Math.min(n, this.yawM + t))),
          (this.pitchM = Math.max(-0.75, Math.min(0.85, this.pitchM + e))),
          this.trailer &&
            (this.pitchM = Math.max(-0.35, Math.min(0.35, this.pitchM))));
      }
      guarda() {
        return Object.fromEntries(kg.map((t) => [t, this[t]]));
      }
      prepara(t, e, n) {
        this.listas || (this.listas = new Map());
        let s = t.id + !!e;
        if (this.listas.has(s)) return Promise.resolve();
        let r = this.esc ? this.guarda() : null;
        ((this.esc = null),
          this.arma(t, new Set(), e),
          (this.matP.map = n),
          this.matP.color.set(16777215),
          this.listas.set(s, this.guarda()));
        let a = this.esc;
        return (
          r ? Object.assign(this, r) : (this.esc = null),
          this.r.compileAsync(a, this.cam).catch(() => {})
        );
      }
      montar(t, e, n) {
        if (!this.dirigida) return this.arma(t, e, n);
        this.listas || (this.listas = new Map());
        let s = t.id + !!n;
        ((this.trailer = !1),
          (this.tono = null),
          (this.n = 0),
          (this.lento = 0.016),
          this.listas.has(s) ||
            ((this.esc = null),
            this.arma(t, e, n),
            this.listas.set(s, this.guarda())),
          Object.assign(this, this.listas.get(s)));
      }
      arma(t, e, n) {
        (this.dirigida || this.desmontar(), (this.s = t));
        let s = (this.p = He(t)),
          r = (this.esc = new zr());
        r.background = new Tt(263173);
        let a = t.primera + (t.filas - 1) * t.paso + 2.6,
          o = Math.max(s.anchoFila + 3.4, t.pantalla + 7.2),
          c = o / 2,
          l = Math.max(s.yP + s.altoP / 2 + 2.9, (t.filas - 1) * t.sube + 4.4),
          F = (this.F = t.hondo ?? 4);
        ((this.dim = { fondoZ: a, mx: c, techo: l }),
          (this.emisivos = []),
          (this.puntos = []));
        let h = (C, w = 0.9, A = 0) =>
            w > 0.7
              ? new pi({ color: C })
              : new Is({ color: C, roughness: w, metalness: A }),
          d = (C, w, A, R, S) => {
            let y = new ye(C, w);
            return (y.position.set(A, R, S), r.add(y), y);
          };
        ((this.hemi = new Jr(16769736, 1707276, 0.3)),
          r.add(this.hemi),
          (this.luzP = [
            [-t.pantalla * 0.27, 1],
            [t.pantalla * 0.27, 1],
          ].map(([C]) => {
            let w = new Ps(16777215, 60, 0, 1.55);
            return (w.position.set(C * 0.9, s.yP + s.altoP * 0.45, -F * 0.4), r.add(w), w);
          })));
        let u = h(
          { palcos: 0x2a1d17, piramides: 0x3d2a1c, telon: 0x4a2119 }[t.estilo],
          1,
        );
        d(
          new pe(o, 0.2, t.primera),
          u,
          0,
          -0.1,
          t.primera / 2 - t.paso / 2 - 0.1,
        );
        let f = new Ye({
          color: { palcos: 0xffc58a, piramides: 0xffd8a0, telon: 0xffe3ad }[
            t.estilo
          ],
        });
        this.emisivos.push([f, f.color.clone(), 0.28, 0.75]);
        for (let C = 0; C < t.filas; C++) {
          let w = C === t.filas - 1 ? 3.4 : t.paso,
            A = t.primera + C * t.paso - t.paso * 0.55,
            R = C * t.sube + 0.6;
          if ((d(new pe(o, R, w), u, 0, C * t.sube - R / 2, A + w / 2), C)) {
            let S = -s.anchoFila / 2,
              y = [[-c + 0.1, S - 0.12]];
            (t.bloques.forEach((P, k) => {
              ((S += P * t.ancho),
                k < t.bloques.length - 1 &&
                  (y.push([S + 0.08, S + t.pasillo - 0.08]), (S += t.pasillo)));
            }),
              y.push([S + 0.12, c - 0.1]),
              y.forEach(([P, k]) =>
                d(
                  new pe(k - P, 0.022, 0.03),
                  f,
                  (P + k) / 2,
                  C * t.sube + 0.004,
                  A + 0.01,
                ),
              ));
          }
        }
        let g = h(394759, 1);
        d(new Je(o, l + 1), g, 0, l / 2, -F - 0.8);
        let _ = new Je(t.pantalla, s.altoP, 40, 1),
          m = _.attributes.position;
        for (let C = 0; C < m.count; C++) {
          let w = m.getX(C);
          m.setZ(C, 0);
        }
        ((this.matP = new Ye({ color: 1118481, toneMapped: !1 })),
          d(_, this.matP, 0, s.yP, -F));
        let p = new ye(
          new Je(t.pantalla * 1.5, s.altoP * 1.75),
          new Ye({
            map: Nc(256, 160, (C, w, A) => {
              let R = C.createImageData(w, A);
              for (let S = 0; S < A; S++)
                for (let y = 0; y < w; y++) {
                  let P = Math.max(0, Math.abs(y / w - 0.5) - 0.31) / 0.19,
                    k = Math.max(0, Math.abs(S / A - 0.5) - 0.26) / 0.24,
                    O = Math.pow(Math.max(0, 1 - Math.hypot(P, k)), 2.4) * 255,
                    H = (S * w + y) * 4;
                  ((R.data[H] = R.data[H + 1] = R.data[H + 2] = O),
                    (R.data[H + 3] = 255));
                }
              C.putImageData(R, 0, 0);
            }),
            blending: Wi,
            transparent: !0,
            depthWrite: !1,
            opacity: 0.22,
          }),
        );
        (p.position.set(0, s.yP, -F - 0.1),
          r.add(p),
          (this.halo = p),
          this.escenario(r, t, s, o, l, h, d));
        let E = d(
          new Je(o, a + 1),
          h({ palcos: 0x0c0a09, piramides: 0x15100c, telon: 0x110a08 }[t.estilo], 1),
          0,
          l,
          a / 2,
        );
        E.rotation.x = Math.PI / 2;
        let b = d(
          new Je(o, l + 1),
          h({ palcos: 0x17110e, piramides: 0x2a1c12, telon: 0x2a0f0d }[t.estilo], 1),
          0,
          l / 2,
          a,
        );
        b.rotation.y = Math.PI;
        let x = d(
          new pe(0.9, 0.42, 0.06),
          new Ye({ color: 14674175 }),
          0,
          l - 0.62,
          a - 0.04,
        );
        ((x.name = "cabina"),
          this[`pared_${t.estilo}`](r, {
            mx: c,
            techo: l,
            fondoZ: a,
            ancho: o,
            std: h,
            pon: d,
          }),
          this.haz(r),
          this.sillas(r, t, s, e),
          this.medir());
      }
      escenario(r, t, s, o, l, h, d) {
        let F = this.F,
          W = t.pantalla / 2,
          piso = 1.0,
          Wo = W + 1.7,
          Ho = s.altoP + 2.3,
          top = piso + Ho,
          ancho = o / 2,
          madera = new Is({ color: 0x5a3720, roughness: 0.42, metalness: 0.05 }),
          negro = h(0x070606, 1),
          muro = h(0x1b1310, 0.9);
        // piso del escenario (proscenio + escena profunda) y su frente
        d(new pe(Wo * 2 + 2.4, piso, F + 2.9), madera, 0, piso / 2, (2.1 - F - 0.8) / 2);
        d(new pe(Wo * 2 + 2.4, piso - 0.02, 0.04), negro, 0, piso / 2, 2.12);
        let foso = new Ye({ color: 0xffb46a });
        (this.emisivos.push([foso, foso.color.clone(), 0.3, 0.85]),
          d(new pe(Wo * 2 + 2.2, 0.025, 0.025), foso, 0, piso + 0.012, 2.1));
        // muro de la boca de escena
        d(new pe(ancho - Wo, l + 1, 0.7), muro, -(ancho + Wo) / 2, (l + 1) / 2, 0);
        d(new pe(ancho - Wo, l + 1, 0.7), muro, (ancho + Wo) / 2, (l + 1) / 2, 0);
        d(new pe(Wo * 2, l + 1 - top, 0.7), muro, 0, (l + 1 + top) / 2, 0);
        let oro = new Is({ color: 0xb8893f, roughness: 0.35, metalness: 0.75 });
        ((oro.emissive = new Tt(0x2a1a06)), this.emisivos.push([oro, "e", 0.4, 1.1]));
        for (let k of [-1, 1]) d(new pe(0.22, Ho + 0.11, 0.12), oro, k * (Wo + 0.11), piso + Ho / 2, 0.36);
        d(new pe(Wo * 2 + 0.44, 0.22, 0.12), oro, 0, top + 0.11, 0.36);
        // patas y bambalinas negras
        for (let k = 1; k <= 3; k++) {
          let z = -(F * k) / 3.4,
            x0 = W + 0.25 + k * 0.12;
          for (let sg of [-1, 1]) d(new pe(Wo + 1.2 - x0, Ho, 0.05), negro, sg * (x0 + (Wo + 1.2 - x0) / 2), piso + Ho / 2, z);
          d(new pe(Wo * 2 + 2.4, 0.75, 0.05), negro, 0, top - 0.3 - k * 0.12, z + 0.03);
        }
        for (let sg of [-1, 1]) d(new pe(0.05, Ho + 1, F + 1), negro, sg * (Wo + 1.2), piso + Ho / 2, -F / 2);
        d(new pe(Wo * 2 + 2.4, 0.05, F + 1), negro, 0, top + 0.2, -F / 2);
        // telon de boca rojo, recogido a los lados
        let tela = new Is({ color: 0x8a0f1e, roughness: 0.72 });
        ((tela.emissive = new Tt(0x3a0408)), this.emisivos.push([tela, "e", 0.3, 1]));
        let cortina = (sg) => {
          let ondas = 9,
            g = new Je(1, Ho, ondas * 8, 40),
            q = g.attributes.position;
          for (let i = 0; i < q.count; i++) {
            let u = q.getX(i) + 0.5,
              v = q.getY(i) / Ho + 0.5,
              nudo = 0.34,
              ab =
                v > nudo
                  ? 0.5 + 0.9 * Math.pow((v - nudo) / (1 - nudo), 0.8)
                  : 0.5 + 0.55 * Math.pow((nudo - v) / nudo, 1.3),
              x = sg * (Wo - u * ab * 1.35),
              pl = Math.sin(u * ondas * Math.PI * 2) * (0.06 + 0.07 * (1 - Math.abs(v - nudo)));
            (q.setX(i, x), q.setY(i, piso + v * Ho), q.setZ(i, -0.45 + pl - u * 0.05));
          }
          return (g.computeVertexNormals(), d(g, tela, 0, 0, 0));
        };
        (cortina(-1), cortina(1));
        for (let sg of [-1, 1]) {
          let lazo = d(new pe(0.5, 0.07, 0.3), oro, sg * (Wo - 0.75), piso + Ho * 0.34, -0.38);
          lazo.rotation.z = sg * 0.25;
        }
        // bambalinon con caidas
        let n2 = 5,
          g2 = new Je(Wo * 2, 1.0, n2 * 24, 8),
          q2 = g2.attributes.position;
        for (let i = 0; i < q2.count; i++) {
          let u = q2.getX(i) / (Wo * 2) + 0.5,
            v = q2.getY(i) / 1.0 + 0.5,
            caida = Math.abs(Math.sin(u * n2 * Math.PI)) * 0.34 * (1 - v);
          (q2.setY(i, top - 1.0 + v * 1.0 - caida + 0.05),
            q2.setZ(i, -0.36 + Math.sin(u * n2 * 8 * Math.PI) * 0.05 + Math.sin(u * n2 * Math.PI) * 0.12 * (1 - v)));
        }
        (g2.computeVertexNormals(), d(g2, tela, 0, 0, 0));
        // haces de luz de escena
        let haz = new Ye({ color: 0xffd49a, transparent: !0, opacity: 0.055, blending: Wi, depthWrite: !1, side: an });
        for (let [x, z, ang] of [
          [-W * 0.55, -F * 0.35, 0.18],
          [W * 0.55, -F * 0.35, -0.18],
          [0, -F * 0.6, 0],
        ]) {
          let alto = top - piso - 0.2,
            cono = d(new $r(0.08, 1.15, alto, 28, 1, !0), haz, x, piso + alto / 2, z);
          cono.rotation.z = ang;
        }
        this.punto(r, 0xffcf9a, 0, top - 0.5, -F * 0.3, 9);
      }
      pared_telon(t, { mx: e, techo: n, fondoZ: s, std: r, pon: a }) {
        let o = s + 0.4,
          c = Math.round(o * 3.1),
          l = this.movil ? 5 : 9,
          h = Array.from({ length: 5 }, (u, f) => (f + 0.75) / 5.3),
          d = Nc(2048, 256, (u, f, g) => {
            ((u.fillStyle = "#000"),
              u.fillRect(0, 0, f, g),
              (u.globalCompositeOperation = "lighter"),
              h.forEach((_, m) => {
                let p = _ * f,
                  E =
                    g * (1 - (2.2 + _ * this.s.filas * this.s.sube * 0.95) / n),
                  b = g * 0.62,
                  x = u.createRadialGradient(p, E, 2, p, E, b);
                (x.addColorStop(0, "#ffb98a"),
                  x.addColorStop(0.16, "#b8502f"),
                  x.addColorStop(0.5, "#4a130f"),
                  x.addColorStop(1, "#000"),
                  u.save(),
                  u.translate(p, E),
                  u.scale((f / g) * (n / o), 1.25),
                  u.translate(-p, -E),
                  (u.fillStyle = x),
                  u.fillRect(p - b, E - b, b * 2, b * 2),
                  u.restore());
              }),
              (u.globalCompositeOperation = "multiply"));
            for (let _ = 0; _ < f; _++) {
              let m =
                0.22 +
                0.78 *
                  Math.pow(
                    0.5 + 0.5 * Math.sin((_ / f) * c * Math.PI * 2),
                    1.3,
                  );
              ((u.fillStyle = `rgb(${m * 255},${m * 225},${m * 215})`),
                u.fillRect(_, 0, 1, g));
            }
          });
        for (let u of [-1, 1]) {
          let f = new Je(o, n, c * l, 1),
            g = f.attributes.position,
            _ = f.attributes.uv;
          for (let b = 0; b < g.count; b++) {
            let x = _.getX(b);
            g.setZ(b, Math.sin(x * c * Math.PI * 2) * 0.075);
          }
          f.computeVertexNormals();
          let m = r(9375776, 0.82);
          ((m.emissive = new Tt(16777215)),
            (m.emissiveMap = d),
            this.emisivos.push([m, "e", 0.14, 1]));
          let p = a(f, m, u * e, n / 2, s / 2 - 0.2);
          if (((p.rotation.y = u < 0 ? Math.PI / 2 : -Math.PI / 2), u < 0))
            for (let b = 0; b < _.count; b++) _.setX(b, 1 - _.getX(b));
          let E = new Ye({ color: 16769981 });
          (this.emisivos.push([E, E.color.clone(), 0.5, 1.15]),
            h.forEach((b) => {
              let x = -0.2 + b * o,
                C = 2.2 + b * this.s.filas * this.s.sube * 0.95;
              a(new _i(0.09, 0.42, 0.2, 2, 0.03), E, u * (e - 0.15), C, x);
            }),
            [0.3, 0.72].forEach((b) =>
              this.punto(
                t,
                16747098,
                u * (e - 1),
                2.6 + b * this.s.filas * this.s.sube,
                b * o,
                5,
              ),
            ));
        }
      }
      pared_palcos(t, { mx: e, techo: n, fondoZ: s, std: r, pon: a }) {
        let o = (() => {
            let b = 11;
            return () => (b = (b * 16807) % 2147483647) / 2147483647;
          })(),
          sl = this.s.sube / this.s.paso,
          madera = r(0x5a3a26, 0.8),
          frente = r(0x3d2b21, 0.75),
          luz = new Ye({ color: 0xffbf7a });
        this.emisivos.push([luz, luz.color.clone(), 0.42, 1.25]);
        for (let b of [-1, 1]) {
          let w = a(new Je(s + 0.6, n), r(0x4a3427, 0.95), b * e, n / 2, s / 2);
          w.rotation.y = (-b * Math.PI) / 2;
          for (let k = 0; k < 2; k++) {
            let y0 = 3.3 + k * 2.15,
              z0 = this.s.primera - 0.6,
              largo = s - z0 - 1.4,
              cajas = Math.max(3, Math.round(largo / 2.3)),
              paso = largo / cajas;
            for (let c = 0; c < cajas; c++) {
              let z = z0 + (c + 0.5) * paso,
                y = y0 + (z - this.s.primera) * sl * 0.9;
              if (y > n - 1) continue;
              (a(new pe(1.3, 0.14, paso - 0.12), madera, b * (e - 0.65), y, z),
                a(new pe(0.1, 0.78, paso - 0.12), frente, b * (e - 1.3), y + 0.4, z),
                a(new pe(0.03, 0.03, paso - 0.2), luz, b * (e - 1.36), y - 0.05, z));
            }
            (this.punto(t, 0xffa060, b * (e - 1.6), y0 + 0.3 + s * 0.2 * sl, s * 0.35, 13), this.punto(t, 0xffa060, b * (e - 1.6), y0 + 0.3 + s * 0.45 * sl, s * 0.72, 13));
          }
        }
        let bz = s - 3.6,
          by = n - 2.3;
        (a(new pe(e * 2, 0.22, 3.6), madera, 0, by, s - 1.8),
          a(new pe(e * 2, 0.8, 0.12), frente, 0, by + 0.45, bz),
          a(new pe(e * 2 - 0.4, 0.03, 0.03), luz, 0, by - 0.08, bz - 0.07));
        let nubes = 70,
          u = new Yn(new pe(1.05, 0.05, 0.8), r(0xd8cdbf, 0.6), nubes),
          f = new de(),
          g = new Tt(),
          _ = 0;
        for (let x = 0; x < nubes; x++) {
          let fx = (o() - 0.5) * e * 1.7,
            fz = 1.2 + o() * (s - 4.5);
          (f.position.set(fx, n - 0.25 - o() * 0.9, fz),
            f.rotation.set((o() - 0.5) * 0.5, o() * 3, (o() - 0.5) * 0.5),
            f.updateMatrix(),
            u.setMatrixAt(_, f.matrix));
          let w = 0.55 + o() * 0.4;
          u.setColorAt(_++, g.setRGB(w, w * 0.92, w * 0.82));
        }
        t.add(u);
      }
      pared_piramides(t, { mx: e, techo: n, fondoZ: s, std: r, pon: a }) {
        let c = Math.ceil((s + 0.3) / 0.15),
          l = new Yn(new pe(0.09, n, 0.085), r(16777215, 0.55), c * 2),
          h = new de(),
          d = new Tt(),
          u = 0,
          f = 5,
          g = () => (f = (f * 16807) % 2147483647) / 2147483647;
        for (let b of [-1, 1]) {
          let x = a(new Je(s + 0.6, n), r(1182472, 1), b * e, n / 2, s / 2);
          x.rotation.y = (-b * Math.PI) / 2;
          for (let w = 0; w < c; w++) {
            (h.position.set(b * (e - 0.06), n / 2, w * 0.15 - 0.2),
              h.updateMatrix(),
              l.setMatrixAt(u, h.matrix));
            let A = 0.82 + g() * 0.36;
            l.setColorAt(u++, d.setRGB(0.34 * A, 0.17 * A, 0.092 * A));
          }
          let C = new Ye({ color: 16761469 });
          this.emisivos.push([C, C.color.clone(), 0.42, 1.2]);
          for (let w = 0; w < 5; w++) {
            let A = 2.2 + (w * (s - 3.4)) / 4;
            (a(new pe(0.05, n * 0.62, 0.05), C, b * (e - 0.14), n * 0.5, A),
              (w % 2 === 0 || !this.movil) &&
                this.punto(t, 16753756, b * (e - 0.75), n * 0.5, A, 4.2));
          }
        }
        t.add(l);
        let cols = Math.floor((e * 2 - 0.6) / 0.95),
          filas2 = Math.floor((s - 1) / 0.95),
          piras = new Yn(new $r(0, 0.4, 0.5, 4), r(0xf2ece0, 0.55), cols * filas2),
          q = new de(),
          cc = new Tt(),
          k2 = 0;
        for (let x = 0; x < cols; x++)
          for (let z = 0; z < filas2; z++) {
            (q.position.set(-e + 0.75 + x * 0.95, n - 0.3, 0.8 + z * 0.95),
              q.rotation.set(Math.PI, Math.PI / 4 + (g() - 0.5) * 0.3, (g() - 0.5) * 0.25),
              q.updateMatrix(),
              piras.setMatrixAt(k2, q.matrix));
            let w = 0.8 + g() * 0.3;
            piras.setColorAt(k2++, cc.setRGB(w, w * 0.97, w * 0.9));
          }
        t.add(piras);
        a(new Je(e * 2, s + 0.6), r(0x0e0b09, 1), 0, n - 0.02, s / 2).rotation.x = Math.PI / 2;
      }
      punto(t, e, n, s, r, a) {
        let o = new Ps(e, a, 9, 1.8);
        (o.position.set(n, s, r), t.add(o), this.puntos.push([o, a]));
      }
      haz(t) {
        let { fondoZ: e, techo: n } = this.dim,
          s = this.s,
          r = s.pantalla / 2,
          a = this.p.altoP / 2,
          o = [0, n - 0.62, e - 0.2],
          c = 1.9,
          l = [
            [-0.95, c - 0.9, 0.5],
            [0.95, c - 0.9, 0.5],
            [0.95, c + 0.9, 0.5],
            [-0.95, c + 0.9, 0.5],
          ],
          h = [],
          d = [];
        for (let f = 0; f < 4; f++) {
          let g = l[f],
            _ = l[(f + 1) % 4];
          (h.push(...o, ...g, ..._), d.push(1, 0, 0));
        }
        let u = new we();
        (u.setAttribute("position", new ce(h, 3)),
          u.setAttribute("al", new ce(d, 1)),
          (this.matHaz = new Ze({
            uniforms: { c: { value: new Tt() } },
            transparent: !0,
            depthWrite: !1,
            side: an,
            blending: Wi,
            vertexShader:
              "attribute float al; varying float v; void main(){ v=al; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
            fragmentShader:
              "uniform vec3 c; varying float v; void main(){ gl_FragColor=vec4((c*.5+vec3(.5,.45,.38))*(.01+.12*pow(v,3.)),1.); }",
          })),
          t.add(new ye(u, this.matHaz)));
      }
      sillas(t, e, n, s) {
        let r = e.ancho > 0.8,
          a = e.ancho * (r ? 0.8 : 0.84),
          o = (C, w, A, R, S, y, P, k = 0) => {
            let O = new _i(C, w, A, R > 0.03 && !this.movil ? 2 : 1, R);
            return (O.rotateX(k), O.translate(S, y, P), O);
          },
          c = ea(
            r
              ? [
                  o(a, 0.2, 0.62, 0.07, 0, 0.42, -0.04),
                  o(a, 0.5, 0.18, 0.07, 0, 0.72, 0.33, 0.26),
                  o(a * 0.94, 0.26, 0.17, 0.07, 0, 1.06, 0.42, 0.2),
                  o(a * 0.94, 0.1, 0.46, 0.045, 0, 0.36, -0.56, 0.22),
                ]
              : [
                  o(a, 0.15, 0.5, 0.055, 0, 0.45, -0.02),
                  o(a, 0.66, 0.13, 0.055, 0, 0.8, 0.27, 0.19),
                  o(a * 0.8, 0.17, 0.11, 0.045, 0, 1.02, 0.275, 0.19),
                ],
          ),
          l = (C, w, A, R, S, y, P) => {
            let k = new pe(C, w, A).toNonIndexed();
            return (k.translate(S, y, P), k);
          },
          h = ea([
            o(
              0.07 + (r ? 0.07 : 0),
              0.07,
              0.46,
              0.025,
              -e.ancho / 2,
              0.64,
              0.02,
            ),
            o(
              0.07 + (r ? 0.07 : 0),
              0.07,
              0.46,
              0.025,
              e.ancho / 2,
              0.64,
              0.02,
            ),
            l(0.05, 0.6, 0.3, 0.02, -e.ancho / 2, 0.32, 0.06),
            l(0.05, 0.6, 0.3, 0.02, e.ancho / 2, 0.32, 0.06),
            l(a * 0.7, 0.34, 0.3, 0.02, 0, 0.18, 0.05),
          ]),
          d = n.butacas.length,
          u = (this.tela = new Yn(
            c,
            r
              ? new Is({ color: 16777215, roughness: 0.5 })
              : new pi({ color: 16777215 }),
            d,
          )),
          f = new Yn(h, new pi({ color: r ? 1774096 : 1381399 }), d),
          g = n.butacas.filter((C) => s.has(C.id)),
          _ = ea([
            new qr(0.105, 14, 12).scale(0.92, 1.16, 1).translate(0, 1.23, 0.1),
            new Xr(0.15, 0.2, 4, 12)
              .rotateZ(Math.PI / 2)
              .translate(0, 0.96, 0.12),
            new $r(0.05, 0.06, 0.12, 8).translate(0, 1.08, 0.11),
          ]),
          m = (this.gente = new Yn(
            _,
            new pi({ color: 16777215, transparent: !0, opacity: 0 }),
            Math.max(1, g.length),
          ));
        m.count = g.length;
        let p = new de(),
          E = new Tt();
        this.idx = {};
        let b = (C) => {
          (p.position.set(C.x, C.y, C.z),
            p.rotation.set(0, C.x * 2 * (e.curva ?? 0.011), 0),
            p.scale.setScalar(1),
            p.updateMatrix());
        };
        n.butacas.forEach((C, w) => {
          (b(C),
            u.setMatrixAt(w, p.matrix),
            f.setMatrixAt(w, p.matrix),
            (this.idx[C.id] = w),
            u.setColorAt(w, E.setHex(e.tela)));
        });
        let x = [2830138, 3811878, 2502956, 4208698, 2040880, 4866104];
        ((this.publico = g),
          (this.gentePos = []),
          g.forEach((C, w) => {
            b(C);
            let A = ((w * 7919) % 13) / 13;
            (p.scale.set(1, 0.95 + A * 0.08, 1),
              (p.rotation.y += (A - 0.5) * 0.3),
              p.updateMatrix(),
              this.gentePos.push(p.matrix.clone()),
              m.setMatrixAt(w, p.matrix),
              m.setColorAt(w, E.setHex(x[w % x.length])));
          }),
          [u, f, m].forEach((C) => {
            ((C.frustumCulled = !1), t.add(C));
          }));
      }
      toca(t, e) {
        let n = this.canvas.getBoundingClientRect(),
          s = new pt(
            ((t - n.left) / n.width) * 2 - 1,
            1 - ((e - n.top) / n.height) * 2,
          );
        (this.rayo || (this.rayo = new Kr()),
          this.rayo.setFromCamera(s, this.cam));
        let r = this.rayo.intersectObject(this.tela, !1)[0];
        if (r) return this.p.butacas[r.instanceId];
        let a = null,
          o = 38,
          c = new I();
        for (let l of this.p.butacas) {
          if ((c.set(l.x, l.y + 0.7, l.z + 0.1).project(this.cam), c.z > 1))
            continue;
          let h = Math.hypot(
            ((c.x - s.x) * n.width) / 2,
            ((c.y - s.y) * n.height) / 2,
          );
          h < o && ((o = h), (a = l));
        }
        return a;
      }
      pintar(t, e) {
        if (!this.tela) return;
        let n = new Tt();
        (this.p.butacas.forEach((s, r) =>
          this.tela.setColorAt(
            r,
            n.setHex(
              t.has(s.id) ? 16773596 : s.id === e ? 16751242 : this.s.tela,
            ),
          ),
        ),
          (this.tela.instanceColor.needsUpdate = !0));
      }
      proyectar(t, e, n) {
        ((this.video = t), (this.luz = n), this.tex?.dispose());
        let s = (this.tex = new Ki(t));
        s.colorSpace = fe;
        let [r, a, o] = e || [0, (1 - 16 / 9 / Fc) / 2, 1],
          c = (o * (16 / 9)) / Fc;
        (s.repeat.set(o, c),
          s.offset.set(r, Math.max(0, 1 - a - c)),
          (this.matP.map = s),
          this.matP.color.set(16777215),
          (this.matP.needsUpdate = !0));
      }
      cartel(t, e) {
        ((this.video = this.luz = null), this.tex?.dispose());
        let n = (this.tex = new Cs(t));
        ((n.colorSpace = fe),
          (n.anisotropy = 8),
          (this.matP.map = n),
          this.matP.color.set(16777215),
          (this.matP.needsUpdate = !0),
          (this.tono = new Tt(e)),
          this.colorMeta.copy(this.tono).multiplyScalar(1.6));
      }
      conTrailer(t) {
        ((this.trailer = t),
          (this.yawM = this.pitchM = 0),
          this.matP.color.set(t ? 0 : 16777215),
          !t && this.tono && this.colorMeta.copy(this.tono).multiplyScalar(1.6),
          this.medir());
      }
      esquinas() {
        let t = this.s.pantalla / 2,
          e = this.p.altoP / 2,
          n = this.canvas.clientWidth,
          s = this.canvas.clientHeight,
          r = new qt(),
          a = [];
        for (let [o, c] of [
          [-t, e],
          [t, e],
          [t, -e],
          [-t, -e],
        ]) {
          if (
            (r
              .set(o, this.p.yP + c, -this.F, 1)
              .applyMatrix4(this.cam.matrixWorldInverse)
              .applyMatrix4(this.cam.projectionMatrix),
            r.w <= 0.1)
          )
            return null;
          a.push([
            ((r.x / r.w) * 0.5 + 0.5) * n,
            (0.5 - (r.y / r.w) * 0.5) * s,
          ]);
        }
        return a;
      }
      muestrear() {
        if (this.trailer) {
          let s = performance.now() / 1e3,
            r =
              0.16 +
              0.1 * Math.sin(s * 1.7) * Math.sin(s * 0.63) +
              0.07 * Math.sin(s * 4.1);
          this.colorMeta.setRGB(r * 1.02, r, r * 1.08);
          return;
        }
        let t = this.luz;
        if (!t || !this.video) return;
        let e = (Math.floor(this.video.currentTime * 8) % (t.length / 6)) * 6,
          n = (s) => parseInt(t.substr(e + s, 2), 16) / 255;
        this.colorMeta.setRGB(n(0), n(2), n(4), fe);
      }
      ojo(t) {
        return new I(
          t.x,
          t.y + $h + 0.04,
          t.z + 0.02,
        );
      }
      sentar(t, e = !0) {
        this.butaca = t;
        let n = this.ojo(t),
          s = new I(t.x * 0.12, this.p.yP - 0.35, 0);
        this.yaw = this.pitch = this.yawM = this.pitchM = 0;
        let r = new Yt().makeScale(0, 0, 0);
        (this.publico.forEach((h, d) =>
          this.gente.setMatrixAt(
            d,
            Math.hypot(h.x - t.x, (h.z - t.z) * 0.8) < 1.5
              ? r
              : this.gentePos[d],
          ),
        ),
          (this.gente.instanceMatrix.needsUpdate = !0));
        let a = () => {
          ((this.vuelo = null),
            (this.pos = n),
            (this.meta = s),
            this.alSentar?.(t));
        };
        if (!e || this.quieto) {
          ((this.pos = n), (this.meta = s), a(), this.arrancar());
          return;
        }
        let { techo: o } = this.dim,
          c = this.pos && this.corre,
          l = c
            ? new Zn([
                this.pos.clone(),
                this.pos
                  .clone()
                  .lerp(n, 0.5)
                  .add(new I(0, 0.7, 0.1)),
                n,
              ])
            : new Zn([
                new I(t.x * 0.2, o - 0.7, 1.6),
                new I(t.x * 0.5 + 0.8, o - 1, t.z * 0.42),
                new I(
                  t.x * 0.9 + (t.x > 0 ? -0.9 : 0.9),
                  Math.min(o - 0.6, t.y + 3.1),
                  t.z - 0.9,
                ),
                new I(t.x, Math.min(o - 0.5, t.y + 2.1), t.z + 0.35),
                n,
              ]);
        ((this.vuelo = {
          t: 0,
          dur: c ? 1.1 : 3.6,
          curva: l,
          deLook: c ? this.meta.clone() : new I(t.x, t.y + 0.7, t.z),
          meta: s,
          cerca: c,
          listo: a,
        }),
          this.arrancar());
      }
      arrancar() {
        this.corre ||
          ((this.corre = !0),
          (this.ult = performance.now()),
          (this.n = 0),
          this.r.setAnimationLoop((t) => this.cuadro(t)));
      }
      parar() {
        ((this.corre = !1), this.r.setAnimationLoop(null));
      }
      cuadro(t) {
        if (this.salta && (this.turno = ((this.turno || 0) + 1) % 3)) return;
        let e = Math.min(0.05, Math.max(0, (t - this.ult) / 1e3));
        if (
          ((this.ult = t),
          document.hidden ||
            (this.director && this.director(e, t), !this.esc || this.tapada))
        )
          return;
        ((this.lento = (this.lento || 0.016) * 0.96 + e * 0.04),
          this.salta && (this.lento = 0.016),
          this.n > 50 &&
            this.n % 45 === 0 &&
            this.lento > 0.026 &&
            this.r.getPixelRatio() > 0.95 &&
            (this.r.setPixelRatio(Math.max(0.9, this.r.getPixelRatio() * 0.78)),
            this.medir(),
            (this.lento = 0.016)),
          this.n++ % 5 === 0 && this.muestrear(),
          this.color.lerp(this.colorMeta, 1 - Math.exp(-e * 9)),
          (this.luces +=
            (this.lucesMeta - this.luces) * (1 - Math.exp(-e * 2.6))));
        let n = this.luces,
          s = this.color;
        (this.luzP.forEach((a) => {
          (a.color.copy(s).addScalar(0.02),
            (a.intensity = 62 * (this.s.pantalla / 12)));
        }),
          this.halo.material.color.copy(s),
          this.matHaz.uniforms.c.value.copy(s).multiplyScalar(1 - n * 0.5),
          (this.hemi.intensity = 0.1 + n * 1.15));
        let r =
          this.vuelo && !this.vuelo.cerca ? 0 : 1 - Ds.smoothstep(n, 0.2, 0.6);
        if (
          ((this.gente.material.opacity = r),
          (this.gente.visible = r > 0.01),
          this.puntos.forEach(([a, o]) => {
            a.intensity = o * (0.12 + n * 1.3);
          }),
          this.emisivos.forEach(([a, o, c, l]) => {
            let h = c + (l - c) * n;
            o === "e"
              ? (a.emissiveIntensity = h)
              : a.color.copy(o).multiplyScalar(h);
          }),
          !this.director)
        ) {
          if (this.vuelo) {
            let a = this.vuelo;
            a.t = Math.min(1, a.t + e / a.dur);
            let o = a.t < 0.5 ? 4 * a.t ** 3 : 1 - (-2 * a.t + 2) ** 3 / 2;
            a.curva.getPoint(o, this.cam.position);
            let c = a.cerca ? o : Ds.smoothstep(o, 0.52, 0.97),
              l = a.deLook.clone().sub(this.cam.position).normalize(),
              h = a.meta.clone().sub(this.cam.position).normalize(),
              d = Math.atan2(l.x, l.z),
              f = Math.atan2(h.x, h.z) - d;
            (f > Math.PI && (f -= 2 * Math.PI),
              f < -Math.PI && (f += 2 * Math.PI));
            let g = d + f * c,
              _ = Math.asin(l.y) * (1 - c) + Math.asin(h.y) * c;
            (this.cam.lookAt(
              this.cam.position.x + Math.sin(g) * Math.cos(_),
              this.cam.position.y + Math.sin(_),
              this.cam.position.z + Math.cos(g) * Math.cos(_),
            ),
              (this.pos = this.cam.position.clone()),
              a.t >= 1 && ((this.meta = a.meta), a.listo()));
          } else if (this.pos) {
            let a = 1 - Math.exp(-e * 11);
            ((this.yaw += (this.yawM - this.yaw) * a),
              (this.pitch += (this.pitchM - this.pitch) * a),
              this.cam.position.copy(this.pos),
              this.quieto ||
                (this.cam.position.y += Math.sin(t / 1900) * 0.004),
              this.cam.lookAt(this.meta),
              this.cam.rotateY(0));
            let o = new ke().setFromQuaternion(this.cam.quaternion, "YXZ");
            ((o.y += this.yaw),
              (o.x += this.pitch),
              (o.z = 0),
              this.cam.quaternion.setFromEuler(o));
          }
        }
        (this.r.render(this.esc, this.cam), this.alCuadro?.(this.cam));
      }
      desmontar() {
        (this.dirigida || this.parar(),
          (this.trailer = !1),
          (this.tono = null),
          (this.pos = this.vuelo = null),
          this.esc &&
            (this.esc.traverse((t) => {
              t.geometry?.dispose();
              let e = t.material;
              (e &&
                (e.emissiveMap?.dispose(),
                e !== this.matP && e.map?.dispose(),
                e.dispose()),
                t.isInstancedMesh && t.dispose());
            }),
            this.tex?.dispose(),
            (this.tex = null),
            (this.esc = null)));
      }
    };
  var na = class {
    constructor(t) {
      ((this.ruta = t),
        (this.on = !1),
        (this.bufs = {}),
        (this.voz = null),
        (this.turno = 0));
    }
    async activar(t) {
      if (((this.on = t), t && !this.ctx)) {
        let e = window.AudioContext || window.webkitAudioContext;
        if (!e) {
          this.on = !1;
          return;
        }
        ((this.ctx = new e()), (this.salida = this.ctx.createGain()));
        let n = this.ctx.createDynamicsCompressor();
        (this.salida.connect(n).connect(this.ctx.destination),
          document.addEventListener("visibilitychange", () => {
            document.hidden ? this.ctx.suspend() : this.on && this.ctx.resume();
          }),
          setInterval(() => this.ajustar(), 2500));
      }
      this.ctx &&
        (t
          ? (this.ctx.resume(), this.pedido && this.poner(...this.pedido))
          : this.callar());
    }
    async cargar(t) {
      var e;
      return (
        (e = this.bufs)[t] ||
        (e[t] = fetch(this.ruta(t))
          .then((n) => n.arrayBuffer())
          .then((n) => this.ctx.decodeAudioData(n))
          .catch(() => (delete this.bufs[t], null)))
      );
    }
    callar() {
      let t = this.voz;
      if (!t) return;
      this.voz = null;
      let e = this.ctx.currentTime;
      (t.g.gain.cancelScheduledValues(e),
        t.g.gain.setTargetAtTime(0, e, 0.16),
        t.src.stop(e + 1));
    }
    nada() {
      ((this.pedido = null), this.turno++, this.ctx && this.callar());
    }
    async poner(t, e, n, s) {
      if (((this.pedido = [t, e, n]), !this.on || !this.ctx)) return;
      let r = this.voz;
      if (!s && r && r.id === t && r.modo === n && r.video === e) return;
      let a = ++this.turno,
        o = await this.cargar(t);
      if (!o || a !== this.turno || !this.on) return;
      let c = this.ctx,
        l = c.createGain(),
        h = c.createBufferSource(),
        d = e.duration || o.duration - 2;
      if (
        (this.callar(),
        (h.buffer = o),
        (h.loop = !0),
        (h.loopStart = 1),
        (h.loopEnd = 1 + d),
        l.connect(this.salida),
        typeof n == "object")
      )
        this.enSala(h, l, n);
      else {
        let _ = c.createBiquadFilter();
        ((_.type = "lowpass"),
          (_.frequency.value = n === "fuera" ? 420 : 2e4),
          h.connect(_).connect(l));
      }
      let u = n === "fuera" ? 0.4 : n === "pleno" ? 0.8 : 1.5,
        f = c.currentTime;
      (l.gain.setValueAtTime(0, f),
        l.gain.setTargetAtTime(u, f, s ? 0.06 : 0.3));
      let g = (e.currentTime || 0) % d;
      (h.start(f, 1 + g),
        (this.voz = {
          id: t,
          video: e,
          modo: n,
          src: h,
          g: l,
          dur: d,
          t0: f - g,
        }));
    }
    punto(t, e, n, s, r) {
      let a = this.ctx.createPanner(),
        o = this.ctx.createGain();
      return (
        (a.panningModel = "HRTF"),
        (a.refDistance = 7),
        (a.rolloffFactor = 0.7),
        (o.gain.value = r),
        a.positionX
          ? ((a.positionX.value = t),
            (a.positionY.value = e),
            (a.positionZ.value = n))
          : a.setPosition(t, e, n),
        a.connect(o).connect(s),
        a
      );
    }
    enSala(t, e, n) {
      let s = this.ctx,
        r = s.createChannelSplitter(2);
      if (
        (t.connect(r),
        r.connect(this.punto(-n.pantalla * 0.36, 3.6, 0, e, 0.8), 0),
        r.connect(this.punto(n.pantalla * 0.36, 3.6, 0, e, 0.8), 1),
        n.id !== "riosreyna")
      )
        return;
      let a = s.createBiquadFilter();
      ((a.type = "highpass"), (a.frequency.value = 900), t.connect(a));
      let o = n.primera + n.filas * n.paso;
      [
        [-9, 4, o * 0.5],
        [9, 4, o * 0.5],
        [-5, 6, o],
        [5, 6, o],
        [0, 9, o * 0.55],
      ].forEach((c, l) => {
        let h = s.createDelay(0.1);
        ((h.delayTime.value = 0.011 + l * 0.006),
          a.connect(h).connect(this.punto(...c, e, 0.42)));
      });
    }
    oir(t) {
      if (!this.on || !this.ctx) return;
      let e = this.ctx.listener,
        n = t.matrixWorld.elements,
        s = [n[12], n[13], n[14]],
        r = [-n[8], -n[9], -n[10]],
        a = [n[4], n[5], n[6]];
      e.positionX
        ? ["X", "Y", "Z"].forEach((o, c) => {
            ((e["position" + o].value = s[c]),
              (e["forward" + o].value = r[c]),
              (e["up" + o].value = a[c]));
          })
        : (e.setPosition(...s), e.setOrientation(...r, ...a));
    }
    ajustar() {
      let t = this.voz;
      if (!t || !this.on || document.hidden || t.video.paused) return;
      let e = ((this.ctx.currentTime - t.t0) % t.dur) - t.video.currentTime;
      ((e = Math.abs(e) > t.dur / 2 ? e - Math.sign(e) * t.dur : e),
        Math.abs(e) > 0.18 && this.poner(t.id, t.video, t.modo, !0));
    }
  };
  var Oc = {
    ballet: "26201a251f1928211b29221d29221d2b241e2b251f2b251f2b251f2b251f2b251f29221d29221d29221c261f19251f19231c17221b16201a141f19132019141c15101c15101c15101c15101c15101c15101f18131f19131f1914211a15221b16241e19251f1a28221d29221d29221e2b241f2b241f2b241f2b241f2b241f2b241f28221d29221d28221d251e1a251e1a211b16211b161f18141f19141f18141c15101c15101c15101c15101c15101c15101e17131f19141f1914211a16221b16251f1a261f1a28211c29221d29221e2a241f2c25202b24202b25202b25202b242029221d29221d29211d261f1a261f1a231c17221b16211a142019132019131c16101c15101c16101c16101c16101c15101f1812201913201914211b15221b16",
    orquesta: "66341b65331a67351c69361e69361e6b39206b39206c39216c39216c39206c39216b382069371e6a371f66331b66331b622f17632f18612e15612d15602d155d2a125d2a125d2a125c2a115d2a125d2a125f2b13602d15612e16612e16632f1865321966331b69361e6a361f6a371f6c39216b39206c39216c39216c39216c392169371e6a371f6a371f66331b66331b623017623017612f16602e15612e165d2a125d2a135d2a125d2a125d2a125d2a13602e15612e16612e1664301963301866331b67331c68351d6a371f6a371f6c38206d39226c39216d39226c39216c39216a371e6a371f69351e67331c66331b643019633018612e165f2d13602d145d2a115c2a105c2a115c2a115d2a125c2a11602d15602d15602d15612f16623017",
    escena: "503f32503f32524135534236534236554538564538564538564539564539564539534236544336534236503f33503f334d3c304d3c2f4b3a2e4a392d4a392d47362947362a47362947362a47362a47362949382c4a392d4a392d4c3b2f4d3b2f4f3e32503f33534135544236544236554438564539564539564539564539564539544236544336544236503f33503f334d3b2f4d3b2f4c3a2e4a392d4a392d47362a47362a47362947362a47362a4736294a382c4b392d4b392d4c3b2f4d3b2f503f33513f33534135544236544337554438574539564539574539564539564539544337544337534236513f33503f334e3c304d3c304b3a2e4a392d4a392d47362947362947362947362947362947362949382c4a392d4b392d4d3c2f4d3c2f",
    saludo: "6b482e6a472d6d4a306e4b316e4b31704d33714d33704d33714d33714e34714d346e4b316f4b326e4a316b482e6b482e68452b68442b67432a654228664229623f25633f25623f25633f25633f25633f2566422966422966432968442a69452b6b472e6c492f6f4c32704c33704c32714d34724e35724e35724e35724e35724e35704c32704c33704c326c492f6c492f69452b69452b664329674329674329633f25633f26633f26633f26633f26633f2665412866432967432968442b69452c6c482f6c482f6e4a316f4c32704c33714d34724e35724e34724e35724e35724e346f4c32704c326e4b316c482f6b482e68452b68452b664329654227654228623f25623e24613e24623e25613e24623e2564402765422865422867442a67442a",
  };
  var Hg = (i, t = 0, e = 1) => Math.max(t, Math.min(e, i)),
    Le = (i, t, e) => i + (t - i) * e,
    ia = (i) => i * i * (3 - 2 * i),
    he = (i, t, e) => Hg((i - t) / (e - t)),
    Fs = Math.PI,
    sa = class {
      constructor(t) {
        (Object.assign(this, t),
          (this.s3 = new ns(t.canvas, !0)),
          (this.movil = matchMedia("(pointer: coarse)").matches),
          (this.quieto = matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches),
          (this.s3.director = (e, n) => this.dirige(e, n)),
          (this.px = this.py = this.mx = this.my = 0),
          (this.butaca = null),
          (this.mostrada = ""),
          addEventListener(
            "pointermove",
            (e) => {
              e.pointerType === "mouse" &&
                ((this.mx = e.clientX / innerWidth - 0.5),
                (this.my = e.clientY / innerHeight - 0.5),
                (this.cx = e.clientX),
                (this.cy = e.clientY),
                (this.enUI = !!e.target.closest?.(
                  "a,button,select,label,iframe,header",
                )));
            },
            { passive: !0 },
          ),
          addEventListener("resize", () => this.mide()));
      }
      repinta() {
        this.puesta === "cine" &&
          this.mostrada !== "yt" &&
          (this.mostrada = "");
      }
      abrir(t) {
        ((this.raiz = t),
          document.fonts?.ready.then(() => this.mide()),
          this.puesta &&
            this.puesta !== "cine" &&
            this.video()
              .play()
              .catch(() => {}),
          (this.y = scrollY),
          this.mide(),
          (this.activa = !0),
          this.s3.medir(),
          (this.s3.luces = 0),
          this.s3.arrancar(),
          this.previsto ||
            ((this.previsto = !0), setTimeout(() => this.calienta(), 1200)));
      }
      async calienta() {
        for (let t of ["riosreyna", "ribas", "trasnocho"]) {
          let e = new Ki(this.video());
          ((e.colorSpace = fe),
            await this.s3.prepara(this.salas[t], !1, e),
            await new Promise((n) => setTimeout(n, 250)));
        }
      }
      seguir() {
        this.raiz &&
          this.activa &&
          (this.puesta !== "cine" &&
            this.video()
              .play()
              .catch(() => {}),
          this.s3.medir(),
          this.s3.arrancar());
      }
      pausar() {
        (this.s3.parar(),
          this.quitaYT(),
          this.puesta === "cine" && (this.mostrada = ""),
          this.video().pause());
      }
      cerrar() {
        ((this.activa = !1), this.pausar(), (this.raiz = null));
      }
      mide() {
        if (!this.raiz) return;
        let t = (s) => this.raiz.querySelector(s),
          e = (s) => ({
            e: s,
            dentro: s.firstElementChild,
            a: s.offsetTop,
            h: s.offsetHeight,
          });
        ((this.vh = innerHeight),
          (this.A = {
            cine: e(t(".a-cine")),
            butaca: e(t(".a-butaca")),
            salas: [...this.raiz.querySelectorAll(".a-sala")].map(e),
            fin: e(t(".a-promos")),
          }),
          (this.hueco = t(".pantalla")));
        let n = t(".hueco-e");
        this.hE = {
          x: n.offsetLeft,
          y: n.offsetTop,
          w: n.offsetWidth,
          h: n.offsetHeight,
        };
      }
      monta(t) {
        if (this.puesta === t) return;
        this.puesta = t;
        let e = t === "cine",
          n = this.salas[e ? "riosreyna" : t],
          s = this.video();
        if (
          (this.s3.montar(n, new Set(), e),
          (this.s = n),
          (this.p = He(n)),
          (this.mostrada = ""),
          e)
        ) {
          s.pause();
          let r = this.p.butacas;
          ((this.butaca =
            r.find((a) => a.id === (this.butaca?.id || n.mejor)) ||
            r.find((a) => a.id === n.mejor)),
            this.traza(),
            this.s3.pintar(new Set([this.butaca.id])));
        } else
          (this.quitaYT(),
            this.proyecta(this.s3, n.corto),
            s.play().catch(() => {}));
      }
      elige(t) {
        ((this.butaca = t),
          this.traza(),
          this.s3.pintar(new Set([t.id])),
          this.alCambiar({ butaca: t, medidas: Ns(this.s, t) }));
      }
      traza() {
        let t = this.butaca,
          e = this.s3.dim.techo,
          n = (s, r, a) => new I(s, r, a);
        ((this.ojo = this.s3.ojo(t)),
          (this.curva = new Zn([
            n(t.x * 0.2, e - 0.9, 1.5),
            n(t.x * 0.5 + 0.8, e - 1.2, t.z * 0.42),
            n(
              t.x * 0.9 + (t.x > 0 ? -0.9 : 0.9),
              Math.min(e - 0.6, t.y + 3.1),
              t.z - 0.9,
            ),
            n(t.x, Math.min(e - 0.5, t.y + 2.1), t.z + 0.35),
            this.ojo,
          ])));
      }
      get ancha() {
        return innerWidth > 820;
      }
      frente(t, e, n, s = 0) {
        let r = innerWidth,
          a = innerHeight,
          o = (this.s.pantalla * r) / t.w,
          c = r / o;
        return {
          x: s,
          y: n,
          z: e - this.s3.F,
          yaw: 0,
          pitch: 0,
          fov: (2 * Math.atan((o * a) / r / 2 / e) * 180) / Fs,
          ox: 0.5 - (s * c) / r - t.cx / r,
          oy: 0.5 - ((this.p.yP - n) * c) / a - t.cy / a,
        };
      }
      hacia(t, e, n, s = 0, r = 0) {
        let a = e.clone().sub(t).normalize();
        return {
          x: t.x,
          y: t.y,
          z: t.z,
          yaw: Math.atan2(-a.x, -a.z),
          pitch: Math.asin(a.y),
          fov: n,
          ox: s,
          oy: r,
        };
      }
      mezcla(t, e, n) {
        let s = {};
        for (let r in t) s[r] = Le(t[r], e[r], n);
        return s;
      }
      entrada() {
        let t = this.hE;
        return this.frente(
          { w: Math.min(t.w, t.h * 1.9), cx: t.x + t.w / 2, cy: t.y + t.h / 2 },
          this.s3.dim.fondoZ + 4.2 + this.s3.F,
          this.p.yP + 1.5,
        );
      }
      enCine() {
        let t = this.hueco.getBoundingClientRect(),
          e = this.hueco.parentElement.getBoundingClientRect().top,
          n = this.ancha ? e : Math.max(0, e);
        return this.frente(
          {
            w: t.width,
            cx: t.left + t.width / 2,
            cy: t.top - n + t.height / 2,
          },
          12.5 + this.s3.F,
          this.p.yP - 0.2,
        );
      }
      sentado() {
        let t = innerWidth,
          e = innerHeight,
          n = this.butaca,
          s = [n.id, t, e].join();
        if (this.clave === s) return this.final;
        this.clave = s;
        let r = new I(n.x * 0.12, this.p.yP - 0.35, 0),
          a = this.hacia(this.ojo, r, 0),
          o = new de();
        (o.position.copy(this.ojo),
          o.rotation.set(a.pitch, a.yaw, 0, "YXZ"),
          o.updateMatrixWorld());
        let c = this.s.pantalla / 2,
          l = c / 1.9,
          h = [],
          d = [];
        for (let w of [-1, 1])
          for (let A of [-1, 1]) {
            let R = o.worldToLocal(new I(w * c, this.p.yP + A * l, -this.s3.F));
            (h.push(R.x / -R.z), d.push(R.y / -R.z));
          }
        let [u, f, g, _] = [
            Math.min(...h),
            Math.max(...h),
            Math.min(...d),
            Math.max(...d),
          ],
          [m, p, E, b] = this.ancha
            ? [0.55, 0.7, 0.675, 0.5]
            : [0.94, 0.3, 0.5, 0.33],
          x = Math.max(
            (f - u) / 2 / m,
            (((_ - g) / 2 / p) * t) / e,
            this.ancha ? 0.8 : 0,
          ),
          C = (x * e) / t;
        return (this.final = {
          fov: (2 * Math.atan(C) * 180) / Fs,
          ox: 0.5 + (u + f) / 4 / x - E,
          oy: 0.5 - (g + _) / 4 / C - b,
        });
      }
      aButaca(t) {
        let e = this.butaca,
          n = this.ancha ? -0.12 : 0,
          s = this.ancha ? 0 : 0.14,
          r = this.curva.getPoint(0),
          a = (m, p, E) => new I(m, p, E),
          o = {
            x: 2.4,
            y: 5.4,
            z: 8,
            yaw: 1.5,
            pitch: -0.06,
            fov: this.ancha ? 64 : 88,
            ox: 0,
            oy: 0,
          },
          c = this.hacia(
            r,
            a(e.x * 0.35, 1.6, 9.2),
            this.ancha ? 66 : 90,
            n,
            s,
          );
        if ((c.yaw < 0 && (c.yaw += 2 * Fs), t < 0.18))
          return this.mezcla(this.enCine(), o, ia(he(t, 0, 0.18)));
        if (t < 0.36) return this.mezcla(o, c, ia(he(t, 0.18, 0.36)));
        if (t < 0.56) return c;
        let l = he(t, 0.56, 0.95),
          h = l < 0.5 ? 4 * l ** 3 : 1 - (-2 * l + 2) ** 3 / 2,
          d = this.curva.getPoint(h),
          u = Ds.smoothstep(h, 0.52, 0.97),
          f = this.sentado(),
          g = this.hacia(
            d,
            h < 0.2
              ? a(
                  Le(e.x * 0.35, e.x, h * 5),
                  Le(1.6, e.y + 0.7, h * 5),
                  Le(9.2, e.z, h * 5),
                )
              : a(e.x, e.y + 0.7, e.z),
            0,
          ),
          _ = this.hacia(d, a(e.x * 0.12, this.p.yP - 0.35, 0), 0);
        return (
          g.yaw < 0 && (g.yaw += 2 * Fs),
          {
            x: d.x,
            y: d.y,
            z: d.z,
            yaw: Le(g.yaw, _.yaw, u),
            pitch: Le(g.pitch, _.pitch, u),
            fov: Le(this.ancha ? 66 : 90, f.fov, h),
            ox: Le(n, f.ox, u),
            oy: Le(s, f.oy, u),
          }
        );
      }
      enSala(t, e) {
        let n = this.s3.dim,
          s = (u, f, g) => new I(u, f, g),
          r = this.ancha ? 58 : 84,
          a = this.ancha ? -0.14 : 0,
          o = this.ancha ? 0 : 0.14,
          c = s(0, this.p.yP - 0.5, 0),
          l = (this.s.filas - 1) * this.s.sube,
          [h, d] = [
            [
              s(-n.mx * 0.62, l + 2.9, n.fondoZ - 1.2),
              s(n.mx * 0.12, l * 0.62 + 2, n.fondoZ * 0.66),
            ],
            [
              s(n.mx * 0.66, l + 2.2, n.fondoZ - 0.9),
              s(-0.5, l * 0.55 + 1.9, n.fondoZ * 0.64),
            ],
            [
              s(0, n.techo - 0.8, n.fondoZ - 0.8),
              s(0, l * 0.5 + 1.9, n.fondoZ * 0.58),
            ],
          ][t];
        return this.hacia(h.lerp(d, ia(e)), c, Le(r + 8, r, e), a, o);
      }
      dirige(t, e) {
        if (!this.A) return;
        let n = this.vh,
          s = this.A,
          r = s.salas;
        ((this.y =
          this.movil || this.quieto
            ? scrollY
            : this.y + (scrollY - this.y) * (1 - Math.exp(-t * 7.5))),
          Math.abs(this.y - scrollY) < 0.3 && (this.y = scrollY));
        let a = this.y,
          o = s.butaca.a + s.butaca.h - n,
          c = [r[0].a - n * 0.5, r[1].a - n * 0.5, r[2].a - n * 0.5],
          l = 0;
        for (let R of c)
          l = Math.max(l, 1 - he(Math.abs(a - R), n * 0.1, n * 0.42));
        let h = c.filter((R) => a >= R).length;
        this.monta(h ? ["riosreyna", "ribas", "trasnocho"][h - 1] : "cine");
        let d = he(a, s.fin.a - n, s.fin.a - n * 0.35);
        this.velo.style.opacity = Math.max(l, d * 0.8).toFixed(3);
        let u,
          f,
          g,
          _ = 0,
          m = !1;
        if (h) {
          let R = r[h - 1];
          ((_ = he(a, R.a - n * 0.5, R.a + R.h - n * 0.5)),
            (u = this.enSala(h - 1, _)),
            (f = Le(0.95, 0.14, he(_, 0.15, 0.8))),
            (g = d > 0.6 ? "promociones" : "salas"));
        } else {
          let R = he(a, 0, s.cine.a),
            S = he(a, s.butaca.a - n, o);
          if (S <= 0) {
            let y = ia(he(R, 0.06, 0.94));
            ((u = this.mezcla(this.entrada(), this.enCine(), y)),
              (u.y -= Math.sin(Fs * y) * 0.5),
              (f = Le(0.85, 0.07, y)),
              (g = R < 0.5 ? "inicio" : "cartelera"),
              (m = R > 0.55));
          } else
            ((_ = S),
              (u = this.aButaca(_)),
              (f =
                _ < 0.3
                  ? Le(0.07, 1, he(_, 0, 0.3))
                  : Le(1, 0.12, he(_, 0.78, 1))),
              (g = "butaca"),
              (m = _ < 0.06 || (_ > 0.955 && a < r[0].a - n * 0.9)));
        }
        let p =
          g === "inicio"
            ? 0
            : g === "cartelera"
              ? 1
              : g === "butaca"
                ? 2
                : g === "salas"
                  ? 2 + h
                  : 6;
        if (
          (p !== this.paso && ((this.paso = p), this.alCambiar({ paso: p })),
          (this.zona = g),
          (this.s3.lucesMeta = f),
          Math.abs(this.s3.luces - f) > 0.5 &&
            (this.s3.luces += (f - this.s3.luces) * 0.1),
          !h)
        ) {
          let R = m ? "yt" : "cartel",
            Y = this.conYT();
          R !== this.mostrada &&
            ((this.mostrada = R),
            (this.s3.trailer = R === "yt" && Y),
            R !== "yt"
              ? (this.video().pause(), this.s3.cartel(...this.cartel(R)))
              : Y
                ? this.s3.matP.color.set(0)
                : this.enVivo(this.s3),
            R === "yt" && Y ? this.ponYT() : this.quitaYT());
        }
        let E = m || this.quieto || this.movil ? 0 : 1,
          b = 1 - Math.exp(-t * 4);
        ((this.px += (this.mx * E - this.px) * b),
          (this.py += (this.my * E - this.py) * b));
        let x = this.s3.cam,
          C = innerWidth,
          w = innerHeight;
        ((x.aspect = C / w),
          (x.fov = u.fov),
          x.setViewOffset(C, w, u.ox * C, u.oy * w, C, w),
          x.position.set(u.x, u.y, u.z),
          x.rotation.set(
            u.pitch - this.py * 0.05,
            u.yaw - this.px * 0.11,
            0,
            "YXZ",
          ),
          x.updateProjectionMatrix(),
          x.updateMatrixWorld(),
          this.yt.firstChild && this.encaja(this.yt, this.s3.esquinas()),
          this.letras(a, n, _),
          this.senala(g === "butaca" && _ > 0.34 && _ < 0.58));
        let A = [u.x, u.y, u.z, u.yaw, u.fov, u.ox, u.oy]
          .map((R) => R.toFixed(4))
          .join();
        ((this.s3.salta = (m && A === this.firma) || d >= 1),
          (this.firma = A),
          (this.s3.tapada = a >= s.fin.a),
          g !== this.zonaAntes &&
            ((this.zonaAntes = g), this.alCambiar({ zona: g })));
      }
      letras(t, e, n) {
        let s = this.A,
          r = (c, l, h = 0) => {
            if (!c) return;
            let d = l.toFixed(3);
            c.dataset.o !== d &&
              ((c.dataset.o = d),
              (c.style.opacity = d),
              (c.style.transform = `translateY(${((1 - l) * h).toFixed(1)}px)`),
              (c.style.filter =
                l > 0.99 ? "" : `blur(${((1 - l) * 10).toFixed(1)}px)`),
              (c.style.visibility = l < 0.02 ? "hidden" : ""));
          },
          a = this.raiz;
        (r(a.querySelector(".entrada"), 1 - he(t, e * 0.1, e * 0.55), -60),
          this.ancha &&
            r(
              a.querySelector(".cine-d"),
              Math.min(
                he(t, s.cine.a - e * 0.42, s.cine.a - e * 0.06),
                1 - he(t, s.butaca.a - e * 0.98, s.butaca.a - e * 0.6),
              ),
              34,
            ));
        let o = this.zona === "butaca" ? n : t > s.butaca.a ? 1.2 : 0;
        (r(
          a.querySelector(".b-1"),
          Math.min(he(o, 0.3, 0.38), 1 - he(o, 0.56, 0.63)),
          30,
        ),
          r(
            a.querySelector(".b-2"),
            Math.min(
              he(o, 0.88, 0.97),
              1 - he(t, s.salas[0].a - e * 0.95, s.salas[0].a - e * 0.7),
            ),
            30,
          ),
          s.salas.forEach((c) =>
            r(
              c.dentro.firstElementChild,
              Math.min(
                he(t, c.a - e * 0.3, c.a),
                1 - he(t, c.a + c.h - e * 1, c.a + c.h - e * 0.72),
              ),
              40,
            ),
          ));
      }
      senala(t) {
        this.eligiendo = t;
        let e = null;
        (t &&
          !this.enUI &&
          this.cx !== void 0 &&
          !this.movil &&
          (e = this.s3.toca(this.cx, this.cy)),
          e?.id !== this.sobre?.id &&
            ((this.sobre = e),
            this.s3.pintar(new Set([this.butaca.id]), e?.id),
            this.alCambiar({ sobre: e })),
          e && this.alCambiar({ raton: [this.cx, this.cy] }));
      }
      clic(t, e) {
        if (!this.eligiendo) return !1;
        let n = this.s3.toca(t, e);
        return n
          ? (this.elige(n),
            scrollTo({
              top: this.A.butaca.a + this.A.butaca.h - this.vh,
              behavior: this.quieto ? "auto" : "smooth",
            }),
            !0)
          : !1;
      }
      refresca() {
        ((this.mostrada = ""), this.quitaYT());
      }
      ponYT() {
        this.yt.firstChild || this.yt.replaceChildren(this.tocaYT());
      }
      quitaYT() {
        (this.yt.firstChild && this.yt.replaceChildren(),
          (this.yt.style.visibility = "hidden"));
      }
      ir(t, e = !0) {
        let n = this.A,
          s =
            {
              "": 0,
              cartelera: n.cine.a + 2,
              butaca:
                n.butaca.a + (n.butaca.h - this.vh * 2) * 0.42 - this.vh * 0.1,
              salas: n.salas[0].a + this.vh * 0.1,
              ribas: n.salas[1].a + this.vh * 0.1,
              trasnocho: n.salas[2].a + this.vh * 0.1,
              promociones: n.fin.a + 1,
            }[t] ?? 0;
        (scrollTo({ top: s, behavior: e && !this.quieto ? "smooth" : "auto" }),
          e || (this.y = s));
      }
    };
  var Vg =
      "M357 643C326.9 633.7 316.2 627.2 296.5 606.9C280.3 590.1 267.9 570.9 255.6 543.8L252.1 536L240.8 536C205.5 536 165.6 526.2 132.5 509.5C78.2 482.1 39.3 440.5 17 386C14.6 380.2 12.1 373.2 11.3 370.5C10.5 367.8 9.4 363.9 8.9 362C5.4 349.8 3.1 336.3 1.5 318.5C0.3 304.6 0.3 300.4 1.5 286.5C3.1 269.4 4.2 261.7 6.6 251.2C8.5 243.2 13.7 226.2 15 223.8C15.6 222.8 16 221.6 16 221C16 220.4 18.3 214.9 21.2 208.7C44.1 159.4 83.6 119 132.5 95C166.8 78.2 195.4 70.9 237 68.5C252.3 67.6 283.7 70.4 300.5 74.2C347.9 84.8 390 107.9 423.5 141.5C459.8 177.9 482.6 224.4 489.1 275.5C490.3 284.6 490.7 319 489.7 324.5C489.4 326.1 488.9 330 488.5 333C487.3 343.7 483 362 478.8 374.5C465.8 413.1 439.4 451.3 407.2 478.3C397.7 486.2 376.8 500.6 368.9 504.5C363.8 507.1 363.8 507.2 364.3 511.2C366.2 525.5 382 541.4 399.2 546.2C401.8 546.9 414.7 547.6 432 547.9L460.5 548.5L460.8 596.2L461 644L410.3 643.9C382.3 643.8 358.4 643.4 357 643ZM854.5 536.4C800.6 530.8 755.6 497.1 737.6 449C733.5 437.9 733.2 437.1 731.5 429.5C730.6 425.6 729.5 420.7 729 418.5C726.1 406 725.8 390.1 726.5 286.8L727.3 182L791.1 182L855 182L855 277.8C855 377 855 378.3 859.1 392.5C862.5 404.5 872 416.4 883.3 422.9C906 435.9 938.1 425.6 948.2 402C952.8 391.3 952.9 390.7 954 284.6C954.5 229 955.4 183.2 955.8 182.8C956.3 182.3 984.3 182.1 1018.1 182.2L1079.5 182.5L1079.8 352.9C1080 488.6 1079.8 523.5 1078.8 524.2C1078.1 524.6 1057.4 525 1032.7 525L988 525L987.1 522.8C986.6 521.5 984.5 514.3 982.4 506.8C980.4 499.2 978.5 493 978.1 493C977.8 493.1 974.4 495.8 970.5 499.1C943.1 522.8 910.7 535 871.5 536.3C864.4 536.6 856.7 536.6 854.5 536.4ZM539.5 524.1C539.1 523.3 538.8 349 539 183.7C539 182.1 542.4 182 599.8 182.2L660.5 182.5L660.5 353.5L660.5 524.5L600.3 524.8C562.8 524.9 539.9 524.7 539.5 524.1ZM266.1 410.5C299.8 404.4 330.6 380.8 345.4 349.5C353.1 333.4 356 320 356 301.5C355.9 278.2 350.1 258.8 337.4 240C322.8 218.2 299.2 201.4 273.5 194.3C264.5 191.9 261.8 191.6 246.5 191.6C229.4 191.5 226.2 191.9 212 196.1C203.3 198.7 188.9 206 181.5 211.5C174.6 216.7 162.9 227.9 159.1 233C157.7 234.9 155.7 237.4 154.7 238.5C150.8 242.9 141 264.6 138.3 275C136 284.1 135.7 287.5 135.6 301C135.6 312.5 136.1 318.6 137.4 324.5C147.6 369.5 182 402.5 227.5 410.9C239.1 413 252.5 412.9 266.1 410.5ZM588.5 145.5C561.9 140.6 540 122.4 530.9 97.7C529.8 94.9 528.3 88.2 527.5 83C524.3 61.9 531.2 40.3 546.3 24.2C561.2 8.4 580.5 -0 602 0C630 0 656.4 15.7 668.9 39.9C675.3 52.3 676.5 57.5 676.5 73.5C676.5 89.3 675.1 95.3 668.2 108.5C663.7 116.9 651.2 130 642.4 135.3C626.1 145.1 606.6 148.8 588.5 145.5Z",
    Os = () =>
      `<a class="sello" href="https://qiuagency.com/" target="_blank" rel="noopener"><svg viewBox="0 0 1080 644" role="img" aria-label="Qiu Agency"><path fill="currentColor" fill-rule="evenodd" d="${Vg}"/></svg><span><b>Dise\xF1ado por Qiu Agency</b> <span class="junto">by Qiu Capital Group, C.A.</span><small>RIF J-50880192-0</small></span><em>qiuagency.com</em></a>`;
  var At = (i, t = document) => t.querySelector(i),
    Qn = (i, t = document) => [...t.querySelectorAll(i)],
    ln = (i) =>
      i == null
        ? "Por confirmar"
        : "$" + (i % 1 ? i.toFixed(2).replace(".", ",") : i),
    zs = (i, t = 1) => i.toFixed(t).replace(".", ","),
    De = At("#vista"),
    pn = At("#escena"),
    Kn = At("#escena-ui"),
    Ge = At("#dialogo"),
    Bc = {},
    $c = (i) => {
      let t = window.__ARCHIVOS?.[i];
      if (!t) return (window.__BASE || "") + i;
      if (!Bc[i]) {
        let e = atob(t[1]),
          n = new Uint8Array(e.length);
        for (let s = 0; s < e.length; s++) n[s] = e.charCodeAt(s);
        Bc[i] = URL.createObjectURL(new Blob([n], { type: t[0] }));
      }
      return Bc[i];
    },
    Kh = (i) => $c(`video/${i.video || i.id}.mp4`),
    Ln = (i) =>
      i.sub
        ? /^[a-z\xE1-\xFA]/.test(i.sub)
          ? `${i.titulo} ${i.sub}`
          : `${i.titulo} \xB7 ${i.sub}`
        : i.titulo,
    Gg = (i) =>
      i.min
        ? `${Math.floor(i.min / 60)} h${i.min % 60 ? ` ${i.min % 60} min` : ""}`
        : "",
    ks = (i, t) =>
      i.yt
        ? `https://i.ytimg.com/vi/${i.yt}/${t}.jpg`
        : i.foto
          ? $c(`img/${i.foto}`)
          : "",
    Hs = (i, t = "", e = "200px") =>
      `<span class="cubre ${t}" style="--a:${i.tono[0]};--b:${i.tono[1]}"><b>${Ln(i)}${i.yt ? "" : `<small>${en[i.sala]?.nombre || ""}</small>`}</b>${ks(i, "mqdefault") ? `<img src="${ks(i, "mqdefault")}" srcset="${ks(i, "mqdefault")} 320w, ${ks(i, "hq720")} 1280w" sizes="${e}" alt="" onerror="this.remove()">` : ""}</span>`,
    jh = (i) =>
      `<p class="meta">${[
        en[i.sala]?.nombre,
        i.genero,
        i.clasif,
        rango(i),
      ]
        .filter(Boolean)
        .map((t) => `<span>${t}</span>`)
        .join("")}</p>`,
    Qh = "https://www.teatroteresacarreno.gob.ve/",
    Wg = {
      atras: '<path d="M15 5l-7 7 7 7"/>',
      play: '<path d="M8 5.500v13l11-6.500z"/>',
      ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
      x: '<path d="M6 6l12 12M18 6L6 18"/>',
      son: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>',
      mudo: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.800l4.500 4.500M20.500 9.800L16 14.300"/>',
      luz: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.600 10.800c.700.600 1.100 1.300 1.100 2.200h5c0-.900.400-1.600 1.100-2.200A6 6 0 0 0 12 3z"/>',
      cubo: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>',
      combo:
        '<path d="M3.500 10h9l-1.200 10.500H4.700zM3.500 10a2 2 0 0 1 1.500-3 2.600 2.600 0 0 1 5-.600A2.100 2.100 0 0 1 12.500 10M15 11h6l-.800 9.500h-4.400zM18.500 11l.900-5 2-.800"/>',
      cotufa:
        '<path d="M6 10h12l-1.600 11H7.600zM10 10l.600 11M14 10l-.600 11M6 10a2.500 2.500 0 0 1 1.600-4.200A3 3 0 0 1 13 4.300a2.900 2.900 0 0 1 4 2.200A2.200 2.200 0 0 1 18 10"/>',
      vaso: '<path d="M6.500 9h11l-1.300 12H7.800zM5.500 9h13M12.500 9l1.200-6 3-.800M7.200 14.500h9.600"/>',
      tequeno:
        '<path d="M4.200 15.800L14.800 5.200a2.500 2.500 0 0 1 3.500 3.500L7.700 19.300a2.500 2.500 0 0 1-3.500-3.500zM8 12l3.500 3.500M11 9l3.500 3.500M14 6l3.500 3.500"/>',
      nacho:
        '<path d="M4 19.500L12 4.500l8 15zM9.500 14.500h.100M13.500 16.500h.100M12 11h.100"/>',
      perro:
        '<path d="M4.500 13a4 4 0 0 1 4-4h7a4 4 0 0 1 0 8h-7a4 4 0 0 1-4-4zM2.500 13h19M7 13c1-1.600 2-1.600 3 0s2 1.600 3 0 2-1.600 3 0"/>',
      chocolate:
        '<path d="M6 3.500h12v17H6zM12 3.500v17M6 9.200h12M6 14.800h12"/>',
    },
    mn = (i) =>
      `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${Wg[i]}</svg>`,
    tu = ["Dom", "Lun", "Mar", "Mi\xE9", "Jue", "Vie", "S\xE1b"],
    eu = [
      "Domingo",
      "Lunes",
      "Martes",
      "Mi\xE9rcoles",
      "Jueves",
      "Viernes",
      "S\xE1bado",
    ],
    la = [
      "ene",
      "feb",
      "mar",
      "abr",
      "may",
      "jun",
      "jul",
      "ago",
      "sep",
      "oct",
      "nov",
      "dic",
    ],
    vi = new Date();
  vi.setHours(0, 0, 0, 0);
  var iso = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
    fechasDe = (i) => {
      if (!i.fechas) return null;
      let t = Object.keys(i.fechas)
          .sort()
          .map((d) => new Date(d + "T00:00:00")),
        f = t.filter((d) => d >= vi);
      return f.length ? f : t;
    },
    rango = (i) => {
      let f = fechasDe(i);
      if (!f) return "";
      let a = f[0],
        b = f[f.length - 1];
      return +a == +b
        ? `${+a == +vi ? "Hoy, " : ""}${a.getDate()} ${la[a.getMonth()]}`
        : a.getMonth() == b.getMonth()
          ? `Del ${a.getDate()} al ${b.getDate()} ${la[b.getMonth()]}`
          : `Del ${a.getDate()} ${la[a.getMonth()]} al ${b.getDate()} ${la[b.getMonth()]}`;
    },
    aa = (i) => fechasDe(i)?.[0] || vi,
    qc = (i) => aa(i) > vi,
    hn = [],
    nu = (i) => {
      hn =
        fechasDe(i) ||
        Array.from({ length: 7 }, (e, n) => {
          let s = new Date(vi);
          return (s.setDate(s.getDate() + n), s);
        });
    },
    horasDe = (i, k) =>
      ((hn[k] && i.fechas?.[iso(hn[k])]) || []).map((h) =>
        Array.isArray(h) ? h : [h],
      ),
    Xg = (i, t) => {
      if (+hn[i] != +vi) return !1;
      let e = t.match(/(\d+):(\d+) (.)/),
        n = ((e[1] % 12) + (e[3] === "p" ? 12 : 0)) * 60 + +e[2],
        s = new Date();
      return n < s.getHours() * 60 + s.getMinutes();
    },
    X = {
      peli: Fe[0],
      cine: Zs[0],
      dia: 0,
      sala: null,
      hora: null,
      butacas: new Set(),
      extras: {},
    };
  nu(X.peli);
  function libre(i, k) {
    return k >= 0 && horasDe(i, k).some(([c, ag]) => !ag && !Xg(k, c));
  }
  function primerDia(i) {
    let k = hn.findIndex((d, n) => libre(i, n));
    return k < 0 ? 0 : k;
  }
  X.dia = primerDia(X.peli);
  var ha = (i) => {
      let t = +hn[X.dia];
      ((X.peli = i),
        (X.cine = en[i.sala]?.soloEn || X.cine),
        nu(i),
        (X.dia = libre(i, hn.findIndex((e) => +e === t))
          ? hn.findIndex((e) => +e === t)
          : primerDia(i)),
        (X.hora = X.sala = null),
        oa());
    },
    oa = () => {
      ((X.butacas = new Set()), (X.extras = {}));
    },
    Ue = () => en[X.sala],
    zonaDe = (id) => {
      let i = X.peli,
        s = Ue(),
        b = s && i.zonas && He(s).butacas.find((x) => x.id === id);
      return (
        b &&
        i.zonas.find(
          (z) => b.fila >= z.f[0] && b.fila <= z.f[1] && z.b.includes(b.bloque),
        )
      );
    },
    precioDe = (id) =>
      X.peli.zonas ? (zonaDe(id)?.p ?? null) : (X.peli.precio ?? null),
    totalB = () => {
      let t = 0;
      for (let id of X.butacas) {
        let p = precioDe(id);
        if (p == null) return null;
        t += p;
      }
      return t;
    },
    precioTxt = (i) =>
      i.zonas
        ? `Desde ${ln(Math.min(...i.zonas.map((z) => z.p)))}`
        : i.precio == null
          ? "Precio en taquilla"
          : `${i.desde ? "Desde " : ""}${ln(i.precio)}`,
    credito = (i) =>
      i.yt
        ? `<p class="credito">Video: <a href="${iu(i)}" target="_blank" rel="noopener">${i.canal} en YouTube</a>${i.nota ? ` (${i.nota})` : ""}</p>`
        : `<p class="credito">En escena: ambientaci\xF3n ilustrativa, no es material de la producci\xF3n.</p>`,
    marcoDe = (i) => {
      if (i.yt) return $s(i, !1, 0);
      let v = Object.assign(document.createElement("video"), {
        src: Kh(i),
        muted: !0,
        loop: !0,
        autoplay: !jc,
        playsInline: !0,
      });
      return (v.setAttribute("muted", ""), v.setAttribute("aria-hidden", "true"), v);
    },
    Yc = () => Mi[hn[X.dia].getDay()],
    Vs = () => Ue().precio * (1 - (Yc()?.pct || 0)),
    Zc = () =>
      `${eu[hn[X.dia].getDay()]} ${hn[X.dia].getDate()} ${la[hn[X.dia].getMonth()]}, ${X.hora}`,
    Jc = () =>
      [...X.butacas].sort(
        (i, t) => i[0].localeCompare(t[0]) || i.slice(1) - t.slice(1),
      );
  function Kc(i = X.sala, t = X.hora) {
    let e = [...`${X.peli.id}${X.cine}${X.dia}${t}${i}`].reduce(
        (a, o) => (a * 31 + o.charCodeAt(0)) >>> 0,
        7,
      ),
      n = () => (e = (e * 1664525 + 1013904223) >>> 0) / 4294967296,
      s = new Set(),
      r = He(en[i]).butacas;
    for (let a = 0; a < r.length; a++)
      n() < (r[a].centro ? 0.2 : 0.12) &&
        (s.add(r[a].id),
        r[a + 1]?.fila === r[a].fila &&
          r[a + 1].bloque === r[a].bloque &&
          n() < 0.8 &&
          s.add(r[++a].id));
    return s;
  }
  var $g = (i) => i.play().catch(() => {}),
    jc = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ua(i, t) {
    let e = At("#fondo");
    ((e.dataset.modo = t),
      (At("#mancha").style.backgroundImage = ks(i, "mqdefault")
        ? `url('${ks(i, "mqdefault")}')`
        : "none"));
  }
  function $s(i, t, e = 1) {
    let n = document.createElement("iframe"),
      s = location.protocol.startsWith("http")
        ? `&origin=${encodeURIComponent(location.origin)}`
        : "";
    return (
      (n.src = `https://www.youtube-nocookie.com/embed/${i.yt}?autoplay=${e}&mute=${t ? 1 : 0}&playsinline=1&rel=0&hl=es&enablejsapi=1${s}`),
      (n.title = `Video de ${Ln(i)}`),
      (n.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture"),
      (n.allowFullscreen = !0),
      (n.referrerPolicy = "strict-origin-when-cross-origin"),
      n
    );
  }
  var qh = (i, t) =>
      i?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: t, args: [] }),
        "*",
      ),
    iu = (i) => `https://www.youtube.com/watch?v=${i.yt}`,
    Ve = new na((i) => $c(`sonido/${i}.mp3`));
  window.__sonido = Ve;
  var Qc = (i) =>
    `<button class="${i}" data-sonido aria-pressed="${Ve.on}" aria-label="Sonido">${mn(Ve.on ? "son" : "mudo")}<span>${Ve.on ? "Silenciar" : "Activar sonido"}</span></button>`;
  function Gs() {
    document.body.classList.contains("en3d") && Pn && !X.peli.yt
      ? Ve.poner(X.peli.video || X.peli.id, Pn, Ue())
      : Ve.nada();
  }
  async function qg() {
    (await Ve.activar(!Ve.on), Gs());
    let i = At("#yt-inicio iframe") || At(".pantalla iframe", De);
    (qh(i, Ve.on ? "unMute" : "mute"),
      Ve.on && qh(i, "playVideo"),
      Qn("[data-sonido]").forEach((t) => {
        let e = document.createElement("div");
        ((e.innerHTML = Qc(t.className)),
          t.setAttribute("aria-pressed", Ve.on),
          (t.innerHTML = e.firstChild.innerHTML));
      }));
  }
  var ee = null,
    Yh = !1,
    is = 0;
  history.scrollRestoration = "manual";
  var Bs = Object.assign(document.createElement("video"), {
    muted: !0,
    loop: !0,
    playsInline: !0,
  });
  function Yg() {
    if (ee || Yh) return ee;
    try {
      ((ee = new sa({
        canvas: At("#lienzo-inicio"),
        velo: At("#velo"),
        yt: At("#yt-inicio"),
        salas: en,
        encaja: uu,
        video: () => Bs,
        tocaYT: () => $s(X.peli, !Ve.on, jc ? 0 : 1),
        cartel: () => [hu(X.peli, () => ee.repinta()), X.peli.tono[0]],
        conYT: () => !!X.peli.yt,
        enVivo: (i) => {
          let t = X.peli.video || X.peli.id;
          (Bs.dataset.id !== t && ((Bs.src = Kh(X.peli)), (Bs.dataset.id = t)),
            i.proyectar(Bs, X.peli.recorte, Oc[t]),
            Bs.play().catch(() => {}));
        },
        proyecta: (i, t) => {
          let e = pa.find((n) => n.id === t);
          (Bs.dataset.id !== t && ((Bs.src = Kh(e)), (Bs.dataset.id = t)),
            i.proyectar(Bs, e.recorte, Oc[t]));
        },
        alCambiar: (i) => {
          if (i.zona !== void 0) {
            let t = { inicio: "", butaca: "cartelera" }[i.zona] ?? i.zona;
            (Qn("[data-nav]").forEach((e) =>
              e.dataset.nav === t
                ? e.setAttribute("aria-current", "page")
                : e.removeAttribute("aria-current"),
            ),
              (document.body.dataset.zona = i.zona));
          }
          if (
            (i.paso !== void 0 &&
              Qn(".riel button").forEach((t, e) =>
                e === i.paso
                  ? t.setAttribute("aria-current", "step")
                  : t.removeAttribute("aria-current"),
              ),
            i.medidas && su(i.butaca, i.medidas),
            "sobre" in i)
          ) {
            let t = At("#sobre");
            ((t.hidden = !i.sobre),
              i.sobre && (t.textContent = i.sobre.id),
              document.body.classList.toggle("apunta", !!i.sobre));
          }
          i.raton &&
            (At("#sobre").style.transform =
              `translate(${i.raton[0]}px,${i.raton[1]}px)`);
        },
      })),
        (window.__cine = ee));
    } catch {
      ((Yh = !0), document.body.classList.add("sin-cine"));
    }
    return ee;
  }
  function su(i, t) {
    let e = At("#datos-b");
    e &&
      (e.innerHTML = `<h2>Fila ${Jn[i.fila]}, butaca ${i.num}</h2><p class="bajada">${t.juicio}.</p><dl class="cifras"><div><dd>${zs(t.dist)} m</dd><dt>al escenario</dt></div><div><dd>${Math.round(t.ang)}\xB0</dd><dt>de visi\xF3n</dt></div><div><dd>${zs(t.desvio)} m</dd><dt>${t.lado}</dt></div></dl>`);
  }
  var tl = (i, t) =>
      i
        .map(
          ([e, n]) =>
            `<option value="${e}" ${e === t ? "selected" : ""}>${n}</option>`,
        )
        .join(""),
    ru = () =>
      `<select data-sel="cine" aria-label="Cine">${tl(
        Zs.map((i) => [i, i]),
        X.cine,
      )}</select>`,
    Zg = (i) =>
      `${+i == +vi ? "Hoy" : tu[i.getDay()]}, ${i.getDate()} ${la[i.getMonth()]}`,
    Jg = () =>
      `<p>Cartelera consultada el ${dl} en MakeTicket, el Teatro Teresa Carreño, el Trasnocho Cultural y la prensa cultural de Caracas (El Estímulo, AVN, Agenda Cultural CCS). Fechas y horarios son los publicados; la ocupaci\xF3n de las salas y las localidades del plano son ilustrativas. No se venden entradas.</p>
  <p>Las salas est\xE1n recreadas con medidas y acabados aproximados. El video de El Cascanueces se carga desde el canal oficial del Teatro Teresa Carreño en YouTube; las dem\xE1s escenas son ambientaciones con im\xE1genes generadas para este concepto. Nombres y marcas son de sus due\xF1os; este concepto no tiene relaci\xF3n con los teatros, las compa\xF1\xEDas ni las taquillas.</p>`;
  function Kg() {
    if ((ua(X.peli, "cine"), At(".inicio", De))) {
      (Gc(), ee?.seguir());
      return;
    }
    let i = [en.riosreyna, en.ribas, en.trasnocho],
      t = { riosreyna: "salas", ribas: "ribas", trasnocho: "trasnocho" },
      e = (r) =>
        `<li><div><h3>${r.nombre}</h3><p>${r.detalle}</p></div><strong>${r.pct}</strong></li>`,
      hb = He(en.riosreyna).butacas.length;
    ((De.innerHTML = `<div class="inicio"><nav class="riel" aria-label="Recorrido">${[
      ["", "Entrada"],
      ["cartelera", "Cartelera"],
      ["butaca", "Tu butaca"],
      ["salas", "R\xEDos Reyna"],
      ["ribas", "Jos\xE9 F\xE9lix Ribas"],
      ["trasnocho", "Trasnocho"],
      ["promociones", "Antes de ir"],
    ]
      .map(
        ([r, a], o) =>
          `<button data-baja="${r}" ${o ? "" : 'aria-current="step"'}><span>${a}</span></button>`,
      )
      .join("")}</nav>
    <section class="a-entrada"><div class="entrada"><div class="hueco-e"></div>
      <div class="lema"><h1>Si\xE9ntate antes de elegir</h1><p>La cartelera de teatro de Caracas en salas recreadas en 3D: mira el escenario desde tu butaca y despu\xE9s escoge la funci\xF3n.</p></div>
      <form class="reserva" id="reserva"><label class="campo"><span>Funci\xF3n</span><select data-sel="peli">${tl(
        Fe.map((r) => [r.id, Ln(r)]),
        X.peli.id,
      )}</select></label><label class="campo"><span>Sala</span><output id="sala-r">${en[X.peli.sala].nombre}</output></label><label class="campo"><span>D\xEDa</span><select data-sel="dia"></select></label><button class="boton">Ver funciones</button></form>
      <button class="baja" data-baja="cartelera">Baja para entrar<i></i></button></div></section>
    <section class="a-cine" aria-label="Cartelera"><div class="portada"><div class="pantalla"></div><div class="cine-d"><div class="peli" id="peli"></div>
      <div class="tira-t"><h2>En cartelera en diciembre</h2><button class="redondo" data-pasa="-1" aria-label="Funci\xF3n anterior">${mn("atras")}</button><button class="redondo sig" data-pasa="1" aria-label="Funci\xF3n siguiente">${mn("atras")}</button></div>
      <div class="tira" role="group" aria-label="Funciones">${Fe.map((r) => `<button class="afiche" data-peli="${r.id}" aria-label="${Ln(r)}">${Hs(r, "", "(max-width:820px) 220px, 14vw")}<span class="af-t"><b>${r.titulo}</b><small>${rango(r)}</small></span></button>`).join("")}</div></div></div></section>
    <section class="a-butaca" aria-label="Elige tu butaca"><div class="fijo"><div class="texto b-1"><h2>Toca una butaca</h2><p class="bajada">Esta platea tiene ${hb} butacas y cada una ve el escenario distinto. Elige una y sigue bajando para sentarte.</p></div>
      <div class="texto b-2"><div id="datos-b"></div><div class="acciones"><a class="boton" data-elige-funcion>Elegir funci\xF3n</a></div></div></div></section>
    ${i
      .map(
        (
          r,
        ) => `<section class="a-sala" aria-label="${r.nombre}"><div class="fijo" data-foto="${r.id}"><div class="capa"><div class="texto"><p class="ante">${r.lugar}</p><h2>${r.nombre}</h2><p class="bajada">${r.detalle}</p><div class="acciones"><button class="boton" data-paseo="${r.id}">Entrar a la sala</button></div></div>
      <div class="cual" role="group" aria-label="Salas">${i.map((a) => `<button data-baja="${t[a.id]}" ${a === r ? 'aria-current="true"' : ""}><b>${a.nombre.replace("Sala ", "")}</b><small>${a.lugar.split(" \xB7 ")[0]}</small></button>`).join("")}</div></div></div></section>`,
      )
      .join("")}
    <section class="a-promos"><div class="promos"><div class="promos-t"><h2>Antes de ir</h2><p class="bajada">Lo que piden los teatros y las taquillas para estas funciones.</p></div>
      <div><ul>${fa
        .filter((r) => r.auto)
        .map(e)
        .join("")}</ul><h3 class="sep">D\xF3nde se compran las entradas</h3><ul>${fa
        .filter((r) => !r.auto)
        .map(e)
        .join("")}</ul></div></div>
      <footer class="pie"><div class="pie-c"><div class="pie-m"><p class="marca">Proscenio</p><p>Concepto no oficial de cartelera teatral con salas en 3D.</p><a class="boton hueco" href="${Qh}" target="_blank" rel="noopener">Ir al Teatro Teresa Carreño</a></div>
        <div><h3>Funciones</h3><ul>${Fe.map((r) => `<li><a href="#/funcion/${r.id}">${Ln(r)}</a></li>`).join("")}</ul></div><div><h3>Salas</h3><ul>${i.map((r) => `<li>${r.nombre}</li>`).join("")}</ul></div><div><h3>Sitios oficiales</h3><ul><li><a href="https://www.teatroteresacarreno.gob.ve/" target="_blank" rel="noopener">Teatro Teresa Carre\xF1o</a></li><li><a href="https://www.trasnochocultural.com/" target="_blank" rel="noopener">Trasnocho Cultural</a></li><li><a href="https://maketicket.online/" target="_blank" rel="noopener">MakeTicket</a></li></ul></div></div>${Os()}<div class="legal">${Jg()}</div></footer></section></div>`),
      Gc());
    let n = en.riosreyna,
      s = He(n).butacas.find((r) => r.id === n.mejor);
    (su(s, Ns(n, s)),
      Yg()
        ? ((ee.paso = ee.zonaAntes = void 0), ee.abrir(At(".inicio", De)))
        : ((At(".hueco-e").innerHTML = Hs(X.peli, "", "60vw")),
          At(".pantalla").replaceChildren(marcoDe(X.peli)),
          Qn("[data-foto]").forEach((r) => {
            r.style.backgroundImage = `url('${$c(`img/sala-${r.dataset.foto}.jpg`)}')`;
          })));
  }
  function Gc() {
    let i = X.peli;
    ((At("#peli").innerHTML =
      `<h2 class="titulo" style="--l:${Math.max(...i.titulo.split(" ").map((t) => t.length), Math.ceil(i.titulo.length / 1.9), Math.ceil((i.sub || "").length / 1.9))}">${i.titulo}${i.sub ? `<span>${i.sub}</span>` : ""}</h2>${jh(i)}
    <p class="sinopsis">${i.sinopsis}</p>
    <div class="acciones"><a class="boton" href="#/funcion/${i.id}">Elegir funci\xF3n</a>${i.yt ? Qc("boton hueco son") : ""}</div>
    ${credito(i)}`),
      Qn(".afiche", De).forEach((t) =>
        t.setAttribute("aria-pressed", t.dataset.peli === i.id),
      ),
      Qn("[data-elige-funcion]").forEach((t) => {
        t.href = `#/funcion/${i.id}`;
      }),
      (At("[data-sel=peli]").value = i.id),
      At("#sala-r") && (At("#sala-r").textContent = en[i.sala].nombre),
      (At("[data-sel=dia]").innerHTML = tl(
        hn.map((t, e) => [e, Zg(t)]),
        X.dia,
      )));
  }
  function Wc(i) {
    if (i === X.peli) return;
    (ha(i),
      Gc(),
      ee
        ? ee.refresca()
        : ((At(".hueco-e").innerHTML = Hs(i, "", "60vw")),
          At(".pantalla").replaceChildren(marcoDe(i))));
    let t = At(`.afiche[data-peli="${i.id}"]`),
      e = At(".tira");
    e.scrollTo({
      left: t.offsetLeft - (e.clientWidth - t.offsetWidth) / 2,
      behavior: jc ? "auto" : "smooth",
    });
  }
  var zc = null;
  function el() {
    let i = X.peli,
      r = en[i.sala],
      o = He(r).butacas.length,
      d = hn[X.dia] || hn[0];
    ua(i, "tenue");
    ((De.innerHTML = `<div class="pagina funcion">
    <div class="ficha"><div class="marco" id="marco"></div><h1>${Ln(i)}</h1>${jh(i)}<p class="sinopsis">${i.sinopsis}</p><p class="elenco">${i.elenco}</p>${credito(i)}</div>
    <div class="elige"><div class="elige-t"><h2>Elige la funci\xF3n</h2><p class="lugar"><b>${r.nombre}</b> ${r.lugar}</p></div>
      <div class="dias">${hn
        .map(
          (n, s) =>
            `<button data-dia="${s}" aria-pressed="${s === X.dia}" aria-label="${eu[n.getDay()]} ${n.getDate()} de ${la[n.getMonth()]}"><small>${+n == +vi ? "Hoy" : tu[n.getDay()]}</small><b>${n.getDate()}</b><small>${la[n.getMonth()]}</small></button>`,
        )
        .join("")}</div>
      <div class="grupo"><div class="grupo-t"><h3>${eu[d.getDay()]} ${d.getDate()} ${la[d.getMonth()]}</h3><p>${i.zonas ? `${i.zonas.length} localidades en platea` : r.nombre}</p><span class="precio">${precioTxt(i)}</span></div>
        <div class="horas">${horasDe(i, X.dia)
          .map(([c, ag]) => {
            let l = Xg(X.dia, c);
            return `<button data-hora="${i.sala}|${c}" ${ag || l ? "disabled" : ""}><b>${c}</b><small>${ag || (l ? "Ya empez\xF3" : `${o - Kc(i.sala, c).size} libres`)}</small></button>`;
          })
          .join("")}</div></div>
      ${i.balcon ? `<p class="letra">${i.balcon}</p>` : ""}
      <p class="letra">Fechas y horarios publicados por ${i.fuente[0]}. La ocupaci\xF3n es de muestra. <a class="sub" href="${i.fuente[1]}" target="_blank" rel="noopener">Ver la fuente</a></p></div>${Os()}</div>`),
      At("#marco").replaceChildren(
        zc?.id === i.id ? zc.el : (zc = { id: i.id, el: marcoDe(i) }).el,
      ));
  }
  var jn = new Set();
  function jg(i, t) {
    let e = Ue(),
      n = He(e),
      s = 100 / (n.anchoFila + 2.4),
      r = ((e.filas - 1) * e.paso + 4.2) * s,
      a = n.butacas
        .map(
          (o) =>
            `<rect x="${(50 + o.x * s - e.ancho * s * 0.41).toFixed(2)}" y="${((o.z - e.primera + 2.6) * s).toFixed(2)}" width="${(e.ancho * s * 0.82).toFixed(2)}" height="${(e.ancho * s * 0.8).toFixed(2)}" rx="${(e.ancho * s * 0.2).toFixed(2)}" class="${o.id === t ? "aqui" : X.butacas.has(o.id) ? "tuya" : jn.has(o.id) ? "oc" : ""}"/>`,
        )
        .join("");
    return `<svg class="${i}" viewBox="0 0 100 ${r.toFixed(1)}" aria-hidden="true"><path d="M14 ${1.7 * s * 0.6} Q50 ${-0.2 * s} 86 ${1.7 * s * 0.6}" class="p"/>${a}</svg>`;
  }
  function Qg() {
    let i = Ue();
    ((jn = Kc()), ua(X.peli, "negro"));
    for (let s of X.butacas) jn.has(s) && X.butacas.delete(s);
    let t = He(i),
      e = Array.from({ length: i.filas }, (s, r) =>
        t.butacas.filter((a) => a.fila === r),
      );
    De.innerHTML = `<div class="pagina mapa m-${i.id}" style="--n:${t.porFila + (i.bloques.length - 1) * 1.5 + 2}">
    <div class="mapa-i"><div class="mapa-t"><a class="volver-t" href="#/funcion/${X.peli.id}">${mn("atras")}Funciones</a><h1>Elige tus butacas</h1><p>${Ln(X.peli)}. ${Zc()}</p></div>
    <div class="corre"><div class="plano ${i.id}"><svg class="curva" viewBox="0 0 400 34" preserveAspectRatio="none" aria-hidden="true"><path d="M6 30 Q200 -14 394 30"/></svg><p class="pant">Escenario</p>
      ${e.map((s, r) => `<div class="fila" role="group" aria-label="Fila ${Jn[r]}"><i>${Jn[r]}</i>${s.map((a, o) => `${o && s[o - 1].bloque !== a.bloque ? '<span class="pas"></span>' : ""}<button class="bt ${a.centro ? "ce" : ""}" data-bt="${a.id}" style="--c:${((a.x * a.x * (i.curva ?? 0.011)) / i.paso).toFixed(3)}" aria-pressed="${X.butacas.has(a.id)}" aria-label="Butaca ${a.id}" ${jn.has(a.id) ? "disabled" : ""}></button>`).join("")}<i>${Jn[r]}</i></div>`).join("")}
    </div></div>
    <ul class="leyenda"><li><i></i>Libre</li><li><i class="ce"></i>Zona central</li><li><i class="oc"></i>Ocupada</li><li><i class="tu"></i>Tuya</li></ul></div>
    <div class="lado"><aside class="resumen pie-mapa" id="pie-mapa"></aside></div>${Os()}</div>`;
    let n = At(".corre");
    ((n.scrollLeft = (n.scrollWidth - n.clientWidth) / 2),
      au(),
      window.requestIdleCallback
        ? requestIdleCallback(() => Xc())
        : setTimeout(Xc, 60));
  }
  function au() {
    let i = X.butacas.size,
      t = At("#pie-mapa");
    t &&
      (t.classList.toggle("vacio", !i),
      (t.innerHTML =
        ou() +
        (i
          ? `<p class="mias"><b>${Jc().join(", ")}</b><span>${i} ${i > 1 ? "butacas" : "butaca"} \xB7 ${ln(totalB())}</span></p><a class="boton" href="#/resumen">Continuar</a>`
          : `<p class="mias"><b>Toca una butaca</b><span>Te sientas en ella y ves el escenario antes de elegirla.</span></p><button class="boton hueco" data-bt="${cu()}">Ver la mejor libre</button>`)));
  }
  var ou = () =>
    `<div class="res-p">${Hs(X.peli, "", "360px")}<h2>${Ln(X.peli)}</h2><p>${Zc()}</p><p>${Ue().nombre}, ${Ue().lugar}</p></div>`;
  function cu() {
    let i = Ue(),
      t = He(i),
      e = t.butacas.find((n) => n.id === i.mejor);
    return t.butacas
      .filter((n) => !jn.has(n.id))
      .sort(
        (n, s) =>
          Math.hypot(n.x - e.x, (n.z - e.z) * 0.8) -
          Math.hypot(s.x - e.x, (s.z - e.z) * 0.8),
      )[0].id;
  }
  var Jt = null,
    kc = "",
    Zh = !1,
    Te = null,
    Pn = null,
    Ws = !1,
    lu = Fe[0];
  function Xc() {
    let i = [X.peli.id, X.cine, X.dia, X.hora, X.sala].join();
    if (Zh) return !1;
    try {
      Jt || (Jt = new ns(At("#lienzo")));
    } catch {
      return ((Zh = !0), !1);
    }
    if (((window.__sala = Jt), kc !== i)) {
      if ((Jt.montar(Ue(), jn, !!X.peli.yt), (kc = i), X.peli.yt)) {
        let t = X.peli,
          e = () => {
            kc === i && !Jt.trailer && Jt.cartel(hu(t, e), t.tono[0]);
          };
        return (e(), !0);
      }
      (Pn ||
        (Pn = Object.assign(document.createElement("video"), {
          muted: !0,
          loop: !0,
          playsInline: !0,
        })),
        Pn.dataset.id !== (X.peli.video || X.peli.id) &&
          ((Pn.src = Kh(X.peli)), (Pn.dataset.id = X.peli.video || X.peli.id)),
        Jt.proyectar(Pn, X.peli.recorte, Oc[X.peli.video || X.peli.id]));
    }
    return !0;
  }
  var Jh = {};
  function hu(i, t) {
    let e = Jh[i.id];
    if (e?.listo) return e;
    let n =
      e ||
      (Jh[i.id] = Object.assign(document.createElement("canvas"), {
        width: 1216,
        height: 640,
        avisa: new Set(),
      }));
    if ((n.avisa.add(t), e)) return n;
    let s = n.getContext("2d"),
      r = s.createRadialGradient(608, 220, 40, 608, 320, 760);
    (r.addColorStop(0, i.tono[0]),
      r.addColorStop(1, i.tono[1]),
      (s.fillStyle = r),
      s.fillRect(0, 0, 1216, 640));
    let a = () => {
        ((n.listo = !0), n.avisa.forEach((c) => c()), n.avisa.clear());
      },
      o = new Image();
    return (
      (o.crossOrigin = "anonymous"),
      (o.onload = () => {
        if (o.naturalWidth < 400) return o.onerror();
        (s.drawImage(
          o,
          0,
          (o.naturalHeight - o.naturalWidth / 1.9) / 2,
          o.naturalWidth,
          o.naturalWidth / 1.9,
          0,
          0,
          1216,
          640,
        ),
          a());
      }),
      (o.onerror = () => {
        ((s.textAlign = "center"), (s.fillStyle = "#f5f2ee"));
        let c = 136;
        do ((c -= 4), (s.font = `700 ${c}px Archivo, sans-serif`));
        while (s.measureText(i.titulo).width > 1e3);
        let y = i.sub ? 300 : 340,
          l = [en[i.sala]?.nombre, rango(i)].filter(Boolean).join("   \xB7   ");
        (s.fillText(i.titulo, 608, y),
          i.sub &&
            ((s.font = `500 ${c * 0.5}px Archivo, sans-serif`),
            s.fillText(i.sub, 608, y + c * 0.78)),
          l &&
            ((s.font = "600 26px Archivo, sans-serif"),
            (s.fillStyle = "rgba(245,242,238,.62)"),
            s.fillText(l.toUpperCase(), 608, 540)),
          a());
      }),
      i.yt ? (o.src = ks(i, "hq720") + "?c=1") : o.onerror(),
      n
    );
  }
  var ra = 1280,
    Hc = Math.round(ra / 1.9);
  function uu(i, t) {
    if (!i.firstChild) return;
    if (!t) {
      i.style.visibility = "hidden";
      return;
    }
    let [[e, n], [s, r], [a, o], [c, l]] = t,
      h = s - a,
      d = c - a,
      u = e - s + a - c,
      f = r - o,
      g = l - o,
      _ = n - r + o - l,
      m = h * g - d * f,
      p = (u * g - d * _) / m,
      E = (h * _ - u * f) / m,
      b = [
        (s - e + p * s) / ra,
        (r - n + p * r) / ra,
        0,
        p / ra,
        (c - e + E * c) / Hc,
        (l - n + E * l) / Hc,
        0,
        E / Hc,
        0,
        0,
        1,
        0,
        e,
        n,
        0,
        1,
      ];
    ((i.style.visibility = "visible"),
      (i.style.transform = `matrix3d(${b.map((x) => x.toFixed(9)).join()})`));
  }
  function ca(i) {
    let t = At("#pantalla-yt");
    !Jt ||
      !!t.firstChild === i ||
      (i
        ? (t.replaceChildren($s(X.peli, !1)), (Jt.lucesMeta = 0.06))
        : (t.replaceChildren(), (t.style.visibility = "hidden")),
      Jt.conTrailer(i),
      pn.classList.toggle("con-trailer", i),
      !pn.hidden && Te && fu());
  }
  function Vc(i) {
    if (((Te = He(Ue()).butacas.find((e) => e.id === i)), !Te)) return;
    if (!Xc()) {
      pu(i);
      return;
    }
    let t = !pn.hidden;
    (t ||
      ((pn.hidden = !1),
      document.body.classList.add("en3d"),
      ee?.pausar(),
      history.pushState({ v3d: 1 }, ""),
      requestAnimationFrame(() => pn.classList.add("ve")),
      Jt.medir()),
      ca(!1),
      X.peli.yt
        ? (Jt.alCuadro = () => uu(At("#pantalla-yt"), Jt.esquinas()))
        : ($g(Pn), (Jt.alCuadro = (e) => Ve.oir(e))),
      Gs(),
      Jt.pintar(new Set([...X.butacas, ...(t ? [] : [i])])),
      t || ((Jt.luces = 1), (Jt.lucesMeta = 1)),
      (Kn.innerHTML = ""),
      Kn.classList.remove("lista"),
      (Jt.alSentar = () => {
        (Jt.pintar(X.butacas), (Jt.lucesMeta = 0.12), fu());
      }),
      (Jt.alMirar = () => At(".pista", Kn)?.classList.add("fuera")),
      Jt.sentar(Te));
  }
  function du(i, t) {
    let e = He(Ue()).butacas.filter(
      (s) => !jn.has(s.id) || X.butacas.has(s.id),
    );
    return (
      t
        ? e
            .filter((s) => Math.sign(s.fila - Te.fila) === t)
            .sort(
              (s, r) =>
                Math.abs(s.fila - Te.fila) * 3 +
                Math.abs(s.x - Te.x) -
                Math.abs(r.fila - Te.fila) * 3 -
                Math.abs(r.x - Te.x),
            )
        : e
            .filter((s) => s.fila === Te.fila && Math.sign(s.x - Te.x) === i)
            .sort((s, r) => Math.abs(s.x - Te.x) - Math.abs(r.x - Te.x))
    )[0];
  }
  function fu() {
    let i = Ue(),
      t = Te,
      e = Ns(i, t),
      n = X.butacas.has(t.id);
    if (At("#pantalla-yt").firstChild) {
      ((Kn.innerHTML = `<div class="compacto"><p><b>Fila ${Jn[t.fila]}, butaca ${t.num}</b><span>${zs(e.dist)} m del escenario</span></p><button class="boton hueco" data-notrailer>Cerrar video</button><button class="boton" data-elegir="${t.id}">${n ? "Quitar butaca" : `Elegir \xB7 ${ln(precioDe(t.id))}`}</button></div>`),
        requestAnimationFrame(() => Kn.classList.add("lista")));
      return;
    }
    let s = [
      ["Adelante", 0, -1],
      ["Atr\xE1s", 0, 1],
      ["Izquierda", -1, 0],
      ["Derecha", 1, 0],
    ];
    ((Kn.innerHTML = `<button class="redondo volver" data-mapa aria-label="${Ws ? "Salir de la sala" : "Volver al mapa"}">${mn("atras")}</button>
    <button class="chip luces" data-luces aria-pressed="${Jt.lucesMeta > 0.5}">${mn("luz")}<span>${Jt.lucesMeta > 0.5 ? "Apagar luces" : "Encender luces"}</span></button>
    ${X.peli.yt ? "" : Qc("chip son")}
    <p class="pista">Arrastra para mirar la sala</p>
    <div class="panel"><div class="panel-t"><div><h2>Fila ${Jn[t.fila]}, butaca ${t.num}</h2><p>${e.juicio}${zonaDe(t.id) ? `. ${zonaDe(t.id).n}` : ""}</p></div>${jg("mini", t.id)}</div>
      <dl><div><dt>al escenario</dt><dd>${zs(e.dist)} m</dd></div><div><dt>de visi\xF3n</dt><dd>${Math.round(e.ang)}\xB0</dd></div><div><dt>${e.lado}</dt><dd>${zs(e.desvio)} m</dd></div></dl>
      ${X.peli.yt ? `<button class="boton claro" data-trailer>${mn("play")}Ver el video desde aqu\xED</button>` : ""}
      <div class="mover" role="group" aria-label="Cambiar de butaca">${s.map(([r, a, o]) => `<button data-mover="${a},${o}" ${du(a, o) ? "" : "disabled"}>${r}</button>`).join("")}</div>
      <div class="panel-a">${Ws ? '<button class="boton" data-mapa>Salir de la sala</button>' : `<button class="boton hueco" data-mapa>Mapa</button><button class="boton" data-elegir="${t.id}">${n ? "Quitar butaca" : `Elegir \xB7 ${ln(precioDe(t.id))}`}</button>`}</div></div>`),
      requestAnimationFrame(() => Kn.classList.add("lista")));
  }
  function Xs(i = !0) {
    pn.hidden ||
      (ca(!1),
      pn.classList.remove("ve"),
      document.body.classList.remove("en3d"),
      setTimeout(
        () => {
          ((pn.hidden = !0), Jt?.parar(), Jt && (Jt.pos = null), Pn?.pause());
        },
        jc ? 0 : 320,
      ),
      i && history.state?.v3d && history.back(),
      Gs(),
      Ws
        ? ((Ws = !1), ha(lu), nl())
        : (mu(),
          (Te && At(`.plano [data-bt="${Te.id}"]`))?.focus({
            preventScroll: !0,
          })));
  }
  function pu(i) {
    (X.butacas.has(i)
      ? X.butacas.delete(i)
      : X.butacas.size < 10 && X.butacas.add(i),
      mu());
  }
  function mu() {
    (Qn(".plano .bt").forEach((i) =>
      i.setAttribute("aria-pressed", X.butacas.has(i.dataset.bt)),
    ),
      au());
  }
  var gu = () => as.reduce((i, t) => i + (X.extras[t.id] || 0) * t.precio, 0);
  function t_() {
    (ua(X.peli, "tenue"),
      (De.innerHTML = `<div class="pagina cara"><div><a class="volver-t" href="#/butacas">${mn("atras")}Butacas</a><h1>Revisa tu reserva</h1><p class="bajada">As\xED terminar\xEDa la compra. En este concepto no se cobra ni se piden datos.</p>
    <ul class="dulces">${Jc()
      .map(
        (i) =>
          `<li><span class="ti">${mn("ok")}</span><div><b>Butaca ${i}</b><span>${zonaDe(i)?.n || Ue().nombre}</span><em>${ln(precioDe(i))}</em></div></li>`,
      )
      .join("")}</ul></div>
    <div class="lado"><aside class="resumen" id="resumen"></aside></div>${Os()}</div>`),
      _u());
  }
  function _u() {
    At("#resumen").innerHTML =
      `${ou()}<dl><div><dt>Butacas</dt><dd>${Jc().join(", ")}</dd></div><div class="tot"><dt>Total</dt><dd>${ln(totalB())}</dd></div></dl>
    <button class="boton" data-confirmar>Ver comprobante de muestra</button><p class="letra">No se cobra ni se piden datos. Montos en d\xF3lares de referencia.</p>`;
  }
  function e_() {
    ((Ge.className = "boleto"),
      (Ge.innerHTML = `<div class="bol-img">${Hs(X.peli, "ancha", "430px")}<span class="sin-valor">Muestra sin validez</span></div><div class="bol-c"><h2>${Ln(X.peli)}</h2>
    <dl><div><dt>Cu\xE1ndo</dt><dd>${Zc()}</dd></div><div><dt>D\xF3nde</dt><dd>${Ue().nombre}, ${Ue().lugar}</dd></div><div><dt>Butacas</dt><dd>${Jc().join(", ")}</dd></div><div><dt>Total</dt><dd>${ln(totalB())}</dd></div></dl>
    <p>As\xED se ver\xEDa el final de la compra. Esto es un concepto de Qiu Agency: no es una entrada y no se cobr\xF3 nada.</p><button class="boton" data-fin>Volver a la cartelera</button></div>`),
      Ge.showModal());
  }
  Ge.addEventListener("close", () => {
    Ge.innerHTML = "";
  });
  Ge.addEventListener("click", (i) => {
    i.target === Ge && Ge.close();
  });
  var xi = "";
  function nl() {
    let [, i = "", t] = location.hash.split("/");
    if (t) {
      let r = Fe.find((a) => a.id === t);
      r && r !== X.peli && ha(r);
    }
    if (
      (i === "butacas" && !X.hora) ||
      (i === "resumen" && !X.butacas.size)
    ) {
      location.replace("#/" + (X.hora ? "butacas" : ""));
      return;
    }
    let e = { funcion: el, butacas: Qg, resumen: t_ }[i],
      n = xi !== location.hash;
    if (!e) {
      let r = !At(".inicio", De);
      if (((document.body.dataset.vista = "inicio"), Kg(), r || n)) {
        let a = ["cartelera", "salas", "promociones"].includes(i) ? i : "";
        r && !a && is
          ? (scrollTo(0, is), ee && (ee.y = is))
          : ee
            ? ee.ir(a, !r)
            : At(
                a === "cartelera"
                  ? ".a-cine"
                  : a === "salas"
                    ? ".a-sala"
                    : a
                      ? ".a-promos"
                      : ".a-entrada",
              ).scrollIntoView();
      }
      ((xi = location.hash), Gs());
      return;
    }
    (ee?.cerrar(), e());
    let s = ["funcion", "butacas", "resumen"].indexOf(i);
    ((At("#pasos").innerHTML = [
      ["Funci\xF3n", `#/funcion/${X.peli.id}`],
      ["Butacas", "#/butacas"],
      ["Resumen", "#/resumen"],
    ]
      .map(
        ([r, a], o) =>
          `<li ${o === s ? 'aria-current="step"' : ""} class="${o < s ? "hecho" : ""}"><i>${o < s ? mn("ok") : o + 1}</i>${o < s ? `<a href="${a}">${r}</a>` : `<span>${r}</span>`}</li>`,
      )
      .join("")),
      (document.body.dataset.vista = i),
      xi !== location.hash &&
        (scrollTo(0, 0),
        xi && De.focus({ preventScroll: !0 }),
        De.classList.remove("entra"),
        De.offsetWidth,
        De.classList.add("entra")),
      (xi = location.hash),
      Gs());
  }
  addEventListener("hashchange", () => {
    ((At("#sobre").hidden = !0),
      document.body.classList.remove("apunta"),
      Ge.open && Ge.close(),
      Xs(!1),
      nl());
  });
  addEventListener("popstate", () => {
    !pn.hidden && !history.state?.v3d && Xs(!1);
  });
  addEventListener("keydown", (i) => {
    i.key === "Escape" && !pn.hidden && !Ge.open && Xs();
  });
  var xu = (i) => {
    ((X.cine = i),
      Qn("[data-sel=cine]").forEach((t) => {
        t.value = i;
      }),
      oa(),
      (X.hora = null),
      document.body.dataset.vista === "funcion" && el());
  };
  document.addEventListener("change", (i) => {
    let t = i.target.dataset?.sel,
      e = i.target.value;
    t === "cine"
      ? (xu(e),
        document.body.dataset.vista === "funcion" &&
          At("[data-sel=cine]").focus())
      : t === "peli"
        ? Wc(Fe.find((n) => n.id === e))
        : t === "dia" && (X.dia = +e);
  });
  document.addEventListener("submit", (i) => {
    i.target.id === "reserva" &&
      (i.preventDefault(),
      (is = scrollY),
      (location.hash = `#/funcion/${X.peli.id}`));
  });
  document.addEventListener("click", (i) => {
    let t = (s) => i.target.closest(`[data-${s}]`),
      e;
    if (
      (i.target.closest('a[href^="#/funcion"],[data-promo]') &&
        At(".inicio", De) &&
        (is = scrollY),
      (e = t("ir")))
    )
      ((is = 0),
        ee?.activa
          ? (history.replaceState(null, "", "#/"), (xi = "#/"), ee.ir(""))
          : (location.hash = e.dataset.ir));
    else if ((e = t("peli"))) Wc(Fe.find((s) => s.id === e.dataset.peli));
    else if ((e = t("pasa")))
      Wc(Fe[(Fe.indexOf(X.peli) + +e.dataset.pasa + Fe.length) % Fe.length]);
    else if ((e = t("baja")))
      ee
        ? ee.ir(e.dataset.baja)
        : At(
            ["salas", "ribas", "trasnocho"].includes(e.dataset.baja)
              ? ".a-sala"
              : ".a-cine",
          ).scrollIntoView();
    else if ((e = t("nav")) && ee?.activa) {
      i.preventDefault();
      let s = e.getAttribute("href");
      (history.replaceState(null, "", s), (xi = s), ee.ir(e.dataset.nav));
    } else if (t("sonido")) qg();
    else if (t("trailer")) ca(!0);
    else if (t("notrailer")) ca(!1);
    else if ((e = t("dia")))
      ((X.dia = +e.dataset.dia), el(), At(`[data-dia="${X.dia}"]`).focus());
    else if ((e = t("hora"))) {
      let [s, r] = e.dataset.hora.split("|");
      ((s !== X.sala || r !== X.hora) && oa(),
        (X.sala = s),
        (X.hora = r),
        (location.hash = "#/butacas"));
    } else if ((e = t("cine"))) xu(e.dataset.cine);
    else if ((e = t("bt"))) Vc(e.dataset.bt);
    else if (t("mapa")) Xs();
    else if (t("luces")) {
      Jt.lucesMeta = Jt.lucesMeta > 0.5 ? 0.12 : 1;
      let s = Jt.lucesMeta > 0.5,
        r = At(".luces", Kn);
      (r.setAttribute("aria-pressed", s),
        (At("span", r).textContent = s ? "Apagar luces" : "Encender luces"));
    } else if ((e = t("mover"))) {
      let s = du(...e.dataset.mover.split(",").map(Number));
      s && Vc(s.id);
    } else if ((e = t("elegir"))) (pu(e.dataset.elegir), Xs());
    else if ((e = t("x"))) {
      let [s, r] = e.dataset.x.split(",");
      ((X.extras[s] = Math.max(0, Math.min(9, (X.extras[s] || 0) + +r))),
        (At("output", e.parentElement).textContent = X.extras[s]),
        _u());
    } else if (t("confirmar")) e_();
    else if (t("fin"))
      (oa(), (X.hora = null), Ge.close(), (location.hash = "#/cartelera"));
    else if (t("cerrar")) Ge.close();
    else if ((e = t("promo")))
      ((X.dia = hn.findIndex(
        (s) => Mi[s.getDay()]?.nombre === e.dataset.promo,
      )),
        (location.hash = `#/funcion/${X.peli.id}`));
    else if ((e = t("paseo"))) {
      ((Ws = !0), (lu = X.peli));
      let s = e.dataset.paseo;
      (ha(pa.find((r) => r.id === en[s].corto)),
        (X.sala = s),
        (X.hora = "paseo"),
        (jn = Kc()),
        Vc(cu()),
        (X.hora = null));
    } else
      ee?.activa &&
        !document.body.classList.contains("en3d") &&
        !i.target.closest("a,button,select,label,form,dialog,header") &&
        ee.clic(i.clientX, i.clientY);
  });
  nl();
})();
