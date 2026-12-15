import { CONFIG, USO, EXTRA, RX, TINTES, FORMAS, CARAS, COLORES, TIENDAS, TOPES } from "./datos.mjs";
import { base, money, cuota, esc, cap, tarjeta, foto, nombre, completo, codigo, colorCorto, punto, tinte, colores, hermanos, carasDe, wa, url } from "./comun.mjs";

const LINEAS = {
  "": { t: "Toda la tienda", i: "sonrisa", p: "Armazones de receta y lentes de sol originales, con envío gratis a todo el Uruguay." },
  receta: { t: "Receta", i: "armado", p: "El precio es del armazón. Los cristales los elegís en el paso siguiente, desde $2.900 con antirreflejo." },
  sol: { t: "Sol", i: "perfil", p: "Salen en 1 a 3 días hábiles, con envío gratis a todo el Uruguay." },
};
export function tienda(P, cat) {
  const B = base(), L = LINEAS[cat], l = P.filter(x => !cat || x.c === cat).sort((a, b) => (a.top || 99) - (b.top || 99));
  const formas = Object.keys(FORMAS).filter(f => l.some(x => x.s === f)), marcas = [...new Set(l.map(x => x.b))].sort((a, b) => a === "Ray-Ban" ? -1 : b === "Ray-Ban" ? 1 : b.localeCompare(a));
  const ej = { rectangular: 20004, cuadrado: 20034, redondo: 20003, cateye: 20026, aviador: 20011, mariposa: 20021, clubmaster: 20014, wayfarer: 20016 };
  const radio = (n, v, t, extra = "") => `<label class="op"><input type="radio" name="${n}" value="${esc(v)}"${v ? "" : " checked"}><span>${extra}${t}</span></label>`;
  const nota = cat === "sol"
    ? `<a class="nota" href="${B}p/20014/"><img src="${B}img/campana/clubmaster.webp" alt="Ray-Ban Clubmaster sobre la arena, junto al mar" width="1225" height="760" loading="lazy"></a>`
    : `<a class="nota con-t" href="${B}ayuda/medidas/"><img src="${B}img/campana/${cat ? "receta" : "armado"}.webp" alt="" width="1300" height="1950" loading="lazy"><span><b>¿Qué talle te queda?</b>Está escrito en la varilla de tus lentes de ahora. Te mostramos dónde.</span></a>`;
  const cards = l.map(x => tarjeta(x, P, { h: "h2" })); cards.splice(Math.min(8, cards.length), 0, nota);
  return `<section class="cat-h ${cat || "todo"}"><div><h1>${L.t}</h1><p>${L.p}</p></div><img src="${B}img/campana/${L.i}.webp" alt="" width="1300" height="1560" fetchpriority="high"></section>
<form class="filtros" data-filtros aria-label="Filtros">
  <div class="fi-b"><nav class="fi-c" aria-label="Categoría">${[["", "Todo"], ["receta", "Receta"], ["sol", "Sol"]].map(([k, t]) => `<a href="${B}tienda/${k ? k + "/" : ""}"${k === cat ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    <p class="fi-n" data-cuantos role="status">${l.length} modelos</p>
    <label class="fi-o"><span>Ordenar</span><select name="orden"><option value="">Más elegidos</option><option value="menor">Menor precio</option><option value="mayor">Mayor precio</option></select></label>
    <button class="btn chico" type="button" data-panel aria-expanded="false" aria-controls="panel"><svg><use href="#i-filtro"/></svg>Filtrar<b data-nf hidden></b></button></div>
  <div class="fi-f" role="radiogroup" aria-label="Forma"><label class="fo"><input type="radio" name="forma" value="" checked><span><i>Todas</i>Las formas</span></label>${formas.map(f => { const x = P.find(y => y.id === ej[f]) || l.find(y => y.s === f); return `<label class="fo"><input type="radio" name="forma" value="${f}"><span><img src="${foto(x, 0, 1)}" alt="" width="560" height="420">${FORMAS[f]}</span></label>` }).join("")}</div>
  <div class="fi-p" id="panel" data-panel-c hidden>
    <fieldset><legend>Marca</legend>${radio("marca", "", "Todas")}${marcas.map(m => radio("marca", m, m)).join("")}</fieldset>
    <fieldset><legend>Precio</legend>${radio("hasta", "", "Cualquiera")}${TOPES.filter(t => l.some(x => x.p <= t) && l.some(x => x.p > t)).map(t => radio("hasta", t, "Hasta " + money(t))).join("")}</fieldset>
    <fieldset><legend>Color</legend>${radio("color", "", "Todos")}${COLORES.filter(([k]) => l.some(x => colores(x).includes(k))).map(([k, h]) => radio("color", k, cap(k), `<i style="--c:${h}"></i>`)).join("")}</fieldset>
    <fieldset><legend>Forma de tu cara</legend>${radio("cara", "", "Todas")}${Object.entries(CARAS).map(([k, c]) => radio("cara", k, c.t)).join("")}</fieldset>
    <p class="fi-x"><button class="lk" type="reset">Limpiar filtros</button><button class="btn pri chico" type="button" data-panel>Ver resultados</button></p>
  </div>
</form>
<div class="grilla g4" data-grilla>${cards.join("\n")}</div>
<div class="vacio" data-vacio hidden><h2 class="t">No hay ninguno con todo eso</h2><p>Sacá algún filtro, o contanos qué buscás y te decimos si lo tenemos en el local.</p><button class="btn pri" type="button" data-limpiar>Limpiar filtros</button><a class="btn" href="${wa("Hola, vengo de la web. Estoy buscando unos lentes que no encuentro.")}" target="_blank" rel="noopener">Preguntar por WhatsApp</a></div>`;
}

export function ficha(x, P) {
  const B = base(), rx = x.c === "receta", H = hermanos(x, P), caras = carasDe(x).map(([, c]) => c.t.toLowerCase());
  const vistas = ["de frente", "otra vista", "de costado", "detalle"];
  const rel = P.filter(y => y.id !== x.id && y.c === x.c).sort((a, b) => (b.s === x.s) - (a.s === x.s) || (b.b === x.b) - (a.b === x.b)).slice(0, 4);
  const op = (n, k, t, d, p, on) => `<label class="paso-o"><input type="radio" name="${n}" value="${k}"${on ? " checked" : ""}><span><b>${t}</b><small>${d}</small>${p === undefined ? "" : `<em>${p ? "+" + money(p) : "Sin costo"}</em>`}</span></label>`;
  return `<nav class="migas" aria-label="Estás en"><a href="${B}">Inicio</a><a href="${B}tienda/${x.c}/">${rx ? "Receta" : "Sol"}</a><a href="${B}tienda/?marca=${encodeURIComponent(x.b)}">${x.b}</a></nav>
<div class="ficha" data-ficha="${x.id}" style="--f:${tinte(x)}">
  <div class="fotos ${x.c}"><button class="foto-g" type="button" data-zoom aria-label="Ampliar foto"><img data-foto src="${foto(x)}" alt="${esc(`${completo(x)}, ${colorCorto(x)}`)}" width="1200" height="900" fetchpriority="high"></button>
    ${x.g.length > 1 ? `<div class="minis">${x.g.map((g, j) => `<button type="button" data-mini="${foto(x, j)}" aria-label="Foto ${vistas[j] || j + 1}" aria-pressed="${!j}"><img src="${foto(x, j, 1)}" alt="" width="560" height="420"></button>`).join("")}</div>` : ""}</div>
  <form class="compra" data-compra>
    <p class="co-m"><a href="${B}tienda/?marca=${encodeURIComponent(x.b)}">${x.b}</a> ${codigo(x)}</p>
    <h1 class="t">${esc(cap(nombre(x)))}</h1>
    <p class="co-p"><b data-precio>${money(x.p)}</b><span data-que>${rx ? "solo el armazón" : ""}</span></p><p class="co-q">${CONFIG.cuotas} cuotas sin interés de <b data-cuota>${cuota(x.p)}</b></p>
    ${H.length > 1 ? `<div class="co-c"><span>Color: ${esc(colorCorto(x))}</span><p>${H.map(y => `<a href="${url(y)}" style="--f:${tinte(y)}" aria-label="${esc(colorCorto(y))}"${y.id === x.id ? ' aria-current="true"' : ""}><img src="${foto(y, 0, 1)}" alt="" width="560" height="420"></a>`).join("")}</p></div>` : `<p class="co-col"><i style="--c:${punto(x)}"></i>${esc(cap(x.col))}</p>`}
    ${rx ? `<fieldset><legend>Cristales</legend>${USO.map(u => op("uso", u.k, u.t, u.d, u.p, u.k === "solo")).join("")}</fieldset>
    <fieldset data-extras hidden><legend>Sumale</legend>${EXTRA.map(e => `<label class="ex"><input type="checkbox" name="ex" value="${e.k}"><span>${e.t} <em>+${money(e.p)}</em></span></label>`).join("")}<div class="tintes" data-tintes hidden>${TINTES.map(([n, c], i) => `<label title="${n}"><input type="radio" name="tinte" value="${n}"${i ? "" : " checked"}><i style="--c:${c}"></i><span class="vh">${n}</span></label>`).join("")}</div></fieldset>
    <fieldset data-rx hidden><legend>Tu receta</legend>${RX.map((r, i) => op("rx", r.k, r.t, r.d, undefined, !i)).join("")}</fieldset>` : ""}
    <button class="btn pri ancho" type="submit">Agregar al carrito <b data-total>${money(x.p)}</b></button>
    <a class="btn ancho" href="${wa(`Hola! Me interesa el ${completo(x)} ${codigo(x)} (código AM-${x.id}) que vi en la web`)}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Consultar por este modelo</a>
    <ul class="co-l"><li>Envío gratis a todo el Uruguay, o retiro en Las Piedras</li><li data-plazo>Sale en ${CONFIG.diasSol[0]} a ${CONFIG.diasSol[1]} días hábiles</li><li>${CONFIG.garantiaMeses} meses de garantía y ${CONFIG.cambiosDias} días para cambiarlo sin uso</li></ul>
    <details open><summary>Sobre el modelo</summary><p>${esc(x.d)}</p><dl><div><dt>Forma</dt><dd>${FORMAS[x.s]}</dd></div><div><dt>Color</dt><dd>${esc(cap(x.col))}</dd></div><div><dt>Código</dt><dd>AM-${x.id}</dd></div>${caras.length ? `<div><dt>Le queda bien a caras</dt><dd>${cap(caras.join(", "))}</dd></div>` : ""}</dl></details>
    ${rx ? `<details><summary>Cómo funciona con receta</summary><p>Hacés el pedido y nos mandás la receta por WhatsApp, con una foto. Un óptico la revisa y ahí empieza el armado. El estuche y el paño van incluidos con los cristales.</p><p>Si tu graduación es alta puede necesitar un cristal de alto índice, que tiene un costo aparte. Te avisamos antes de armarla. Para multifocales tomamos unas medidas con el armazón puesto, en la sucursal o por WhatsApp.</p></details>` : ""}
    <details><summary>¿Es mi talle?</summary><p>Mirá los números en la varilla de tus lentes actuales, algo como 52□18 140, y mandánoslos: te decimos si este te queda. <a href="${B}ayuda/medidas/">Cómo medirte</a></p></details>
  </form>
</div>
<section class="sec" aria-labelledby="h-rel"><div class="sec-h"><h2 class="t" id="h-rel">Parecidos a este</h2><a class="lk" href="${B}tienda/${x.c}/?forma=${x.s}">Ver más de esta forma</a></div><div class="grilla g4">${rel.map(y => tarjeta(y, P)).join("")}</div></section>
<div class="barra" data-barra><span><b data-total>${money(x.p)}</b><small>${CONFIG.cuotas} x <i data-cuota>${cuota(x.p)}</i></small></span><button class="btn pri" type="button" data-enviar>Agregar al carrito</button></div>
<dialog class="zoom" id="zoom" aria-label="Foto ampliada"><button class="ib" data-cerrar aria-label="Cerrar"><svg><use href="#i-x"/></svg></button><img alt=""></dialog>`;
}

export const pedido = () => `<div class="pedido"><h1 class="t">Tu pedido</h1><div class="ped-g">
<form data-pedido novalidate>
  <fieldset><legend>Tus datos</legend><label>Nombre y apellido<input name="nombre" required autocomplete="name"></label><label>Celular<input name="cel" required inputmode="tel" autocomplete="tel" placeholder="09X XXX XXX"></label></fieldset>
  <fieldset><legend>Entrega</legend><label class="paso-o"><input type="radio" name="entrega" value="envio" checked><span><b>Envío a domicilio</b><small>Gratis a todo el Uruguay</small></span></label>${TIENDAS.map(t => `<label class="paso-o"><input type="radio" name="entrega" value="${t.id}"><span><b>Retiro en ${t.n}</b><small>${t.a}</small></span></label>`).join("")}
    <div data-dir><label>Dirección<input name="dir" autocomplete="street-address"></label><label>Ciudad y departamento<input name="ciudad" autocomplete="address-level2"></label></div></fieldset>
  <fieldset><legend>Cómo querés pagar</legend>${[["Tarjeta o Mercado Pago", `Hasta ${CONFIG.cuotas} cuotas sin interés. Te mandamos el link de pago`], ["Transferencia bancaria", "Te pasamos los datos de la cuenta"], ["BPS, FSC, FSM o mutualista", "Hacemos el trámite con vos"]].map(([t, d], i) => `<label class="paso-o"><input type="radio" name="pago" value="${t}"${i ? "" : " checked"}><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</fieldset>
  <label>Nota (opcional)<textarea name="nota" rows="2" placeholder="Es para regalo, horario para recibir…"></textarea></label>
  <p class="error" data-error role="alert" hidden></p>
  <button class="btn pri ancho" type="submit"><svg><use href="#i-wa"/></svg>Enviar pedido por WhatsApp</button>
  <p class="chiquito">Se abre WhatsApp con el pedido escrito. No pagás nada hasta que te confirmemos.</p>
</form><aside data-resumen></aside></div></div>`;

export const ayuda = (k, L) => { const B = base(); return `<div class="ayuda"><nav aria-label="Ayuda">${Object.entries(L).map(([j, o]) => `<a href="${B}ayuda/${j}/"${j === k ? ' aria-current="page"' : ""}>${o.t}</a>`).join("")}</nav><article><h1 class="t">${L[k].t}</h1>${L[k].h.replaceAll("{B}", B)}</article></div>` };
export const no404 = () => `<div class="vacio"><h1 class="t grande">Esta página no se ve</h1><p>Ni con lentes. Puede que el modelo ya no esté en la tienda.</p><a class="btn pri" href="${base()}tienda/">Ir a la tienda</a></div>`;
