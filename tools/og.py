"""Imagen para compartir (1200x630): Don Nelson sobre naranja con el logo. Uso: python tools/og.py "<logo.png>" """
import sys
from PIL import Image
c = Image.new("RGB", (1200, 630), "#f28c0f")
n = Image.open("public/img/nelson/hero-recorte.webp"); k = 760 / n.height
n = n.resize((round(n.width * k), 760)); c.paste(n, (1200 - n.width, 10), n)
l = Image.open(sys.argv[1]).convert("L")
m = l.point(lambda v: 0 if v > 235 else min(255, int((235 - v) * 2.4))); m = m.crop(m.getbbox())
m = m.resize((560, round(m.height * 560 / m.width))); c.paste(Image.new("RGB", m.size, "#0f2238"), (50, (630 - m.height) // 2), m)
c.save("public/img/og.jpg", quality=88)
