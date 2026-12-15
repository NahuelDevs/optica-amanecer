"""Pone una imagen nueva (por ejemplo, de ChatGPT) en su lugar de la web, con el recorte y los tamaños que van.
   Uso:  python tools/nueva.py "C:/Descargas/foto.png" hero
         python tools/nueva.py "C:/Descargas/foto.png" producto:agostina-wd4270-1
   Después: node build.mjs"""
import sys
from PIL import Image, ImageFilter, ImageOps
from fotos import save, producto, OUT
LUGARES = {  # nombre: (carpeta, ancho, alto, tipo)
    "hero": ("nelson", 1400, 1737, "recorte"), "antes": ("nelson", 1400, 1737, "recorte"),
    "balcon": ("nelson", 1400, 791, "dos"), "truco": ("nelson", 1400, 791, "dos"), "sol": ("nelson", 1400, 1737, "dos"),
    **{f"marca-{m}": ("banners", 1080, 1350, "una") for m in ("ray-ban", "guess", "agostina")},
    "guess-regalo-escritorio": ("banners", 1920, 900, "una"), "guess-regalo-movil": ("banners", 1080, 1350, "una"),
    "ray-ban-clubmaster-escritorio": ("banners", 1920, 760, "una"), "ray-ban-clubmaster-movil": ("banners", 1080, 1350, "una"),
    "equipo-local": ("local", 1200, 900, "una"), "cliente-local": ("local", 1200, 900, "una"),
}
f, lugar = sys.argv[1:3]
if lugar.startswith("producto:"):
    n = lugar.split(":", 1)[1]
    if not (OUT / f"p/{n}.webp").exists(): sys.exit(f"No hay ninguna foto de producto llamada {n}. Los nombres están en public/img/p/")
    producto(f, n); sys.exit(f"Listo: public/img/p/{n}.webp")
if lugar not in LUGARES: sys.exit("Lugares posibles: " + ", ".join(LUGARES) + ", producto:<nombre>")
carpeta, w, h, tipo = LUGARES[lugar]
im = Image.open(f)
if tipo == "recorte":
    if im.mode != "RGBA" or im.getchannel("A").getextrema()[0] > 250:    # vino con fondo: se lo sacamos (pip install rembg)
        from rembg import remove, new_session
        im = remove(im.convert("RGB"), session=new_session("isnet-general-use"), alpha_matting=True, alpha_matting_foreground_threshold=250, alpha_matting_background_threshold=15, alpha_matting_erode_size=8)
    im = ImageOps.fit(im, (w, h), Image.LANCZOS, centering=(1, 1))       # pegado abajo a la derecha, como en la portada
    save(im, f"{carpeta}/{lugar}-recorte.webp", w, 84); save(im, f"{carpeta}/{lugar}-recorte-m.webp", 800, 84)
else:
    im = ImageOps.fit(im.convert("RGB"), (w, h), Image.LANCZOS)
    save(im, f"{carpeta}/{lugar}.webp", w, 84)
    if tipo == "dos": save(im, f"{carpeta}/{lugar}-m.webp", 800)
    if lugar == "balcon": save(im.resize((480, 271)).filter(ImageFilter.GaussianBlur(5)), "nelson/balcon-borroso.webp", 480, 70)
print("Listo:", lugar)
