// Todo lo que cambia seguido vive acá. Después de editar: node build.mjs
// Datos tomados de la web actual (opticaamanecer.uy). "A CONFIRMAR" = la óptica todavía no lo cerró.
export const CONFIG = {
  wa: "59893472806",                 // único WhatsApp para la web
  instagram: "https://www.instagram.com/opticaamaneceruy/",
  cuotas: 12,
  diasReceta: [2, 5],
  diasSol: [1, 3],                   // A CONFIRMAR
  garantiaMeses: 12,
  cambiosDias: 5,
  cupon: { codigo: "BIENVENIDO15", pct: 15 },
  resenas: { nota: "4,6", total: 17 },
  // Navidad: el bloque de regalos aparece solo entre estas fechas
  navidad: { desde: "2026-12-01", hasta: "2027-01-06" },
  // En estos dominios se intenta primero el checkout de Shopify (/api/shopify-checkout, ya existe en el servidor).
  // En cualquier otro (GitHub Pages, local) el pedido sale por WhatsApp.
  dominiosTienda: ["opticaamanecer.uy", "www.opticaamanecer.uy"],
  // Medición: solo se carga en esos mismos dominios, para no ensuciar los datos con la versión de prueba
  ga4: "G-2Y8271LFX7",
  metaPixel: "1364505709036408",
};
export const TIENDAS = [
  { id: "pouey", n: "Pouey", a: "Dr. Enrique Pouey 617, Las Piedras", img: "equipo-local", w: 515, h: 680, alt: "Óptico de Amanecer mostrando armazones en el local" },
  { id: "lavalleja", n: "Lavalleja", a: "Juan A. Lavalleja 614, Las Piedras", img: "cliente-local", w: 915, h: 515, alt: "Probando lentes de sol frente a la pared de armazones" },
];
export const RESENAS = [ // textuales de Google Maps
  { n: "B. A.", t: "La verdad que una excelente atención, la muchacha que atiende me asesoró a la perfección en cada detalle, excelente el trato con el público y muy buena calidad en los productos" },
  { n: "M. G.", t: "Destaco la atención, super amorosa la chica y me asesoró super bien ya que estaba bastante indecisa con el modelo, sin dudas volveré!!" },
  { n: "H. V.", t: "Excelente atención y excelente asesoramiento de la señorita que atiende y se entiende su excelente conocimiento para poder guiarnos. Super recomendable!! Amabilidad y calidad yendo de la mano." },
  { n: "A. A.", t: "Excelente atención, muy amable la muchacha que atiende. Una gran variedad de productos y buena calidad, muy conforme con mi compra!" },
];
// Precios de cristales: confirmados por la óptica el 15/12/2026
export const USO = [
  { k: "solo", t: "Solo el armazón", d: "Sin cristales, o le ponés los tuyos", p: 0 },
  { k: "mono", t: "Monofocal con antirreflejo", d: "Para ver de lejos o de cerca", p: 2900 },
  { k: "multi", t: "Multifocal", d: "Lejos y cerca en el mismo cristal", p: 9900 },
  { k: "ase", t: "No sé, asesórenme", d: "Lo vemos por WhatsApp antes de cobrarte los cristales", p: 0 },
];
export const EXTRA = [
  { k: "azul", t: "Filtro de luz azul", p: 1500 },
  { k: "foto", t: "Fotocromático", p: 3500 },
  { k: "color", t: "Solar con tu graduación", p: 2500 },
];
export const RX = [
  { k: "despues", t: "La mando por WhatsApp", d: "Una foto alcanza. Un óptico la revisa antes de armar" },
  { k: "local", t: "La tienen en la óptica", d: "La buscamos en la sucursal" },
  { k: "chequeo", t: "Necesito un control visual", d: "Lo coordinamos antes de armar" },
];
export const TINTES = [["Gris", "#6f747c"], ["Marrón", "#9a6f4a"], ["Verde", "#6f8f78"], ["Azul", "#6f8fc0"], ["Rosa", "#d98aa8"], ["Amarillo", "#e8c34a"]];
export const FORMAS = { rectangular: "Rectangular", cuadrado: "Cuadrado", redondo: "Redondo", cateye: "Cat eye", aviador: "Aviador", mariposa: "Mariposa", clubmaster: "Clubmaster", wayfarer: "Wayfarer" };
export const CARAS = {
  ovalada: { t: "Ovalada", d: "Le queda casi todo. Aprovechá para animarte a algo distinto.", fx: ["cateye", "aviador", "clubmaster", "cuadrado", "rectangular", "wayfarer", "mariposa"], path: "M60 12C88 12 104 40 104 72c0 34-20 62-44 62S16 106 16 72C16 40 32 12 60 12Z" },
  redonda: { t: "Redonda", d: "Los armazones rectos y con ángulos alargan la cara y marcan las facciones.", fx: ["rectangular", "cuadrado", "wayfarer", "clubmaster"], path: "M60 16c27 0 46 22 46 54s-19 58-46 58-46-26-46-58 19-54 46-54Z" },
  cuadrada: { t: "Cuadrada", d: "Las formas redondas, aviador o cat eye suavizan la mandíbula marcada.", fx: ["redondo", "cateye", "aviador", "mariposa"], path: "M22 26c0-8 8-14 18-14h40c10 0 18 6 18 14v68c0 16-14 34-38 34S22 110 22 94V26Z" },
  corazon: { t: "Corazón", d: "Frente ancha y mentón fino: equilibran los aviadores, los redondos y los marcos finos abajo.", fx: ["aviador", "redondo", "clubmaster", "rectangular"], path: "M16 30c0-12 14-18 44-18s44 6 44 18c0 34-22 98-44 98S16 64 16 30Z" },
  alargada: { t: "Alargada", d: "Los marcos altos y anchos acortan visualmente la cara.", fx: ["cuadrado", "aviador", "redondo", "wayfarer"], path: "M60 6c22 0 36 22 36 52v30c0 28-16 44-36 44S24 116 24 88V58C24 28 38 6 60 6Z" },
};
export const COLORES = [["negro", "#151515", /negro/], ["carey y marrón", "#7a4a24", /carey|havana|habano|marr[oó]n|turtledove|[aá]mbar/], ["dorado", "#c9a43a", /dorado/], ["rosa", "#e9a6ae", /rosa/], ["rojo y bordó", "#9b1b30", /rojo|bord[oó]/], ["azul", "#1f4fa8", /azul/], ["gris y metal", "#8a8f98", /gris|metal/], ["transparente", "#dfe9ee", /transparente|transl[uú]cido/], ["violeta", "#8a5fa8", /violeta/], ["naranja", "#e07b1a", /naranja/], ["beige", "#d8c3a0", /beige/]];
// Estos modelos tienen foto y ficha, pero todavía no están cargados en Shopify: no se pueden cobrar y no se muestran.
// Cuando la óptica los dé de alta, dejá [null, null] y volvé a correr el build.
export const SIN_CARGAR = [20041, 20083];
export const TOPES = [4000, 6000, 7000, 9000];   // filtro de precio de la tienda
export const REGALOS = [                          // tope, foto que lo ilustra, color
  { tope: 4000, id: 20028, c: "#c5b6ff" }, { tope: 6000, id: 20019, c: "#ffa9c6" }, { tope: 9000, id: 20026, c: "#ffa183" }, { marca: "Ray-Ban", id: 20011, c: "#ffbe4d" },
];
export const ASESOR = {
  uso: [["receta", "Receta, todo el día"], ["compu", "Receta, para la compu"], ["sol", "Sol"]],
  tope: [[7000, "Hasta $7.000"], [9000, "Hasta $9.000"], [0, "Me da igual"]],
};
export const FAQ = [
  ["¿Cuánto demora en llegar?", "Con receta, los armamos en 2 a 5 días hábiles desde que recibimos tu receta. Los de sol y los armazones solos salen en 1 a 3 días hábiles. Después se suma el viaje hasta tu zona."],
  ["¿Cuánto sale el envío?", "Es gratis a todo el Uruguay, sin monto mínimo. También podés retirar sin costo en Pouey 617 o Lavalleja 614, Las Piedras."],
  ["¿Cómo mando mi receta?", "Hacés el pedido y nos mandás una foto de la receta por WhatsApp. Un óptico la revisa antes de armar. Si algo no cierra, te escribimos."],
  ["¿Cómo puedo pagar?", "Tarjeta, Mercado Pago o transferencia, hasta en 12 cuotas sin interés. En la sucursal también efectivo, BPS, FSC y FSM."],
  ["¿Son originales?", "Sí. Ray-Ban y Guess son 100% originales y todos los armazones tienen 12 meses de garantía por fallas de fabricación."],
  ["¿Y si no me gustan?", "Los armazones y lentes de sol sin uso se cambian o devuelven dentro de los 5 días de recibidos. Los cristales con receta se fabrican a medida y no tienen cambio, salvo falla de fabricación o error nuestro."],
];
