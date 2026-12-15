"""Imagen para compartir (1200x630): la portada con el logo. Uso: python tools/og.py "<logo.png>" """
import io, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
W, H, NOCHE = 1200, 630, (16, 12, 50)
P = Path(__file__).parent.parent / "public"
c = Image.new("RGB", (W, H), NOCHE)
f = Image.open(P / "img/campana/portada.webp").convert("RGB"); f = f.resize((1010, round(f.height * 1010 / f.width)), Image.LANCZOS).crop((0, 20, 1010, 20 + H))
m = Image.linear_gradient("L").rotate(90, expand=True).resize((330, H)); k = Image.new("L", f.size, 255); k.paste(m, (0, 0)); c.paste(f, (W - 830, 0), k)
t = TTFont(P / "fonts/anybody.woff2"); t = instantiateVariableFont(t, {"wght": 850, "wdth": 120}); t.flavor = None; b = io.BytesIO(); t.save(b); b.seek(0)
d = ImageDraw.Draw(c); tipo = ImageFont.truetype(b, 148); d.text((44, 300), "Se ve", "white", tipo); d.text((44, 418), "venir", "white", tipo)
l = Image.open(sys.argv[1]).convert("L"); m = l.point(lambda v: 0 if v > 235 else min(255, int((235 - v) * 2.4))); m = m.crop(m.getbbox()); m = m.resize((300, round(m.height * 300 / m.width)), Image.LANCZOS)
c.paste(Image.new("RGB", m.size, "white"), (50, 50), m); c.save(P / "img/og.jpg", quality=88)
