// Funciones que usan tanto el build (node) como el navegador
import { CONFIG, FORMAS, COLORES, CARAS } from "./datos.mjs?v=49848780";
let B = "/";
export const base = b => { if (b) B = b; return B };
export const money = n => "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const cuota = n => money(Math.ceil(n / CONFIG.cuotas));
export const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const cap = t => t ? t[0].toUpperCase() + t.slice(1) : "";
export const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export const codigo = x => x.n.split(" ")[0];
export const foto = (x, j = 0, chica) => { const g = x.g[j] || x.g[0]; return g.startsWith("/") ? B + g.slice(1) : `${B}img/p/${chica ? "s/" : ""}${g}.webp` };
export const colorCorto = x => (x.col || "").split(" con cristal")[0];
export const nombre = x => {
  if (x.c === "acc") return x.n;
  const r = x.n.split(" ").slice(1).join(" "), f = FORMAS[x.s] || "Armazón";
  return r ? (x.b === "Agostina Italy" ? `${f} ${r}` : r) : `${f} ${colorCorto(x).split(" y ")[0]}`;
};
export const completo = x => `${x.b} ${nombre(x)}`;
export const colores = x => { const c = colorCorto(x).toLowerCase(); return COLORES.filter(([, , r]) => r.test(c)).map(([k]) => k) };
export const punto = x => { const f = colores(x), k = f.find(c => c !== "transparente") || f[0]; return (COLORES.find(([n]) => n === k) || [, "#999"])[1] };
// fondo de cada foto según el color del armazón: los negros toman el color de su línea
const TINTE = { "carey y marrón": "#ffdcb5", dorado: "#ffe9a6", rosa: "#ffd3e2", "rojo y bordó": "#ffc4cc", azul: "#c9dbff", "gris y metal": "#d8e3f4", transparente: "#cdeff0", violeta: "#e2ccff", naranja: "#ffcf99", beige: "#ffe6cc" };
export const tinte = x => { const f = colores(x); return TINTE[f.find(c => TINTE[c] && c !== "transparente")] || TINTE[f.find(c => TINTE[c])] || (x.c === "sol" ? "#ffd9bd" : "#e0d9ff") };
export const carasDe = x => Object.entries(CARAS).filter(([, c]) => c.fx.includes(x.s));
export const url = x => `${B}p/${x.id}/`;
export const wa = t => `https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(t)}`;
export const hermanos = (x, P) => P.filter(y => y.b === x.b && codigo(y) === codigo(x));
export const paraCara = (k, P) => {
  const fx = CARAS[k].fx, l = P.filter(x => fx.includes(x.s)).sort((a, b) => fx.indexOf(a.s) - fx.indexOf(b.s) || (a.top || 99) - (b.top || 99));
  const porForma = fx.map(f => l.filter(x => x.s === f)), out = [];           // una de cada forma por vuelta, para que haya variedad
  for (let i = 0; out.length < l.length; i++) porForma.forEach(g => g[i] && out.push(g[i]));
  return out;
};
// asesor: filtra por cara, uso y presupuesto, y mezcla formas para que haya variedad
export const sugeridos = ({ cara, uso, tope }, P) => {
  const l = P.filter(x => x.c === (uso === "sol" ? "sol" : "receta") && (!tope || x.p <= tope));
  return cara ? paraCara(cara, l) : l.sort((a, b) => (a.top || 99) - (b.top || 99) || b.p - a.p);
};
export const tarjeta = (x, P, { lazy = true, h = "h3" } = {}) => {
  const H = hermanos(x, P), dos = x.g.length > 1;
  return `<article class="pc" data-id="${x.id}" style="--f:${tinte(x)}">
  <a class="pc-f" href="${url(x)}" tabindex="-1" aria-hidden="true"><img src="${foto(x, 0, 1)}" alt="" width="560" height="420"${lazy ? ' loading="lazy"' : ""} decoding="async">${dos ? `<img class="pc-2" src="${foto(x, 1, 1)}" alt="" width="560" height="420" loading="lazy" decoding="async">` : ""}</a>
  ${x.c === "sol" ? `<button class="pc-add" type="button" data-sumar="${x.id}" aria-label="Agregar ${esc(completo(x))} al carrito"><svg><use href="#i-mas"/></svg></button>` : ""}
  <div class="pc-d"><${h} class="pc-n"><a href="${url(x)}">${esc(cap(nombre(x)))}</a></${h}><p class="pc-p">${money(x.p)}</p><p class="pc-b">${esc(x.b)}</p><p class="pc-q">${CONFIG.cuotas} x ${cuota(x.p)}</p></div>
  ${H.length > 1 ? `<p class="pc-c">${H.map(y => `<a href="${url(y)}" style="--c:${punto(y)}" aria-label="${esc(colorCorto(y))}"${y.id === x.id ? ' aria-current="true"' : ""}></a>`).join("")}</p>` : ""}</article>`;
};
