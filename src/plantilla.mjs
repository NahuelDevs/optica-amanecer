import { CONFIG, TIENDAS } from "./datos.mjs";
import { base, esc, wa } from "./comun.mjs";

const ICONOS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-buscar" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></symbol>
<symbol id="i-bolsa" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-mas" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-izq" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></symbol>
<symbol id="i-der" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
<symbol id="i-filtro" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></symbol>
<symbol id="i-wa" viewBox="0 0 24 24"><path style="fill:currentColor;stroke:none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></symbol>
</svg>`;

export function pagina({ titulo, desc, ruta, cuerpo, clase = "", og = "img/og.jpg", ld = "", v, sitio, indexar, precarga = "" }) {
  const B = base(), marca = (b, t = b) => `<a href="${B}tienda/?marca=${encodeURIComponent(b)}">${t}</a>`;
  return `<!doctype html>
<html lang="es-UY" data-base="${B}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#100c32">
${indexar ? "" : '<meta name="robots" content="noindex,nofollow">\n'}<link rel="canonical" href="${sitio}${ruta}">
<meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${sitio}${og}"><meta property="og:type" content="website"><meta property="og:locale" content="es_UY"><meta property="og:site_name" content="Óptica Amanecer">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${B}img/icono.svg" type="image/svg+xml">
<link rel="preload" href="${B}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${B}fonts/anybody.woff2" as="font" type="font/woff2" crossorigin>
${precarga}<link rel="stylesheet" href="${B}app.css?v=${v}">
<script type="module" src="${B}js/app.mjs?v=${v}"></script>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : ""}
</head>
<body class="${clase}">
<a class="saltar" href="#contenido">Ir al contenido</a>
${ICONOS}
<p class="aviso"><a href="${B}ayuda/envios/"><b>Envío gratis</b> a todo el Uruguay</a><button type="button" data-cupon><b>${CONFIG.cupon.pct}% menos</b> en tu primera compra: ${CONFIG.cupon.codigo}</button></p>
<header class="nav${clase === "p-inicio" ? " sobre" : ""}" data-nav>
  <button class="ib solo-m" type="button" data-abrir="menu" aria-label="Menú"><svg><use href="#i-menu"/></svg></button>
  <a class="logo" href="${B}" aria-label="Óptica Amanecer, inicio"></a>
  <nav class="nav-l" aria-label="Principal">
    <a class="temp" href="${B}tienda/?hasta=6000" data-desde="${CONFIG.navidad.desde}" data-hasta="${CONFIG.navidad.hasta}">Regalos</a><a href="${B}tienda/receta/">Receta</a><a href="${B}tienda/sol/">Sol</a>${marca("Ray-Ban")}${marca("Guess")}${marca("Agostina Italy", "Agostina")}<a href="${B}#tu-cara">Encontrá tu forma</a><a href="${B}#sucursales">Sucursales</a>
  </nav>
  <div class="nav-a"><button class="ib" type="button" data-abrir="buscar" aria-label="Buscar"><svg><use href="#i-buscar"/></svg></button><button class="ib" type="button" data-abrir="carrito" aria-label="Abrir carrito"><svg><use href="#i-bolsa"/></svg><b class="nav-n" data-cant hidden>0</b></button></div>
</header>
<main id="contenido" tabindex="-1">
${cuerpo}
</main>
<footer class="pie">
  <div class="pie-g">
    <div><h2>Comprar</h2><a href="${B}tienda/receta/">Lentes de receta</a><a href="${B}tienda/sol/">Lentes de sol</a>${marca("Ray-Ban")}${marca("Guess")}${marca("Agostina Italy")}</div>
    <div><h2>Ayuda</h2><a href="${B}ayuda/medidas/">Qué talle te queda</a><a href="${B}ayuda/envios/">Envíos y retiro</a><a href="${B}ayuda/cambios/">Cambios y devoluciones</a><a href="${B}ayuda/garantia/">Garantía</a></div>
    <div><h2>Hablemos</h2><a href="${wa("Hola, vengo de la web.")}" target="_blank" rel="noopener">WhatsApp 093 472 806</a><a href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram</a>${TIENDAS.map(t => `<span>${t.a}</span>`).join("")}</div>
  </div>
  <div class="pie-sol" aria-hidden="true"><i></i><span>amanecer</span></div>
  <p class="pie-l"><a href="${B}ayuda/terminos/">Términos</a><a href="${B}ayuda/privacidad/">Privacidad</a><span>Las fotos con modelos son ilustrativas. Los lentes a la venta son los que ves en la tienda.</span></p>
</footer>

<dialog class="hoja izq" id="menu" aria-label="Menú"><div class="hoja-h"><b>Menú</b><button class="ib" data-cerrar aria-label="Cerrar"><svg><use href="#i-x"/></svg></button></div>
  <nav class="menu-l"><a href="${B}tienda/receta/">Receta</a><a href="${B}tienda/sol/">Sol</a><a href="${B}tienda/">Toda la tienda</a></nav>
  <nav class="menu-c">${marca("Ray-Ban")}${marca("Guess")}${marca("Agostina Italy")}<a href="${B}#tu-cara" data-cerrar>Encontrá tu forma</a><a href="${B}#receta" data-cerrar>Cómo comprar con receta</a><a href="${B}#sucursales" data-cerrar>Sucursales</a><a href="${wa("Hola, vengo de la web.")}" target="_blank" rel="noopener">Escribinos por WhatsApp</a></nav></dialog>
<dialog class="hoja" id="carrito" aria-label="Tu carrito"><div class="hoja-h"><b>Tu carrito</b><button class="ib" data-cerrar aria-label="Cerrar"><svg><use href="#i-x"/></svg></button></div><div class="car" data-carrito></div></dialog>
<dialog class="buscar" id="buscar" aria-label="Buscar"><form method="dialog" class="bus-f"><svg><use href="#i-buscar"/></svg><input type="search" data-q placeholder="Marca, forma o color" aria-label="Buscar lentes" autocomplete="off" autofocus><button class="ib" data-cerrar type="button" aria-label="Cerrar"><svg><use href="#i-x"/></svg></button></form><div class="bus-r" data-resultados></div></dialog>
<p class="toast" role="status" aria-live="polite" data-toast></p>
</body>
</html>`;
}
