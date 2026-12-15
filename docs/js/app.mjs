import { CONFIG, USO, EXTRA, RX, TIENDAS, FORMAS, CARAS } from "./datos.mjs?v=49848780";
import { base, money, cuota, esc, cap, norm, tarjeta, foto, completo, nombre, codigo, colorCorto, colores, sugeridos, tinte, wa, url } from "./comun.mjs?v=49848780";
import { P } from "./catalogo.mjs?v=49848780";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const B = base(document.documentElement.dataset.base), byId = Object.fromEntries(P.map(x => [x.id, x]));
const real = CONFIG.dominiosTienda.includes(location.hostname);
const mem = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} },
};

/* ---------- medición: solo en el dominio real ---------- */
const medir = (ev, d = {}) => {
  if (!real) return;
  window.gtag?.("event", ev, d);
  const m = { view_item: "ViewContent", add_to_cart: "AddToCart", begin_checkout: "InitiateCheckout" }[ev];
  if (m) window.fbq?.("track", m, { currency: "UYU", value: d.value });
};
const script = src => { const s = document.createElement("script"); s.async = true; s.src = src; document.head.append(s) };
if (real && CONFIG.ga4) {
  window.dataLayer = []; window.gtag = function () { dataLayer.push(arguments) };
  gtag("js", new Date()); gtag("config", CONFIG.ga4);
  script("https://www.googletagmanager.com/gtag/js?id=" + CONFIG.ga4);
}
if (real && CONFIG.metaPixel) {
  const f = window.fbq = function () { f.callMethod ? f.callMethod(...arguments) : f.queue.push(arguments) };
  f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
  script("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", CONFIG.metaPixel); fbq("track", "PageView");
}

/* ---------- capas ---------- */
let tt;
const toast = t => { const e = $("[data-toast]"); e.textContent = t; e.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("on"), 2600) };
const abrir = id => { $$("dialog[open]").forEach(d => d.close()); $("#" + id).showModal() };
document.addEventListener("click", e => {
  const a = e.target.closest("[data-abrir]"); if (a) return abrir(a.dataset.abrir);
  if (e.target.closest("[data-cerrar]")) return e.target.closest("dialog").close();
  if (e.target.matches("dialog")) return e.target.close();
  const s = e.target.closest("[data-sumar]"); if (s) return sumar({ id: +s.dataset.sumar });
  const m = e.target.closest("[data-mover]");
  if (m) { const c = $(".carril", m.closest("section")); return c.scrollBy({ left: m.dataset.mover * c.clientWidth * .8, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }) }
  if (e.target.closest("[data-cupon]")) { usarCupon(CONFIG.cupon.codigo); abrir("carrito") }
});

/* ---------- carrito ---------- */
let carro = mem.get("am2_carro", []).filter(l => byId[l.id]), cupon = mem.get("am2_cupon", "");
const uso = l => USO.find(u => u.k === l.uso), extra = k => EXTRA.find(e => e.k === k);
const precio = l => byId[l.id].p + (l.uso ? uso(l).p : 0) + (l.ex || []).reduce((a, k) => a + extra(k).p, 0);
const clave = l => [l.id, l.uso, (l.ex || []).join("+"), l.tinte, l.rx].join("|");
const sub = () => carro.reduce((a, l) => a + precio(l) * l.n, 0), desc = () => cupon ? Math.round(sub() * CONFIG.cupon.pct / 100) : 0, total = () => sub() - desc();
const detalle = l => [cap(colorCorto(byId[l.id])), l.uso && uso(l).t, ...(l.ex || []).map(k => extra(k).t + (k === "color" ? ` ${(l.tinte || "").toLowerCase()}` : ""))].filter(Boolean).join(", ");
const guardar = () => { mem.set("am2_carro", carro); mem.set("am2_cupon", cupon); pintar() };
function sumar(l) {
  const k = clave(l), y = carro.find(c => clave(c) === k);
  y ? y.n++ : carro.push({ ...l, n: 1 });
  guardar(); abrir("carrito");
  medir("add_to_cart", { currency: "UYU", value: precio(l), items: [{ item_id: String(l.id), item_name: completo(byId[l.id]), price: precio(l) }] });
}
function usarCupon(c) {
  const ok = norm(c).trim() === norm(CONFIG.cupon.codigo);
  if (ok) { cupon = CONFIG.cupon.codigo; guardar() }
  toast(ok ? `Listo: ${CONFIG.cupon.pct}% menos en tu carrito` : "Ese código no existe. Revisá que esté bien escrito.");
}
const item = (l, i, editable) => {
  const x = byId[l.id];
  return `<div class="it"><a class="it-f" style="--f:${tinte(x)}" href="${url(x)}"><img src="${foto(x, 0, 1)}" alt="" width="560" height="420"></a><b>${esc(completo(x))}<small>${esc(detalle(l))}${!editable && l.n > 1 ? `, x${l.n}` : ""}</small></b><b>${money(precio(l) * l.n)}</b>${editable ? `<div class="it-q"><button type="button" data-menos="${i}" aria-label="Uno menos">−</button><span>${l.n}</span><button type="button" data-mas="${i}" aria-label="Uno más">+</button><button class="lk" type="button" data-quitar="${i}">Quitar</button></div>` : ""}</div>`;
};
const cuentas = () => `${cupon ? `<p class="li"><span>Código ${cupon}</span><span>−${money(desc())}</span></p>` : ""}<p class="li"><span>Envío</span><span>Gratis</span></p><p class="li tot"><span>Total</span><span>${money(total())}</span></p><p>${CONFIG.cuotas} cuotas sin interés de ${cuota(total())}</p>`;
function pintar() {
  const n = carro.reduce((a, l) => a + l.n, 0), c = $("[data-cant]");
  c.textContent = n; c.hidden = !n;
  $("[data-carrito]").innerHTML = n
    ? `<div class="car-l">${carro.map((l, i) => item(l, i, 1)).join("")}</div><div class="car-f">${cupon ? "" : `<form class="cup" data-cup><input name="c" aria-label="Código de descuento" placeholder="Código de descuento" autocomplete="off"><button class="btn chico">Aplicar</button></form>`}${cuentas()}<button class="btn pri ancho" type="button" data-comprar>Continuar con la compra</button></div>`
    : `<div class="car-v"><p>${cupon ? `Tu ${CONFIG.cupon.pct}% ya está guardado. Elegí tus lentes y se descuenta solo.` : "Todavía no elegiste ninguno."}</p><a class="btn pri" href="${B}tienda/receta/">Ver lentes de receta</a><a class="btn" href="${B}tienda/sol/">Ver lentes de sol</a></div>`;
  const r = $("[data-resumen]");
  if (r) r.innerHTML = n ? carro.map((l, i) => item(l, i)).join("") + cuentas() : `<p>Tu carrito está vacío. <a href="${B}tienda/">Ir a la tienda</a></p>`;
}
$("[data-carrito]").addEventListener("click", e => {
  const b = e.target.closest("button"), d = b?.dataset; if (!d) return;
  if (d.mas) carro[d.mas].n++;
  else if (d.menos) { if (!--carro[d.menos].n) carro.splice(d.menos, 1) }
  else if (d.quitar) carro.splice(d.quitar, 1);
  else if ("comprar" in d) return comprar(b);
  else return;
  guardar();
});
$("[data-carrito]").addEventListener("submit", e => { e.preventDefault(); usarCupon(e.target.elements.c.value) });

/* En el dominio real usa el checkout de Shopify que ya existe en el servidor; si falla o no está, pedido por WhatsApp */
async function comprar(b) {
  medir("begin_checkout", { currency: "UYU", value: total() });
  if (real) {
    b.disabled = true; b.textContent = "Abriendo el pago seguro…";
    try {
      const r = await fetch("/api/shopify-checkout", { method: "POST", signal: AbortSignal.timeout(8000), headers: { "Content-Type": "application/json" }, body: JSON.stringify({ cupon, items: carro.map(l => ({ id: l.id, col: 0, uso: l.uso || null, ex: l.ex || [], tint: l.tinte || null, rx: l.rx || null, qty: l.n })) }) });
      const j = await r.json();
      if (r.ok && j.url) { location.href = j.url; return }
    } catch {}
  }
  location.href = B + "checkout/";
}
pintar();

/* ---------- buscador ---------- */
const q = $("[data-q]"), res = $("[data-resultados]");
q.form.addEventListener("submit", e => e.preventDefault());
const buscar = () => {
  const w = norm(q.value).replace(/ray ?ban|rai?ban/g, "ray-ban").split(/\s+/).filter(p => p && !/^(lentes?|anteojos?|gafas?|armazon(es)?|de|del|con|para|y)$/.test(p));
  const l = P.filter(x => { const t = norm([x.b, x.n, nombre(x), x.col, FORMAS[x.s], x.c, colores(x).join(" ")].join(" ")); return w.every(p => t.includes(p.length > 4 ? p.replace(/(os|as|es|s)$/, "") : p)) }).sort((a, b) => (a.top || 99) - (b.top || 99));
  res.innerHTML = l.length
    ? `<p>${w.length ? `${l.length} ${l.length === 1 ? "resultado" : "resultados"}` : "Los más elegidos"}</p><div class="grilla g3">${l.slice(0, w.length ? 12 : 3).map(x => tarjeta(x, P)).join("")}</div>`
    : `<p>No encontramos “${esc(q.value)}”. Probá con una marca, una forma o un color. <a href="${wa("Hola, vengo de la web. Busco: " + q.value)}" target="_blank" rel="noopener">O preguntanos por WhatsApp</a></p>`;
};
q.addEventListener("input", buscar);
$$('[data-abrir="buscar"]').forEach(b => b.addEventListener("click", buscar));

/* ---------- portada: cristales en vivo y barra transparente ---------- */
const hero = $("[data-hero]");
if (hero) {
  const nav = $("[data-nav]"), foto1 = $("[data-portada]", hero);
  new IntersectionObserver(([e]) => nav.classList.toggle("sobre", e.isIntersecting), { rootMargin: "-70px 0px 0px" }).observe(hero);
  foto1.decode().then(() => import("./lente.mjs?v=49848780")).then(m => m.lente(hero)).catch(() => {});
}

/* ---------- asesor ---------- */
const A = $("[data-asesor]");
if (A) A.addEventListener("change", () => {
  const cara = A.elements.cara.value, uso = A.elements.uso.value, tope = +A.elements.tope.value, l = sugeridos({ cara, uso, tope }, P), a = $("[data-as-link]");
  const q = new URLSearchParams({ ...(cara && { cara }), ...(tope && { hasta: tope }) }).toString();
  $("[data-as-txt]").textContent = !l.length ? "Con ese presupuesto no hay ninguno para tu cara. Probá subirlo un poco." : [cara ? CARAS[cara].d : uso === "sol" ? "Estos son los lentes de sol más elegidos." : "Estos son los armazones de receta más elegidos.", uso === "compu" && `El filtro de luz azul se suma a los cristales por ${money(EXTRA.find(e => e.k === "azul").p)}.`].filter(Boolean).join(" ");
  $("[data-as-res]").innerHTML = l.slice(0, 4).map(x => tarjeta(x, P, { lazy: false })).join("");
  a.hidden = !l.length; a.href = `${B}tienda/${uso === "sol" ? "sol" : "receta"}/${q && "?" + q}`; a.textContent = l.length === 1 ? "Ver el modelo" : `Ver los ${l.length} modelos`;
});

/* ---------- bloques de temporada ---------- */
$$("[data-desde]").forEach(e => { const h = new Date().toLocaleDateString("sv"); e.hidden = h < e.dataset.desde || h > e.dataset.hasta });

/* ---------- filtros: el estado vive en la dirección, así se puede compartir ---------- */
const F = $("[data-filtros]");
if (F) {
  const G = $("[data-grilla]"), orig = $$(".pc", G), nota = $(".nota", G), panel = $("[data-panel-c]"), K = ["forma", "marca", "hasta", "color", "cara", "orden"];
  const aplicar = (conUrl = true) => {
    const v = Object.fromEntries(K.map(k => [k, F.elements[k].value]));
    const ok = x => (!v.forma || x.s === v.forma) && (!v.marca || x.b === v.marca) && (!v.hasta || x.p <= +v.hasta) && (!v.color || colores(x).includes(v.color)) && (!v.cara || CARAS[v.cara].fx.includes(x.s));
    const l = orig.filter(c => ok(byId[c.dataset.id])), n = l.length;
    if (v.orden) l.sort((a, b) => (byId[a.dataset.id].p - byId[b.dataset.id].p) * (v.orden === "menor" ? 1 : -1));
    const nf = ["marca", "hasta", "color", "cara"].filter(k => v[k]).length;
    if (!nf && !v.forma && !v.orden) l.splice(Math.min(8, n), 0, nota);
    G.replaceChildren(...l);
    $("[data-cuantos]").textContent = n === 1 ? "1 modelo" : `${n} modelos`; $("[data-vacio]").hidden = !!n;
    const b = $("[data-nf]"); b.hidden = !nf; b.textContent = nf;
    if (conUrl) { const s = new URLSearchParams(K.filter(k => v[k]).map(k => [k, v[k]])).toString(); history.replaceState(null, "", location.pathname + (s ? "?" + s : "")) }
  };
  const p = new URLSearchParams(location.search);
  K.forEach(k => { const v = p.get(k), e = F.elements[k]; if (v && [...(e.options || e)].some(o => o.value === v)) e.value = v });
  const ver = on => { panel.hidden = !on; $$("[data-panel]").forEach(b => b.setAttribute("aria-expanded", on)) };
  F.addEventListener("change", () => aplicar());
  F.addEventListener("submit", e => e.preventDefault());
  F.addEventListener("reset", () => setTimeout(aplicar));
  $$("[data-panel]").forEach(b => b.addEventListener("click", () => ver(panel.hidden)));
  $("[data-limpiar]").addEventListener("click", () => F.reset());
  document.addEventListener("click", e => { if (!panel.hidden && !F.contains(e.target)) ver(false) });
  document.addEventListener("keydown", e => { if (e.key === "Escape") ver(false) });
  aplicar(false);
}

/* ---------- ficha ---------- */
const C = $("[data-compra]");
if (C) {
  const x = byId[$("[data-ficha]").dataset.ficha], rx = x.c === "receta";
  const linea = () => {
    if (!rx) return { id: x.id };
    const u = C.elements.uso.value, ex = u === "mono" || u === "multi" ? $$("[name=ex]:checked", C).map(i => i.value) : [];
    return { id: x.id, uso: u, ex, ...(ex.includes("color") && { tinte: C.elements.tinte.value }), ...(u !== "solo" && { rx: C.elements.rx.value }) };
  };
  const actualizar = () => {
    const l = linea(), p = precio(l);
    $$("[data-precio],[data-total]").forEach(e => e.textContent = money(p)); $$("[data-cuota]").forEach(e => e.textContent = cuota(p));
    if (!rx) return;
    const solo = l.uso === "solo";
    $("[data-que]").textContent = solo ? "solo el armazón" : l.uso === "ase" ? "más los cristales que elijamos" : "con cristales";
    $("[data-extras]").hidden = solo || l.uso === "ase"; $("[data-rx]").hidden = solo; $("[data-tintes]").hidden = !l.ex.includes("color");
    $("[data-plazo]").textContent = solo ? `Sale en ${CONFIG.diasSol[0]} a ${CONFIG.diasSol[1]} días hábiles` : `Lo armamos en ${CONFIG.diasReceta[0]} a ${CONFIG.diasReceta[1]} días hábiles desde que recibimos tu receta`;
  };
  C.addEventListener("change", actualizar);
  C.addEventListener("submit", e => { e.preventDefault(); sumar(linea()) });
  actualizar();
  $("[data-enviar]").addEventListener("click", () => C.requestSubmit());
  $$("[data-mini]").forEach(b => b.addEventListener("click", () => { $("[data-foto]").src = b.dataset.mini; $$("[data-mini]").forEach(o => o.setAttribute("aria-pressed", o === b)) }));
  $("[data-zoom]").addEventListener("click", () => { const i = $("#zoom img"); i.src = $("[data-foto]").src; i.alt = $("[data-foto]").alt; $("#zoom").showModal() });
  new IntersectionObserver(([e]) => $("[data-barra]").classList.toggle("on", !e.isIntersecting)).observe($("[type=submit]", C));
  medir("view_item", { currency: "UYU", value: x.p, items: [{ item_id: String(x.id), item_name: completo(x), price: x.p }] });
}

/* ---------- pedido por WhatsApp ---------- */
const D = $("[data-pedido]");
if (D) {
  D.addEventListener("change", e => { if (e.target.name === "entrega") $("[data-dir]").hidden = e.target.value !== "envio" });
  D.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(D)), err = $("[data-error]"), envio = d.entrega === "envio";
    const mal = [
      [!carro.length, "", "Tu carrito está vacío."], [!d.nombre.trim(), "nombre", "Escribí tu nombre."],
      [!/^\d{8,9}$/.test(d.cel.replace(/\D/g, "")), "cel", "Revisá el celular: tienen que ser 8 o 9 números."],
      [envio && !d.dir.trim(), "dir", "Escribí la dirección de envío."], [envio && !d.ciudad.trim(), "ciudad", "Escribí la ciudad y el departamento."],
    ].filter(m => m[0]);
    ["nombre", "cel", "dir", "ciudad"].forEach(n => D.elements[n].setAttribute("aria-invalid", mal.some(m => m[1] === n)));
    err.hidden = !mal.length; err.textContent = mal.map(m => m[2]).join(" ");
    if (mal.length) { if (mal[0][1]) D.elements[mal[0][1]].focus(); return }
    const t = TIENDAS.find(s => s.id === d.entrega);
    const lineas = carro.map(l => { const x = byId[l.id], r = l.rx && RX.find(k => k.k === l.rx); return `- ${completo(x)} ${codigo(x)} (AM-${x.id}), ${detalle(l)}${l.n > 1 ? ` x${l.n}` : ""}: ${money(precio(l) * l.n)}${r ? `\n  Receta: ${r.t[0].toLowerCase() + r.t.slice(1)}` : ""}` });
    const msg = `Hola, soy ${d.nombre.trim()}. Quiero hacer este pedido de la web:\n\n${lineas.join("\n")}\n${cupon ? `\nCódigo ${cupon}: -${money(desc())}` : ""}\nTotal: ${money(total())}\nEntrega: ${envio ? `envío a ${d.dir.trim()}, ${d.ciudad.trim()}` : `retiro en ${t.n}`}\nPago: ${d.pago}\nCelular: ${d.cel.trim()}${d.nota.trim() ? `\nNota: ${d.nota.trim()}` : ""}`;
    window.open(wa(msg), "_blank", "noopener");
  });
}
