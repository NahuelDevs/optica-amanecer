"""Prepara las imágenes de la web. Uso: python tools/imagenes.py <carpeta con img/ original>
   - productos: fondo blanco parejo, armazón centrado y siempre del mismo ancho, WebP 1200 y 560
   - Don Nelson: recorte sin fondo (rembg) para la portada
   - campañas y marcas: WebP en dos tamaños"""
import sys
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps
from fotos import save, producto
SRC = Path(sys.argv[1])
solo = sys.argv[2] if len(sys.argv) > 2 else ""
if solo in ("", "productos"):
    for f in sorted((SRC / "real").glob("*.jpg")): producto(f)
if solo in ("", "campana"):
    from rembg import remove, new_session
    s = new_session("isnet-general-use")
    for n in ("hero", "antes"):
        c = remove(Image.open(SRC / f"nelson/{n}.jpg").convert("RGB"), session=s, alpha_matting=True, alpha_matting_foreground_threshold=250, alpha_matting_background_threshold=15, alpha_matting_erode_size=8)
        for w, suf in ((1400, ""), (800, "-m")): save(c, f"nelson/{n}-recorte{suf}.webp", w, 84)
    for n in ("balcon", "sol", "truco", "antes"):
        im = Image.open(SRC / f"nelson/{n}.jpg").convert("RGB"); save(im, f"nelson/{n}.webp", 1400); save(im, f"nelson/{n}-m.webp", 800)
        if n == "balcon": save(im.resize((480, round(480*im.height/im.width))).filter(ImageFilter.GaussianBlur(5)), "nelson/balcon-borroso.webp", 480, 70)
    for n in ("marca-ray-ban","marca-guess","marca-agostina","guess-regalo-escritorio","guess-regalo-movil","ray-ban-clubmaster-escritorio","ray-ban-clubmaster-movil"):
        save(Image.open(SRC / f"banners/{n}.webp").convert("RGB"), f"banners/{n}.webp", 1920, 84)
    for n in ("equipo-local","cliente-local"):
        im = Image.open(SRC / f"ig/{n}.jpg").convert("RGB")
        save(ImageOps.mirror(im) if n == "equipo-local" else im, f"local/{n}.webp", 915)   # la original vino espejada: el cartel se leía al revés
