"""Láminas para adjuntar en ChatGPT: cada armazón de la campaña con todas sus vistas, y la paleta.
   Uso: python tools/referencias.py"""
import json
from pathlib import Path
from PIL import Image, ImageDraw
R = Path(__file__).parent.parent; P = R / "public/img/p"; S = R / "referencias"; S.mkdir(exist_ok=True)
LAMINAS = {"mega-wayfarer": 20016, "aviador": 20011, "clubmaster": 20014, "klein-azul": 20034, "ambar": 20038, "mandarina": 20040, "guess-rosa": 20021, "guess-rojo": 20026}
C = {x["id"]: x for x in json.loads((R / "src/catalogo.json").read_text(encoding="utf8")) if isinstance(x, dict)}
for n, i in LAMINAS.items():
    f = [P / (Path(g).stem + ".webp") for g in C[i]["g"]][:4]; f = [x for x in f if x.exists()]
    w = 2 if len(f) > 1 else 1; h = -(-len(f) // w); k = Image.new("RGB", (w * 1200, h * 900), "white")
    for j, x in enumerate(f): k.paste(Image.open(x).convert("RGB"), (j % w * 1200, j // w * 900))
    k.thumbnail((2000, 2000)); k.save(S / f"{n}.png", optimize=True); print(n, len(f), "vistas", k.size)
T = [(0, "#100c32"), (.3, "#2a1a78"), (.5, "#5b3df5"), (.68, "#b03ac0"), (.82, "#ff5a5f"), (.93, "#ff8a1f"), (1, "#ffd98a")]
rgb = lambda c: tuple(int(c[j:j + 2], 16) for j in (1, 3, 5)); g = Image.new("RGB", (1536, 640)); d = ImageDraw.Draw(g)
for y in range(640):
    t = y / 639; a, b = next((T[j], T[j + 1]) for j in range(len(T) - 1) if t <= T[j + 1][0]); u = (t - a[0]) / (b[0] - a[0])
    d.line([(0, y), (1536, y)], fill=tuple(round(p + (q - p) * u) for p, q in zip(rgb(a[1]), rgb(b[1]))))
g.save(S / "paleta.png")
