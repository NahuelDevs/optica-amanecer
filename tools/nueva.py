"""Pone una imagen nueva (por ejemplo, de ChatGPT) en su lugar de la web, con el recorte y los tamaños que van.
   Uso:  python tools/nueva.py "C:/Descargas/foto.png" portada
         python tools/nueva.py "C:/Descargas/foto.png" producto:agostina-wd4270-c2
         python tools/nueva.py "C:/Descargas/foto.png" puesto:agostina-wd4270-c2     (foto con modelo: la suma a la ficha)
   Después: node build.mjs"""
import json, sys
from pathlib import Path
from PIL import Image, ImageOps
from fotos import save, producto, OUT
# lugar: carpeta, (ancho, alto), (ancho, alto) de celular o nada, centro del recorte, sin fondo
LUGARES = {
    "portada": ("campana", (2000, 1500), (1000, 1250), (0, .5), False), "receta": ("campana", (1300, 1950), (750, 1125), (.5, .5), False),
    "armado": ("campana", (1300, 1950), (750, 1125), (.5, .5), False), "perfil": ("campana", (1300, 1560), (800, 960), (.5, 1), True),
    "sonrisa": ("campana", (1200, 1200), None, (.5, .4), False), "regalo": ("campana", (1200, 987), None, (.5, .5), False), "clubmaster": ("campana", (1225, 760), None, (.5, .5), False),
    **{f"marca-{m}": ("banners", (1080, 1350), None, (.5, .5), False) for m in ("ray-ban", "guess", "agostina")},
    "equipo-local": ("local", (1200, 900), None, (.5, .5), False), "cliente-local": ("local", (1200, 900), None, (.5, .5), False),
}
if len(sys.argv) != 3: sys.exit(__doc__)
f, lugar = sys.argv[1:3]
if lugar.startswith(("producto:", "puesto:")):
    que, n = lugar.split(":", 1)
    if not (OUT / f"p/{n}.webp").exists(): sys.exit(f"No hay ninguna foto de producto llamada {n}. Los nombres están en public/img/p/")
    if que == "producto": producto(f, n); sys.exit(print(f"Listo: public/img/p/{n}.webp"))
    im = ImageOps.fit(Image.open(f).convert("RGB"), (1200, 900), Image.LANCZOS, centering=(.5, .4)); p = n + "-puesto"
    save(im, f"p/{p}.webp", 1200, 84); save(im, f"p/s/{p}.webp", 560, 80)
    c = Path(__file__).parent.parent / "src/catalogo.json"; t = c.read_text(encoding="utf8"); x = next(x for x in json.loads(t) if n in x["g"])
    if p not in x["g"]:
        v = json.dumps(x["g"], ensure_ascii=False); c.write_text(t.replace(f'"g": {v}', f'"g": {json.dumps(x["g"] + [p], ensure_ascii=False)}'), encoding="utf8", newline="\n")
    sys.exit(print(f"Listo: {p}, sumada a {x['n']} (AM-{x['id']})"))
if lugar not in LUGARES: sys.exit("Lugares posibles: " + ", ".join(LUGARES) + ", producto:<nombre>, puesto:<nombre>")
carpeta, grande, chica, centro, sin_fondo = LUGARES[lugar]
im = ImageOps.exif_transpose(Image.open(f))
if sin_fondo:
    if im.mode != "RGBA" or im.getchannel("A").getextrema()[0] > 250:      # vino con fondo: se lo sacamos (pip install rembg)
        from rembg import remove, new_session
        im = remove(im.convert("RGB"), session=new_session("isnet-general-use"), alpha_matting=True, alpha_matting_foreground_threshold=250, alpha_matting_background_threshold=15, alpha_matting_erode_size=8)
    im = im.crop(im.getchannel("A").getbbox())
    k = min(grande[0] / im.width, grande[1] * .97 / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    c = Image.new("RGBA", grande); c.paste(im, ((grande[0] - im.width) // 2, grande[1] - im.height)); im = c       # apoyado abajo, como en la web
else:
    im = im.convert("RGB")
    if im.width < grande[0] * .75: print(f"Aviso: la imagen mide {im.width} px de ancho y acá conviene {grande[0]} o más.")
for t, s in ((grande, ""), (chica, "-m")):
    if t: save(ImageOps.fit(im, t, Image.LANCZOS, centering=centro), f"{carpeta}/{lugar}{s}.webp", t[0], 84)
print("Listo:", lugar)
