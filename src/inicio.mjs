import { CONFIG, TIENDAS, RESENAS, USO, CARAS, FAQ, REGALOS, ASESOR } from "./datos.mjs";
import { base, money, esc, tarjeta, cuota, foto, sugeridos } from "./comun.mjs";

export const carril = (id, titulo, link, texto, items, P) => `<section class="sec" aria-labelledby="${id}">
  <div class="sec-h"><h2 class="t" id="${id}">${titulo}</h2><a class="lk" href="${link}">${texto}</a><span class="flechas"><button class="ib" type="button" data-mover="-1" aria-label="Anteriores"><svg><use href="#i-izq"/></svg></button><button class="ib" type="button" data-mover="1" aria-label="Siguientes"><svg><use href="#i-der"/></svg></button></span></div>
  <div class="carril" tabindex="0" role="group" aria-label="${titulo}">${items.map(x => tarjeta(x, P)).join("")}</div></section>`;

const asesor = P => {
  const l = sugeridos({ cara: "", uso: "receta", tope: 0 }, P), op = (n, v, t, on, extra = "") => `<label class="as-o"><input type="radio" name="${n}" value="${v}"${on ? " checked" : ""}><span>${extra}${t}</span></label>`;
  return `<section class="asesor" id="tu-cara" aria-labelledby="h-cara">
  <div class="as-h"><h2 class="t grande" id="h-cara">¿Qué lentes te quedan?</h2><p>Sacate una selfie de frente, con el pelo atrás, y elegí el contorno que más se parezca al tuyo.</p></div>
  <form class="as-f" data-asesor>
    <fieldset class="as-c"><legend>Tu cara</legend>${op("cara", "", "No sé", 1, `<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M42 52c0-26 38-26 38-2 0 18-20 18-20 36M60 108v1"/></svg>`)}${Object.entries(CARAS).map(([k, o]) => op("cara", k, o.t, 0, `<svg viewBox="0 0 120 140" aria-hidden="true"><path d="${o.path}"/></svg>`)).join("")}</fieldset>
    <fieldset><legend>Para qué los querés</legend>${ASESOR.uso.map(([k, t], i) => op("uso", k, t, !i)).join("")}</fieldset>
    <fieldset><legend>Cuánto querés gastar</legend>${ASESOR.tope.map(([k, t]) => op("tope", k, t, !k)).join("")}</fieldset>
  </form>
  <p class="as-d" data-as-txt aria-live="polite">Estos son los armazones de receta más elegidos.</p>
  <div class="grilla g4" data-as-res>${l.slice(0, 4).map(x => tarjeta(x, P)).join("")}</div>
  <a class="btn osc" data-as-link href="${base()}tienda/receta/">Ver los ${l.length} modelos</a>
</section>`;
};

export function inicio(P) {
  const B = base(), min = c => Math.min(...P.filter(x => x.c === c).map(x => x.p)), hay = r => P.filter(x => r.marca ? x.b === r.marca : x.p <= r.tope).length;
  const top = P.filter(x => x.top).sort((a, b) => a.top - b.top), mono = USO.find(u => u.k === "mono").p, C = B + "img/campana/";
  const temp = `data-desde="${CONFIG.navidad.desde}" data-hasta="${CONFIG.navidad.hasta}"`;
  return `<section class="hero" data-hero aria-labelledby="h1">
  <picture><source media="(max-width:800px),(max-aspect-ratio:1/1)" srcset="${C}portada-m.webp"><img data-portada src="${C}portada.webp" alt="Mujer de perfil con lentes de sol, iluminada en violeta y naranja" width="2000" height="1500" fetchpriority="high"></picture>
  <div class="hero-t"><h1 id="h1"><span>Se ve</span> <span>venir</span></h1>
    <p>Lentes de sol y de receta originales. Elegís online, mandás la receta por foto y te llegan a cualquier punto del Uruguay.</p>
    <div class="btns"><a class="btn pri" href="${B}tienda/sol/">Lentes de sol</a><a class="btn claro" href="${B}tienda/receta/">Lentes de receta</a></div></div>
</section>
<ul class="datos"><li><b>${CONFIG.cuotas} cuotas</b> sin interés</li><li><b>Envío gratis</b> a todo el Uruguay</li><li><b>${CONFIG.garantiaMeses} meses</b> de garantía</li><li><b>BPS, FSC y FSM</b> en sucursal</li></ul>

${carril("h-top", "Los más elegidos", B + "tienda/", "Ver toda la tienda", top, P)}

<section class="dos" aria-label="Receta o sol">
  <a class="dos-r" href="${B}tienda/receta/"><img src="${C}receta.webp" srcset="${C}receta-m.webp 750w, ${C}receta.webp 1300w" sizes="(max-width:800px) 100vw, 50vw" alt="Mujer de rulos y campera naranja, con lentes de receta, entre tubos de luz blanca" width="1300" height="1950" loading="lazy"><span><b>Receta</b> Armazones desde ${money(min("receta"))}</span></a>
  <a class="dos-s" href="${B}tienda/sol/"><img src="${C}perfil.webp" srcset="${C}perfil-m.webp 800w, ${C}perfil.webp 1300w" sizes="(max-width:800px) 100vw, 50vw" alt="Hombre de perfil con lentes de sol chicos, iluminado en naranja y celeste" width="1300" height="1560" loading="lazy"><span><b>Sol</b> Desde ${money(min("sol"))}</span></a>
</section>

<section class="regalos" aria-labelledby="h-reg" ${temp}>
  <div class="sec-h"><h2 class="t" id="h-reg">Regalos por precio</h2><p>Te los envolvemos para regalo.</p></div>
  <div class="reg-g">${REGALOS.map(r => { const x = P.find(y => y.id === r.id); return `<a href="${B}tienda/?${r.marca ? "marca=" + encodeURIComponent(r.marca) : "hasta=" + r.tope}" style="--f:${r.c}"><b>${r.marca ? `Un ${r.marca}` : `<small>Hasta</small> ${money(r.tope)}`}</b><img src="${foto(x)}" alt="" width="1200" height="900" loading="lazy"><span>${hay(r)} modelos</span></a>` }).join("")}</div>
  <a class="cartel violeta" href="${B}tienda/?marca=Guess"><span><b>Un regalo a la vista</b><small>Lentes Guess desde ${money(Math.min(...P.filter(x => x.b === "Guess").map(x => x.p)))}</small></span><img src="${B}img/campana/regalo.webp" alt="Una mano con manga de Papá Noel sostiene un armazón Guess carey" width="1094" height="900" loading="lazy"></a>
</section>

${asesor(P)}

<section class="pasos" id="receta" aria-labelledby="h-rec">
  <img class="pasos-f" src="${C}armado.webp" srcset="${C}armado-m.webp 750w, ${C}armado.webp 1300w" sizes="(max-width:800px) 100vw, 45vw" alt="Mujer de rulos con lentes de receta finos, junto a un tubo de luz" width="1300" height="1950" loading="lazy">
  <div class="pasos-t"><h2 class="t grande" id="h-rec">Con receta, sin salir de casa</h2>
    <ol><li><b>Elegí el armazón</b><span>Filtrá por forma, marca, color o precio.</span></li><li><b>Mandá la receta</b><span>Una foto por WhatsApp alcanza. Un óptico la revisa antes de armar.</span></li><li><b>Recibilos armados</b><span>Los preparamos en ${CONFIG.diasReceta[0]} a ${CONFIG.diasReceta[1]} días hábiles y el envío es gratis. O los retirás en Las Piedras.</span></li></ol>
    <p class="pasos-p">Armazón y cristales con antirreflejo <b>desde ${money(min("receta") + mono)}</b>, o ${CONFIG.cuotas} cuotas de ${cuota(min("receta") + mono)}.</p>
    <a class="btn pri" href="${B}tienda/receta/">Elegir mi armazón</a></div>
</section>

<section class="marcas" aria-labelledby="h-marcas"><h2 class="t" id="h-marcas">Ray-Ban, Guess y Agostina</h2><div class="marcas-g">
  ${[["Ray-Ban", "marca-ray-ban"], ["Guess", "marca-guess"], ["Agostina Italy", "marca-agostina"]].map(([b, i]) => { const l = P.filter(x => x.b === b); return `<a href="${B}tienda/?marca=${encodeURIComponent(b)}"><img src="${B}img/banners/${i}.webp" alt="${b}" width="1080" height="1350" loading="lazy"><span><b>${l.length} modelos</b> desde ${money(Math.min(...l.map(x => x.p)))}</span></a>` }).join("")}</div></section>

<a class="cartel sol" href="${B}p/20014/"><span><b>El sol te queda bien</b><small>Ray-Ban Clubmaster, ${money(P.find(x => x.id === 20014).p)}</small></span><img src="${B}img/campana/clubmaster.webp" alt="Ray-Ban Clubmaster sobre la arena, junto al mar" width="1225" height="760" loading="lazy"></a>

<section class="pagos" aria-labelledby="h-pagos"><h2 class="t" id="h-pagos">Pagalos como te quede bien</h2>
  <dl><div><dt>${CONFIG.cuotas} cuotas sin interés</dt><dd>Visa, Mastercard, OCA y Mercado Pago.</dd></div><div><dt>BPS</dt><dd>$1.900 de beneficio en monofocales y $4.700 en multifocales, para activos y jubilados.</dd></div><div><dt>FSC y FSM</dt><dd>Hasta 3 UR de descuento. El trámite lo hacemos con vos en la sucursal.</dd></div></dl></section>

<section class="resenas" aria-labelledby="h-res"><div class="res-h"><h2 class="t" id="h-res">Lo que dicen en Google</h2><p><b>${CONFIG.resenas.nota}</b> de promedio en ${CONFIG.resenas.total} reseñas, entre las dos sucursales. Estas son textuales.</p></div>
  <div class="res-g">${RESENAS.map(r => `<figure><blockquote>${esc(r.t)}</blockquote><figcaption>${r.n}, sucursal Pouey</figcaption></figure>`).join("")}</div></section>

<section class="suc" id="sucursales" aria-labelledby="h-suc"><div class="sec-h"><h2 class="t" id="h-suc">Vení a probártelos</h2><p>Control de agudeza visual, ajustes y reparaciones en las dos sucursales de Las Piedras.</p></div>
  <div class="suc-g">${TIENDAS.map(t => `<article><img src="${B}img/local/${t.img}.webp" alt="${t.alt}" width="${t.w}" height="${t.h}" loading="lazy"><h3>${t.n}</h3><p>${t.a}</p><a class="lk" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent("Óptica Amanecer " + t.a)}">Cómo llegar</a></article>`).join("")}</div></section>

<section class="faq" aria-labelledby="h-faq"><h2 class="t" id="h-faq">Preguntas frecuentes</h2><div>${FAQ.map(([q, a]) => `<details name="faq"><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>`;
}
