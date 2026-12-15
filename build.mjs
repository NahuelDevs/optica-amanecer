// node build.mjs                      → docs/ para GitHub Pages (/optica-amanecer/)
// BASE=/ SITIO=https://www.opticaamanecer.uy INDEXAR=1 SALIDA=dist node build.mjs → versión para el dominio propio
import fs from "node:fs"; import path from "node:path"; import { createHash } from "node:crypto";
import { SIN_CARGAR, CONFIG } from "./src/datos.mjs";
import { base, completo, codigo, colorCorto, foto, url } from "./src/comun.mjs";
import { pagina } from "./src/plantilla.mjs"; import { inicio } from "./src/inicio.mjs";
import { tienda, ficha, pedido, ayuda, no404 } from "./src/paginas.mjs";

const dominio = process.argv[2] === "dominio";   // node build.mjs dominio → dist/, listo para opticaamanecer.uy
const [BASE, ORIGEN, SALIDA] = dominio ? ["/", "https://www.opticaamanecer.uy", "dist"] : ["/optica-amanecer/", "https://nahueldevs.github.io", "docs"], indexar = dominio;
base(BASE); const sitio = ORIGEN + BASE, aqui = import.meta.dirname, out = path.join(aqui, SALIDA);
const leer = f => fs.readFileSync(path.join(aqui, f), "utf8"), T = JSON.parse(leer("src/catalogo.json"));
const P = T.filter(x => x.c !== "acc" && !(x.id >= SIN_CARGAR[0] && x.id <= SIN_CARGAR[1] && SIN_CARGAR[0]));
const L = JSON.parse(leer("src/ayuda.json"));
const js = ["app.mjs", "datos.mjs", "comun.mjs"], v = createHash("md5").update([...js, "app.css"].map(f => leer("src/" + f)).join("") + JSON.stringify(P)).digest("hex").slice(0, 8);

fs.rmSync(out, { recursive: true, force: true }); fs.cpSync(path.join(aqui, "public"), out, { recursive: true });
const w = (f, t) => { const p = path.join(out, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t) };
w("app.css", leer("src/app.css").replaceAll("{B}", BASE));
for (const f of js) w("js/" + f, leer("src/" + f).replace(/from "\.\/(\w+)\.mjs"/g, `from "./$1.mjs?v=${v}"`));
w("js/catalogo.mjs", "export const P=" + JSON.stringify(P) + ";");
w(".nojekyll", "");

const rutas = [], pag = (ruta, o) => { if (!o.oculta) rutas.push(ruta); w(ruta.endsWith(".html") ? ruta : ruta + "index.html", pagina({ ...o, ruta, v, sitio, indexar: indexar && !o.oculta })) };
const org = { "@context": "https://schema.org", "@type": "Optician", name: "Óptica Amanecer", url: sitio, telephone: "+" + CONFIG.wa, sameAs: [CONFIG.instagram], address: { "@type": "PostalAddress", streetAddress: "Dr. Enrique Pouey 617", addressLocality: "Las Piedras", addressRegion: "Canelones", addressCountry: "UY" } };
pag("", { titulo: "Óptica Amanecer: lentes de receta y de sol con envío a todo el Uruguay", desc: "Lentes Ray-Ban, Guess y Agostina Italy. Elegí online, mandá la receta por foto y pagá en 12 cuotas sin interés. Envío gratis a todo el país.", cuerpo: inicio(P), clase: "p-inicio", ld: org,
  precarga: `<link rel="preload" as="image" href="${BASE}img/nelson/hero-recorte.webp" media="(min-width:801px)" fetchpriority="high"><link rel="preload" as="image" href="${BASE}img/nelson/hero-recorte-m.webp" media="(max-width:800px)" fetchpriority="high">\n` });
for (const [c, t, d] of [["", "Tienda: todos los lentes", "Todos los armazones de receta y lentes de sol de Óptica Amanecer. Filtrá por forma, marca, color o por la forma de tu cara."], ["receta", "Lentes de receta", "Armazones de receta Ray-Ban, Guess y Agostina Italy, con cristales antirreflejo y la receta por foto."], ["sol", "Lentes de sol", "Lentes de sol Ray-Ban, Guess y Agostina Italy en 12 cuotas sin interés y con envío gratis."]])
  pag("tienda/" + (c && c + "/"), { titulo: t + " | Óptica Amanecer", desc: d, cuerpo: tienda(P, c), clase: "p-tienda" });
for (const x of P) pag(`p/${x.id}/`, { titulo: `${completo(x)} ${codigo(x)} | Óptica Amanecer`, desc: x.d, cuerpo: ficha(x, P), clase: "p-ficha", og: foto(x).slice(BASE.length),
  ld: { "@context": "https://schema.org", "@type": "Product", name: `${completo(x)} ${codigo(x)}`, brand: { "@type": "Brand", name: x.b }, sku: "AM-" + x.id, color: colorCorto(x), description: x.d, image: x.g.map((_, j) => ORIGEN + foto(x, j)), offers: { "@type": "Offer", url: ORIGEN + url(x), priceCurrency: "UYU", price: x.p, availability: "https://schema.org/InStock" } } });
for (const k in L) pag(`ayuda/${k}/`, { titulo: L[k].t + " | Óptica Amanecer", desc: L[k].d, cuerpo: ayuda(k, L), clase: "p-ayuda" });
pag("checkout/", { titulo: "Tu pedido | Óptica Amanecer", desc: "Terminá tu pedido.", cuerpo: pedido(), clase: "p-pedido", oculta: 1 });
pag("404.html", { titulo: "Página no encontrada | Óptica Amanecer", desc: "No encontramos esa página.", cuerpo: no404(), oculta: 1 });
if (indexar) w("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${rutas.map(r => `<url><loc>${sitio}${r}</loc></url>`).join("")}</urlset>`);
console.log(`${rutas.length + 2} páginas, ${P.length} productos → ${SALIDA}/ (base ${BASE})`);
