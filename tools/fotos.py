"""Funciones compartidas: guardar en WebP y emparejar fotos de producto"""
from pathlib import Path
import numpy as np
from PIL import Image
OUT = Path(__file__).parent.parent / "public" / "img"
def save(im, rel, w, q=82):
    f = OUT / rel; f.parent.mkdir(parents=True, exist_ok=True)
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(f, "WEBP", quality=q, method=6)

def producto(f, n=None):
    im = Image.open(f).convert("RGB"); a = np.asarray(im).astype(np.float32)
    a = np.clip((a - 0) * (255 / 244), 0, 255)                     # los casi blancos pasan a blanco puro
    g = a.min(axis=2); m = g < 225
    ys, xs = np.where(m)
    x0, x1 = np.percentile(xs, [.05, 99.95]).astype(int); y0, y1 = np.percentile(ys, [.05, 99.95]).astype(int)
    im = Image.fromarray(a.astype(np.uint8)).crop((max(x0-6,0), max(y0-6,0), min(x1+6,im.width), min(y1+6,im.height)))
    W, H = 1200, 900; k = min(W * .88 / im.width, H * .82 / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    c = Image.new("RGB", (W, H), "white"); c.paste(im, ((W - im.width)//2, (H - im.height)//2))
    n = n or Path(f).stem; save(c, f"p/{n}.webp", 1200, 84); save(c, f"p/s/{n}.webp", 560, 80)
