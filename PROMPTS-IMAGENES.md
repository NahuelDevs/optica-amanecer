# Prompts para ChatGPT: imágenes de Óptica Amanecer

Están escritos con el orden que recomienda la [guía oficial de OpenAI](https://developers.openai.com/api/docs/guides/image-prompting): escena, sujeto, detalles y límites, con el papel de cada foto adjunta dicho de forma explícita.

## Cómo usarlos

1. Abrí un chat nuevo por imagen. Adjuntá las fotos que dice cada prompt y pegá el texto completo.
2. Si algo sale mal, no empieces de cero. Pedí un solo cambio: «Cambiá solo X. Todo lo demás queda idéntico: cara, lentes, luz, encuadre y fondo».
3. Descargá en PNG y ponela en la web:

```
python tools/nueva.py "C:\ruta\de\la\foto.png" hero
node build.mjs
```

El comando recorta a la medida, saca el fondo si hace falta y genera las versiones de celular. La palabra final es el «Lugar» de cada prompt.

**Antes de publicar, mirá siempre:** cinco dedos por mano, dos patillas, lentes simétricos, marca bien escrita, carteles en español y que el armazón sea el mismo que se vende.

## Por dónde empezar

| Orden | Imagen | Por qué |
|---|---|---|
| 1 | Truco (prompt 3) | El cartel actual dice «BAR DO BAIRRO», en portugués |
| 2 | Fotos Agostina (prompts 8 y 9) | Se ven la pegatina del cristal y el aro de luz del celular |
| 3 | Lentes puestos (prompt 10) | Hoy ningún producto se ve en una cara, y es lo que más ayuda a elegir |
| 4 | Local y equipo (prompt 11) | Las fotos actuales miden 915 px y 515 px de ancho: se ven blandas en pantalla grande |

---

## Don Nelson

Adjuntá siempre `public/img/nelson/hero-recorte.webp` como **Imagen 1**: es lo que mantiene la misma cara.

Este bloque va al principio de cada prompt de Nelson. Ya está incluido en los que siguen.

> La Imagen 1 es Don Nelson, un personaje de ficción. Mantené exactamente su identidad: unos 75 años, cara angosta, piel curtida con arrugas y poros visibles, bigote blanco tupido, cejas canosas pobladas, boina gris oscura de lana con trama fina.

### 1. Portada
**Lugar:** `hero` · **Formato:** vertical 4:5, fondo transparente · **Adjuntar:** Imagen 1

```
Foto publicitaria realista para la portada de una óptica uruguaya. Vertical 4:5.

SUJETO: La Imagen 1 es Don Nelson, un personaje de ficción. Mantené exactamente su identidad: unos 75 años, cara angosta, piel curtida con arrugas y poros visibles, bigote blanco tupido, cejas canosas pobladas, boina gris oscura de lana con trama fina. Lleva lentes de acetato negro, rectangulares y gruesos, bien apoyados en la nariz; a través de los cristales se ven los ojos nítidos, sin reflejos.

ACCIÓN: De la cintura para arriba, inclinado hacia la cámara desde la derecha del cuadro, como si acabara de leer algo muy chico desde muy lejos. Una ceja levantada y media sonrisa cómplice. Sostiene un mate de calabaza con bombilla de alpaca a la altura del pecho, con las dos manos.

ROPA: Cardigan de lana beige con textura gruesa, camisa a cuadros chicos blanca y negra.

LUZ: Estudio. Luz principal suave desde la izquierda, contraluz leve en la boina y el hombro. Colores naturales, cálidos.

ENCUADRE: El cuerpo toca el borde derecho y el inferior. Queda aire a la izquierda y arriba de la boina.

FONDO: Transparente, con canal alfa. Sujeto aislado, sin sombra proyectada ni halo en el borde de la lana.

LÍMITES: Sin texto, sin logos, sin marca de agua. Piel real, sin alisar.
```

### 2. Balcón (sección donde pasás los lentes por la foto)
**Lugar:** `balcon` · **Formato:** horizontal 16:9 · **Adjuntar:** Imagen 1

La web la desenfoca y la muestra nítida solo dentro de los lentes. Cuantos más detalles chicos para descubrir, mejor funciona.

```
Foto cinematográfica realista, horizontal 16:9, con TODO el cuadro en foco, de adelante al fondo (profundidad de campo total).

SUJETO: La Imagen 1 es Don Nelson, un personaje de ficción. Mantené exactamente su identidad: cara angosta, piel curtida, bigote blanco tupido, cejas canosas, boina gris oscura, lentes negros rectangulares, cardigan beige y camisa a cuadros chicos.

ESCENA: Tercio izquierdo: Nelson asomado a un balcón de hierro trabajado, en una casa antigua de Las Piedras, Uruguay, con el mate en la mano, estirando el cuello para leer algo lejísimos. Los dos tercios de la derecha: una calle arbolada con plátanos que se aleja en perspectiva, al atardecer.

DETALLES PARA DESCUBRIR, todos nítidos y chicos, repartidos por la calle: un gato en una ventana, una señora con bolsa de feria, un perro que cruza, dos vecinos que conversan con termo bajo el brazo, ropa colgada, un auto antiguo estacionado con matrícula ilegible, una pelota en el cordón, malvones rojos en el balcón.

LUZ: Sol bajo y dorado desde el fondo a la derecha, cielo celeste con nubes finas, sombras largas.

LÍMITES: El tercio inferior izquierdo tiene que ser oscuro y tranquilo, porque ahí va un título blanco. Sin texto legible, sin números, sin logos. Manos con cinco dedos.
```

### 3. Truco, corregida
**Lugar:** `truco` · **Formato:** horizontal 16:9 · **Adjuntar:** `public/img/nelson/truco.webp` como Imagen 1

```
Editá la Imagen 1. Cambiá solo estas dos cosas:

1. El cartel de la pared que dice "BAR DO BAIRRO" ahora dice exactamente "BAR DEL BARRIO", con la misma tipografía, desgaste, tamaño, perspectiva y luz.
2. Las cartas que se ven de frente pasan a ser de baraja española de 40 cartas: espadas, copas, oros y bastos, con números del 1 al 7 y del 10 al 12, y dibujos tradicionales bien definidos. Cada carta es distinta de las otras.

Todo lo demás queda idéntico: las tres caras, los lentes, la ropa, las manos, los vasos, el anotador, la pizarra que dice "TRUCO", el encuadre, la luz y el color. No agregues nada.
```

### 4. Sol, para el verano
**Lugar:** `sol` · **Formato:** vertical 4:5 · **Adjuntar:** Nelson (Imagen 1) y `public/img/p/` del Ray-Ban Aviator dorado (Imagen 2)

```
Foto publicitaria realista, vertical 4:5.

REFERENCIAS: Imagen 1 = identidad de Don Nelson, un personaje de ficción: misma cara, bigote blanco, cejas y boina. Imagen 2 = los lentes de sol que lleva puestos: copiá exacta la forma, el metal dorado, el doble puente y el color verde del cristal.

ESCENA: Nelson sentado en una reposera de lona a rayas, en una playa de Canelones, Uruguay, con arena clara, médanos con pasto y el río de fondo. Camisa hawaiana de manga corta, termo bajo el brazo y mate en la mano. Mira a cámara por encima del aviador, muy serio, como una estrella de cine.

LUZ: Sol de media tarde, directo y cálido, sombras definidas. Color natural de película de 35 mm, con grano muy fino.

ENCUADRE: De la cintura para arriba, cara en el tercio superior. Dejá tranquilo el cuarto inferior izquierdo: ahí va una etiqueta de producto.

LÍMITES: En el reflejo de los cristales, solo cielo y arena. Sin texto, sin otras marcas, sin gente en primer plano.
```

### 5. Nelson con los lentes rotos
**Lugar:** `antes` · **Formato:** vertical 4:5, fondo transparente · **Adjuntar:** `public/img/nelson/antes.webp`

```
Foto publicitaria realista, vertical 4:5, fondo transparente con canal alfa.

La Imagen 1 define la identidad, la ropa y la luz de Don Nelson, un personaje de ficción. Mantenelas exactas.

ACCIÓN: Nelson sostiene una receta de óptica de papel con el brazo completamente estirado y echa la cabeza hacia atrás para leerla, con los ojos entrecerrados y la boca apenas abierta. Lleva lentes viejos con el puente pegado con cinta blanca.

ENCUADRE: De la cintura para arriba. El cuerpo toca el borde derecho y el inferior; el papel queda entero dentro del cuadro, a la izquierda.

LÍMITES: El papel se ve de atrás, sin texto. Sujeto aislado, sin sombra ni halo. Manos con cinco dedos.
```

---

## Marcas y campañas

### 6. Afiches de marca
**Lugar:** `marca-ray-ban`, `marca-guess` o `marca-agostina` · **Formato:** vertical 4:5 · **Adjuntar:** dos fotos de `public/img/p/` de esa marca

```
Fotografía de producto premium, vertical 4:5, para el afiche de una marca de lentes.

REFERENCIAS: Imagen 1 = armazón de arriba. Imagen 2 = armazón de abajo. Son productos reales en venta: copiá exactos la forma, las proporciones, el color, los herrajes y los logos. No rediseñes nada.

ESCENA: [ELEGÍ UNA]
- Ray-Ban: los lentes apoyados en dos escalones de piedra arenisca, con mar verde azulado desenfocado detrás.
- Guess: los lentes apoyados sobre satén bordó con pliegues amplios.
- Agostina: los lentes apoyados sobre papel celeste y crema, con formas curvas grandes.

LUZ: Sol lateral duro, una sola dirección, sombras nítidas y largas. Los cristales dejan pasar luz de color sobre la superficie.

ENCUADRE: Los dos lentes en tres cuartos, enteros, ocupando el 85 % del ancho. El quinto superior queda liso para poner el logo después.

LÍMITES: Sin texto agregado, sin manos, sin otros objetos. Patillas y bisagras correctas.
```

El logo de la marca conviene ponerlo después, en Canva o Photoshop, con el archivo oficial. Si lo dibuja la IA, suele salir con errores.

### 7. Navidad y Reyes en verano
**Lugar:** `guess-regalo-escritorio` (pedila 2:1) y `guess-regalo-movil` (pedila 4:5) · **Adjuntar:** foto del armazón Guess

La actual muestra pinos con nieve. Acá en diciembre hace 30 grados, y esta versión es más nuestra.

```
Foto publicitaria realista de Navidad en verano, en Uruguay. Horizontal 2:1.

REFERENCIA: Imagen 1 = el armazón que se regala. Copiá exactos la forma, el carey y el herraje de la patilla.

ESCENA: Noche cálida en un patio con parral y guirnaldas de luces. Una mano con manga roja de Papá Noel arremangada, transpirada por el calor, sostiene el armazón hacia la cámara desde la derecha. A través de los cristales, el patio se ve nítido: una mesa larga con mantel, sidra, pan dulce y familia. Fuera de los cristales, todo está desenfocado.

LUZ: Guirnaldas cálidas contra un cielo azul profundo, recién anochecido.

ENCUADRE: El armazón en el centro-derecha, grande. El 40 % izquierdo queda oscuro y liso para un título blanco.

LÍMITES: Sin nieve, sin pinos, sin texto. Cinco dedos. Las caras del fondo no se distinguen.
```

---

## Fotos de producto

Acá el armazón tiene que quedar **igual al real**: es lo que la persona recibe. Editá, no generes de cero. Si la forma, el color o un herraje cambia, descartá la imagen.

### 8. Sacar la pegatina «Agostina Italy» del cristal
**Lugar:** `producto:NOMBRE` · **Formato:** 4:3 · **Adjuntar:** la foto, una por vez

```
Editá esta foto de producto. Cambiá solo una cosa: borrá el logo impreso "Agostina Italy" del cristal de demostración y dejá ese cristal limpio y transparente, igual que el otro, mostrando lo que hay detrás.

Todo lo demás queda idéntico: forma del armazón, grosor, color, veta, brillos, tornillos, bisagras, patillas, sombra, ángulo y tamaño en el cuadro. Fondo blanco puro #FFFFFF. No mejores, no redondees y no corrijas el armazón. Mantené los textos grabados en las patillas.
```

Fotos que la necesitan, entre los modelos a la venta:

`agostina-wd4270-c2-frente`, `agostina-wd4270-c2-tres-cuartos`, `agostina-wd4270-c2`, `agostina-wd4145-c2-frente`, `agostina-wd4145-c2-tres-cuartos`, `agostina-wd4145-c2`, `agostina-wd1250-c3`, `agostina-wd2266-c3-frente`, `agostina-wd2266-c3-tres-cuartos`, `agostina-wd2266-c3`, `agostina-wd1587p-c2-frente`, `agostina-wd1587p-c2-tres-cuartos`, `agostina-wd1587p-c2`, `agostina-wd1500-c4`, `agostina-wd1500-c4-1`, `agostina-wd1448p-c3`, `agostina-wd1448p-c3-1`

### 9. Sacar el reflejo del aro de luz en los de sol
**Lugar:** `producto:NOMBRE` · **Formato:** 4:3 · **Adjuntar:** la foto, una por vez

```
Editá esta foto de producto. Cambiá solo los reflejos de los cristales: borrá los semicírculos de puntos blancos y las rayas blancas. En su lugar, dejá un degradé suave y continuo con el mismo color y la misma oscuridad que ya tiene cada cristal, más un único brillo difuso y tenue arriba.

Todo lo demás queda idéntico: forma, color y espesor del armazón, puente, herrajes, patillas, transparencia del cristal, sombra, ángulo y tamaño en el cuadro. Fondo blanco puro #FFFFFF. No rediseñes el producto.
```

Fotos: `agostina-sda3025-c2`, `agostina-sda3025-c2-1`, `agostina-sdm2013-c2`, `agostina-sdm2013-c2-1`, `agostina-al7002-c2`. En `agostina-wd1587p-c2`, `agostina-wd1448p-c3` y `agostina-wd1448p-c3-1` hay que sacar las dos cosas: primero la pegatina y después el reflejo.

### 10. Lentes puestos
**Formato:** vertical 4:5 · **Adjuntar:** la foto de frente (Imagen 1) y la de tres cuartos (Imagen 2)

```
Retrato de catálogo realista, vertical 4:5.

PRODUCTO: Las Imágenes 1 y 2 muestran el mismo armazón real, de frente y de tres cuartos. La persona lo lleva puesto. Copiá exactos la forma, el color, el grosor, el puente y los herrajes. Tamaño realista: el ancho del armazón es apenas menor que el de la cara, y las pupilas quedan centradas en los cristales.

PERSONA: [mujer de 35 años, cara redonda, pelo castaño atado, pecas], uruguaya, de aspecto común y real. No se parece a ninguna persona conocida. Expresión tranquila, mirada a cámara. Piel con poros, sin retoque.

ROPA Y FONDO: Remera lisa azul marino. Fondo liso [celeste #E1EBF1 si es de receta / manteca #FFE9C4 si es de sol].

LUZ: Ventana grande desde la izquierda, suave. Cristales sin reflejos, ojos visibles.

ENCUADRE: De los hombros para arriba, cabeza completa, centrada.

LÍMITES: Sin texto, sin joyas, sin pelo tapando el armazón.
```

Cambiá solo la línea PERSONA para cubrir todas las caras del selector:
- Ovalada: hombre de 28 años, barba corta, pelo enrulado negro
- Redonda: mujer de 35 años, pelo castaño atado, pecas
- Cuadrada: hombre de 52 años, mandíbula marcada, canas
- Corazón: mujer de 24 años, frente ancha, mentón fino, pelo corto
- Alargada: mujer de 63 años, pelo gris lacio hasta los hombros

Para sumarla a la web, guardala en `public/img/p/` y agregá su nombre al campo `g` del modelo en `src/catalogo.json`. Aclarale a la gente que es una imagen ilustrativa.

---

## Local y redes

### 11. Mejorar las fotos reales del local
**Lugar:** `equipo-local` o `cliente-local` · **Formato:** horizontal 4:3 · **Adjuntar:** la foto original, sin recortar

```
Mejorá esta foto real de una óptica, sin cambiar lo que pasó en ella.

CAMBIÁ SOLO: nitidez y ruido; balance de blancos hacia un tono neutro apenas cálido; luz más pareja, sin zonas quemadas; líneas verticales derechas; y bajá un poco la luz de la pared del fondo para que se destaque la persona.

NO CAMBIES: la cara, la expresión, el cuerpo, la edad, el pelo, la ropa, los armazones, el mobiliario ni los carteles. No inventes objetos ni personas.

Formato horizontal 4:3. Si falta imagen a los costados, extendé la pared de armazones con los mismos estantes.
```

Siempre es mejor una foto nueva: celular en horizontal, de día, con todas las luces prendidas y la lente limpia. Pedile permiso a quien salga.

### 12. Historia de Instagram con Nelson
**Formato:** vertical 9:16 · **Adjuntar:** Nelson (Imagen 1)

```
Afiche publicitario, vertical 9:16, estilo cartel de vía pública.

FONDO: Naranja liso #F28C0F, sin degradé ni textura.

SUJETO: La Imagen 1 es Don Nelson, un personaje de ficción. Misma cara, bigote, boina, lentes negros y cardigan. Asoma desde abajo, de los hombros para arriba, enorme, y se baja apenas los lentes para mirar directo a cámara. Ocupa la mitad inferior.

TEXTO: En la mitad superior, en tres líneas, sans serif condensada ultra negrita, mayúsculas, azul noche #0F2238, alineado a la izquierda y ocupando casi todo el ancho:
"TE VI"
"MIRANDO"
"ESA PATENTE"

LÍMITES: Ese es el único texto, escrito exactamente así. Sin logos, sin íconos, sin sombras en las letras. Dejá libre el 12 % de arriba y el 15 % de abajo.
```

Otros textos: «NO ES LA LETRA CHICA. / SOS VOS.» / «¿CUÁNTOS DEDOS VES? / YO, TODOS.» / «MI NIETO PREGUNTA. / YO LEO.»

### 13. Imagen para cuando comparten el enlace
**Lugar:** `public/img/og.jpg` · **Formato:** 1200 × 630

Se arma sola con la portada y el logo: `python tools/og.py "../LOGO OPTICA AMANECER 2026.png"`. Volvé a correrlo cuando cambies la portada.

---

## El estilo, en una línea por regla

- **Colores:** naranja #F28C0F, azul noche #0F2238, celeste #E1EBF1 para receta, manteca #FFE9C4 para sol.
- **Luz:** una sola dirección, natural o de estudio, siempre cálida. Nunca neón ni azulada.
- **Nelson:** gana siempre por ver mejor que el resto. Es serio y pícaro, no un payaso. Nadie se ríe de él.
- **Uruguay:** mate, termo, feria, plátanos, truco con baraja española. Carteles en español.
- **Prohibido:** piel de plástico, sonrisas de banco de imágenes, reflejos que tapen los ojos, logos dibujados por la IA.
