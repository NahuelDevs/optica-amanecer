# Óptica Amanecer

Sitio estático con catálogo, ficha configurable, carrito y pedido. Sin dependencias: solo Node 20 o más nuevo.

```
node build.mjs     # genera docs/
node servir.mjs    # http://localhost:4321/optica-amanecer/
```

GitHub Pages publica la carpeta `docs/` de `main`. Después de cada cambio hay que correr `node build.mjs` y subir también `docs/`.

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Modelos, precios y fotos | `src/catalogo.json` |
| Teléfono, cupón, cuotas, plazos, sucursales, cristales, preguntas | `src/datos.mjs` |
| Modelos ocultos hasta cargarlos en Shopify | `SIN_CARGAR` en `src/datos.mjs` |
| Portada y secciones de inicio | `src/inicio.mjs` |
| Tienda, ficha y pedido | `src/paginas.mjs` |
| Envíos, garantía, cambios, términos | `src/ayuda.json` |
| Cristales que siguen al mouse en la portada | `src/lente.mjs` (WebGL, sin dependencias) |
| Colores y letra | primeras líneas de `src/app.css` |
| Regalos por precio: fechas y topes | `REGALOS` y `TOPES` en `src/datos.mjs` |
| Imágenes nuevas | `PROMPTS-IMAGENES.md`, `referencias/` y `tools/nueva.py` (pide Python con `pillow`, `numpy` y `rembg`) |

## Pasarlo al dominio propio

```
node build.mjs dominio
```

Subir `dist/` al proyecto que hoy sirve el dominio, **conservando su carpeta `/api`**. En ese dominio el botón de compra llama a `/api/shopify-checkout`, y se activan Google Analytics y el píxel de Meta. Si el checkout no responde, o en cualquier otro dominio, el pedido sale por WhatsApp.

La versión de GitHub Pages lleva `noindex` para no competir en Google con el dominio real.

## Tipografía

Anybody, de Tyler Finck, para títulos (`public/fonts/Anybody-OFL.txt`) y Archivo, de Omnibus-Type, para textos (`public/fonts/OFL.txt`). Las dos con licencia SIL OFL.

## Fotos de campaña

Son de Unsplash, con su [licencia](https://unsplash.com/license) de uso comercial gratuito. Los modelos llevan lentes que la óptica no vende, por eso el pie de la web aclara que son ilustrativas. Se reemplazan con `PROMPTS-IMAGENES.md`.

| Archivo en `public/img/campana/` | Original |
|---|---|
| `portada` | https://unsplash.com/photos/RIYhT7MtB2Q |
| `perfil` | https://unsplash.com/photos/eS7mwDGYsLU |
| `receta` | https://unsplash.com/photos/dWq9m57mKeU |
| `armado` | https://unsplash.com/photos/MGGLJCAVvKs |
| `sonrisa` | https://unsplash.com/photos/xD0kliAPnpk |

`regalo` y `clubmaster` salen de los banners que la óptica ya usaba.
