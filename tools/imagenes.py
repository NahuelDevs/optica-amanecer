"""Prepara las fotos originales. Uso: python tools/imagenes.py <carpeta con img/ original>
   - productos: fondo blanco parejo, armazón centrado y siempre del mismo ancho, WebP 1200 y 560
   - marcas y local"""
import sys
from pathlib import Path
from PIL import Image, ImageOps
from fotos import save, producto
SRC = Path(sys.argv[1])
for f in sorted((SRC / "real").glob("*.jpg")): producto(f)
for n in ("marca-ray-ban", "marca-guess", "marca-agostina"): save(Image.open(SRC / f"banners/{n}.webp").convert("RGB"), f"banners/{n}.webp", 1920, 84)
for n in ("equipo-local", "cliente-local"):
    im = Image.open(SRC / f"ig/{n}.jpg").convert("RGB")
    save(ImageOps.mirror(im) if n == "equipo-local" else im, f"local/{n}.webp", 915)   # la original vino espejada: el cartel se leía al revés
