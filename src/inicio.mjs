import { CONFIG, TIENDAS, RESENAS, USO, CARAS, FAQ } from "./datos.mjs";
import { base, money, esc, tarjeta, url, completo, cuota, foto, paraCara } from "./comun.mjs";

export const carril = (id, titulo, link, texto, items, P) => `<section class="sec" aria-labelledby="${id}">
  <div class="sec-h"><h2 class="t" id="${id}">${titulo}</h2><a class="lk" href="${link}">${texto}</a><span class="flechas"><button class="ib" type="button" data-mover="-1" aria-label="Anteriores"><svg><use href="#i-izq"/></svg></button><button class="ib" type="button" data-mover="1" aria-label="Siguientes"><svg><use href="#i-der"/></svg></button></span></div>
  <div class="carril" tabindex="0" role="group" aria-label="${titulo}">${items.map(x => tarjeta(x, P)).join("")}</div></section>`;

export const buscadorCara = P => {
  const k = "ovalada", l = paraCara(k, P);
  return `<section class="cara" id="tu-cara" aria-labelledby="h-cara">
  <div class="cara-i"><h2 class="t" id="h-cara">¿Qué lentes te quedan?</h2><p>Sacate una selfie de frente, con el pelo atrás, y elegí el contorno que más se parezca.</p>
    <div class="cara-b" role="group" aria-label="Forma de tu cara">${Object.entries(CARAS).map(([c, o]) => `<button type="button" data-cara="${c}" aria-pressed="${c === k}"><svg viewBox="0 0 120 140" aria-hidden="true"><path d="${o.path}"/></svg>${o.t}</button>`).join("")}</div>
    <p class="cara-d" data-cara-txt aria-live="polite">${CARAS[k].d}</p></div>
  <div class="cara-r"><div class="grilla g3" data-cara-res>${l.slice(0, 6).map(x => tarjeta(x, P)).join("")}</div><a class="btn" data-cara-link href="${base()}tienda/?cara=${k}">Ver los ${l.length} que te quedan</a></div>
</section>`;
};

export function inicio(P) {
  const B = base(), min = c => Math.min(...P.filter(x => x.c === c).map(x => x.p));
  const top = P.filter(x => x.top).sort((a, b) => a.top - b.top), sol = P.filter(x => x.c === "sol"), av = P.find(x => x.id === 20011);
  const deSol = [20014, 20009, 20028, 20032].map(i => P.find(x => x.id === i)).filter(Boolean);
  const mono = USO.find(u => u.k === "mono").p;
  return `<section class="hero" aria-labelledby="h1">
  <div class="hero-t"><h1 class="cartel" id="h1"><span style="--w:62;--s:22.2">Don Nelson</span> <span style="--w:100;--s:19.7">ve todo.</span> <span style="--w:62;--s:19.5">Vos también.</span></h1>
    <p>Elegí tus lentes online, mandá la receta por foto y te llegan a cualquier punto del Uruguay.</p>
    <div class="btns"><a class="btn osc" href="${B}tienda/receta/">Receta desde ${money(min("receta"))}</a><a class="btn blanco" href="${B}tienda/sol/">Sol desde ${money(min("sol"))}</a></div></div>
  <picture><source media="(max-width:800px)" srcset="${B}img/nelson/hero-recorte-m.webp"><img class="hero-n" src="${B}img/nelson/hero-recorte.webp" alt="Don Nelson, con boina y lentes negros, mira de reojo mientras toma mate" width="1400" height="1737" fetchpriority="high"></picture>
</section>
<ul class="datos"><li><b>${CONFIG.cuotas} cuotas</b> sin interés</li><li><b>Envío gratis</b> a todo el país</li><li><b>${CONFIG.garantiaMeses} meses</b> de garantía</li><li><b>BPS, FSC y FSM</b></li></ul>

${carril("h-top", "Los más elegidos", B + "tienda/", "Ver toda la tienda", top, P)}

<section class="lente" data-lente aria-labelledby="h-lente">
  <img class="lente-b" src="${B}img/nelson/balcon-borroso.webp" alt="" width="480" height="271" loading="lazy">
  <div class="lente-n"><img src="${B}img/nelson/balcon.webp" srcset="${B}img/nelson/balcon-m.webp 800w, ${B}img/nelson/balcon.webp 1400w" sizes="(max-width:800px) 170vw, 100vw" alt="Don Nelson asomado al balcón con el mate, mirando la calle" width="1400" height="791" loading="lazy"></div>
  <svg class="lente-m" viewBox="0 0 400 150" aria-hidden="true"><path d="M30 18h120c14 0 22 8 21 24l-6 60c-2 22-16 34-38 34H66c-24 0-40-13-43-36L14 42C12 27 17 18 30 18ZM250 18h120c13 0 18 9 16 24l-9 58c-3 23-19 36-43 36h-61c-22 0-36-12-38-34l-6-60c-1-16 7-24 21-24ZM170 46c18-12 42-12 60 0M14 34 0 28M386 34l14-6"/></svg>
  <div class="lente-t"><h2 class="cartel" id="h-lente"><span style="--w:62;--s:15">Lee las patentes</span> <span style="--w:62;--s:16.5">a tres cuadras</span></h2><p>Pasá los lentes por la foto: así se ve sin la receta al día.</p></div>
  <button class="lente-k" type="button" aria-label="Mover los lentes por la foto con las flechas del teclado"></button>
</section>

${buscadorCara(P)}

<section class="marcas" aria-labelledby="h-marcas"><h2 class="t" id="h-marcas">Ray-Ban, Guess y Agostina</h2><div class="marcas-g">
  ${[["Ray-Ban", "marca-ray-ban"], ["Guess", "marca-guess"], ["Agostina Italy", "marca-agostina"]].map(([b, i]) => { const l = P.filter(x => x.b === b); return `<a href="${B}tienda/?marca=${encodeURIComponent(b)}"><img src="${B}img/banners/${i}.webp" alt="${b}" width="1080" height="1350" loading="lazy"><span><b>${b}</b> ${l.length} modelos, desde ${money(Math.min(...l.map(x => x.p)))}</span></a>` }).join("")}</div></section>

<section class="pasos" id="receta" aria-labelledby="h-rec">
  <picture class="pasos-f"><source media="(max-width:800px)" srcset="${B}img/nelson/antes-recorte-m.webp"><img src="${B}img/nelson/antes-recorte.webp" alt="Don Nelson, con el brazo estirado, intenta leer el celular" width="1400" height="1737" loading="lazy"></picture>
  <div class="pasos-t"><h2 class="t" id="h-rec">Con receta, sin salir de casa</h2>
    <ol><li><b>Elegí el armazón</b><span>Filtrá por forma, marca o color.</span></li><li><b>Mandá la receta</b><span>Una foto por WhatsApp alcanza. Un óptico la revisa antes de armar.</span></li><li><b>Recibilos armados</b><span>Los preparamos en ${CONFIG.diasReceta[0]} a ${CONFIG.diasReceta[1]} días hábiles y el envío es gratis. O los retirás en Las Piedras.</span></li></ol>
    <p class="pasos-p">Armazón y cristales con antirreflejo <b>desde ${money(min("receta") + mono)}</b>, o ${CONFIG.cuotas} cuotas de ${cuota(min("receta") + mono)}.</p>
    <a class="btn osc" href="${B}tienda/receta/">Elegir mi armazón</a></div>
</section>

<section class="verano" aria-labelledby="h-sol">
  <div class="verano-f"><img src="${B}img/nelson/sol.webp" srcset="${B}img/nelson/sol-m.webp 800w, ${B}img/nelson/sol.webp 1400w" sizes="(max-width:800px) 100vw, 50vw" alt="Don Nelson en bicicleta por la plaza con lentes aviador" width="1400" height="1737" loading="lazy">
    <a class="usa" href="${url(av)}"><img src="${foto(av, 0, 1)}" alt="" width="560" height="420" loading="lazy"><span>Lo que usa Nelson<b>${esc(completo(av))}</b>${money(av.p)}</span></a></div>
  <div class="verano-t"><h2 class="cartel" id="h-sol"><span style="--w:100;--s:21.6">Se pasó</span> <span style="--w:62;--s:23.1">al aviador</span></h2><p>Dorado, con cristal verde. Las vecinas preguntan dónde los compró.</p>
    <div class="grilla g2">${deSol.map(x => tarjeta(x, P)).join("")}</div><a class="btn" href="${B}tienda/sol/">Ver los ${sol.length} lentes de sol</a></div>
</section>

<a class="regalo" href="${B}tienda/?marca=Guess" data-desde="${CONFIG.navidad.desde}" data-hasta="${CONFIG.navidad.hasta}"><picture><source media="(max-width:800px)" srcset="${B}img/banners/guess-regalo-movil.webp" width="1080" height="1350"><img src="${B}img/banners/guess-regalo-escritorio.webp" alt="Un regalo a la vista: lentes Guess para esta Navidad" width="1920" height="900" loading="lazy"></picture></a>

<section class="pagos" aria-labelledby="h-pagos"><h2 class="t" id="h-pagos">Pagalos como te quede bien</h2>
  <dl><div><dt>${CONFIG.cuotas} cuotas sin interés</dt><dd>Visa, Mastercard, OCA y Mercado Pago.</dd></div><div><dt>BPS</dt><dd>$1.900 de beneficio en monofocales y $4.700 en multifocales, para activos y jubilados.</dd></div><div><dt>FSC y FSM</dt><dd>Hasta 3 UR de descuento. El trámite lo hacemos con vos en la sucursal.</dd></div></dl></section>

<section class="resenas" aria-labelledby="h-res"><h2 class="t" id="h-res">${CONFIG.resenas.nota} en Google</h2><p class="res-s">${CONFIG.resenas.total} reseñas entre las dos sucursales. Estas son textuales.</p>
  <div class="res-g">${RESENAS.map(r => `<figure><blockquote>${esc(r.t)}</blockquote><figcaption>${r.n}, sucursal Pouey</figcaption></figure>`).join("")}</div></section>

<section class="faq" aria-labelledby="h-faq"><h2 class="t" id="h-faq">Preguntas frecuentes</h2><div>${FAQ.map(([q, a]) => `<details name="faq"><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>

<section class="suc" id="sucursales" aria-labelledby="h-suc"><h2 class="t" id="h-suc">Vení a probártelos</h2><p class="res-s">Control de agudeza visual, ajustes y reparaciones en las dos sucursales de Las Piedras.</p>
  <div class="suc-g">${TIENDAS.map(t => `<article><img src="${B}img/local/${t.img}.webp" alt="${t.alt}" width="${t.w}" height="${t.h}" loading="lazy"><h3>${t.n}</h3><p>${t.a}</p><a class="lk" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent("Óptica Amanecer " + t.a)}">Cómo llegar</a></article>`).join("")}</div></section>`;
}
