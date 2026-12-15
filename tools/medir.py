"""Mide líneas de afiche: para cada (texto, ancho wdth) da el tamaño en cqw para que ocupe 100 del contenedor."""
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
for a in sys.argv[1:]:
    t,w=a.rsplit(":",1); f=instantiateVariableFont(TTFont("public/fonts/archivo.woff2"),{"wdth":float(w),"wght":900})
    c=f.getBestCmap();h=f["hmtx"];u=f["head"].unitsPerEm
    adv=sum(h[c[ord(x)]][0] for x in t)/u-.02*len(t)
    print(f"{t} wdth {w}: {100/adv:.2f}cqw  cap {f['OS/2'].sCapHeight/u:.3f} alto {100/adv*f['OS/2'].sCapHeight/u:.1f}")
