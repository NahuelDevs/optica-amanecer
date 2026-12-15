# Prompts para ChatGPT: campaña «De la noche al amanecer»

Cada foto es un minuto distinto de la misma madrugada. La portada es violeta, de noche. La tienda ya tiene un filo de coral. Sol es naranja pleno. Así, con modelos y lentes distintos, todo se ve de la misma marca.

**Qué cambió respecto de la versión anterior**

- Ya no está Don Nelson. Hay cuatro modelos inventados que se repiten en toda la web.
- Todos llevan **lentes que vendés**, copiados de tus fotos. Las de hoy son de banco de imágenes y muestran armazones que no tenés.
- Cada prompt está hecho para su lugar: dónde va el título, qué parte se recorta en el celular y qué color tiene que tocar el borde.
- Después de cada uno está la corrección para el error más probable, lista para pegar.

Siguen la [guía oficial de OpenAI](https://developers.openai.com/api/docs/guides/image-prompting): resultado, sujeto, detalles visibles, límites y el papel de cada imagen adjunta. No los pude probar en tu ChatGPT, así que contá con dos o tres intentos por foto.

---

## Cómo usarlos

1. Hacé primero el **prompt 0** (los modelos) y guardá el resultado como `modelos.png`.
2. Para cada foto, abrí un chat nuevo, adjuntá las imágenes **en el orden que dice** y pegá el texto entero. Las referencias están en la carpeta `referencias/`.
3. Si salió casi bien, no empieces de nuevo: pegá la corrección. Pedí una sola cosa por mensaje.
4. Descargá la imagen y ponela en la web. El comando la recorta, saca el fondo si hace falta y arma la versión de celular:

```
python tools/nueva.py "C:\ruta\foto.png" portada
node build.mjs
```

### Por dónde empezar

| Orden | Foto | Lugar | Por qué |
|---|---|---|---|
| 1 | Los cuatro modelos | | Sin esto, las caras cambian de una foto a otra |
| 2 | Portada | `portada` | Es lo primero que se ve |
| 3 | Receta y Sol | `receta`, `perfil` | Son las dos puertas de entrada a la tienda |
| 4 | Lentes puestos, 8 modelos | `puesto:…` | Hoy ningún producto se ve en una cara, y es lo que más ayuda a decidir |
| 5 | Limpiar fotos Agostina | `producto:…` | Se ven la pegatina y el aro de luz |
| 6 | El resto | | |

### Antes de publicar, mirá esto

- [ ] El armazón es **igual** al de la referencia: forma, color, grosor, remaches y herrajes.
- [ ] Dos patillas, que pasan por arriba de las orejas. Puente apoyado en la nariz.
- [ ] Las pupilas se ven y están centradas en los cristales, salvo en los de sol.
- [ ] Cinco dedos por mano.
- [ ] Ningún texto inventado. Si el logo de la patilla salió mal escrito, pedí que lo borre.
- [ ] La piel tiene poros. Si parece de plástico, usá la corrección C.

---

## 0. Los cuatro modelos

**Formato:** horizontal 3:2 · **Adjuntar:** nada

```
Lámina de casting fotográfica, horizontal 3:2, para una campaña de anteojos. Fotografía real de estudio.

Cuatro personas adultas inventadas, que no se parecen a nadie conocido, una al lado de la otra en cuatro columnas iguales. Cada columna tiene dos fotos de la misma persona: arriba, de frente; abajo, en tres cuartos. De los hombros para arriba, sin anteojos, cara descubierta.

COLUMNA 1, VERA: 27 años, piel trigueña, pelo negro lacio hasta los hombros con raya al medio, cejas gruesas, cara ovalada, labios llenos, un lunar chico bajo el ojo izquierdo.
COLUMNA 2, BRUNO: 30 años, piel clara con pecas leves, pelo castaño oscuro corto peinado hacia atrás, mandíbula cuadrada, barba de tres días, nariz recta.
COLUMNA 3, INÉS: 34 años, piel morena, pelo enrulado con volumen, castaño con puntas más claras, cara redonda, pómulos marcados, separación mínima entre los dientes de arriba.
COLUMNA 4, TEO: 24 años, piel negra, pelo afro muy corto, cara alargada, pestañas largas, un aro chico de plata en la oreja derecha.

ROPA: los cuatro con remera lisa gris oscura.
FONDO Y LUZ: gris claro liso, luz pareja y suave, la misma en las ocho fotos.
PIEL: real, con poros, vello fino y pequeñas asimetrías. Sin retoque.
LÍMITES: sin texto, sin nombres escritos, sin números, sin logos.
```

> **Corrección:** «En la columna [N], la foto de abajo no es la misma persona que la de arriba. Rehacé solo esa, con la misma cara, edad, pelo y tono de piel que la de arriba. Las otras siete fotos quedan idénticas.»

---

## Fotos de campaña

### 1. Portada: 5:10, todavía de noche

**Lugar:** `portada` · **Formato:** horizontal 4:3 · **Lentes:** Ray-Ban Mega Wayfarer, $11.900
**Adjuntar:** 1 `modelos.png` · 2 `referencias/mega-wayfarer.png` · 3 `referencias/paleta.png`

En la web el borde izquierdo se funde con el azul noche del título, y unos cristales de color siguen al mouse por encima de la foto. Por eso la cara va grande, el fondo es liso y el pelo tiene brillo: es lo que se deforma lindo detrás del cristal.

```
Fotografía de campaña de moda, hiperrealista, horizontal 4:3, para la portada de una óptica.

PAPEL DE CADA IMAGEN
Imagen 1: identidad. La modelo es VERA, la primera columna. Misma cara, pelo, piel y lunar.
Imagen 2: producto. Son los anteojos de sol que lleva puestos. Copiá exactos la forma, el grosor del acetato negro brillante, los dos remaches plateados de cada punta, las patillas anchas y el verde oscuro de los cristales.
Imagen 3: solo la paleta de luz. No copies su degradé como fondo.

ENCUADRE: primer plano muy cerrado, de las cejas al cuello. La cara ocupa el 70 % del alto y está en la mitad izquierda del cuadro, en tres cuartos, mirando hacia la izquierda con el mentón apenas levantado. El pelo lacio cae por la mitad derecha y llega hasta el borde. Una mano lo aparta detrás de la oreja, en el extremo derecho.

LUZ, lo más importante de la foto: una luz grande violeta #5B3DF5 desde la izquierda y arriba, que modela el pómulo, la nariz y los labios. Una luz angosta coral #FF5A5F desde atrás a la derecha, que prende el borde del pelo y los dedos. El resto cae en sombra azul noche. Un solo reflejo alargado y suave sobre el canto superior del armazón.

ROPA Y PIEL: campera de nailon lila mate con costuras visibles. Labios color ciruela satinado. Piel con poros, vello fino y brillo natural.

FONDO: azul noche liso #100C32, sin textura ni objetos. El 15 % izquierdo queda vacío y exactamente de ese color.

EXPRESIÓN: segura, boca apenas entreabierta, sin sonreír.

LÍMITES: un solo par de anteojos. Sin texto, sin logos fuera del producto, sin neones visibles, sin humo, sin destellos de lente, sin lluvia.
```

> **Si el armazón no es igual:** «Cambiá solo los anteojos para que coincidan exactamente con la Imagen 2: patillas anchas, acetato grueso, dos remaches por punta y cristales verde oscuro. Cara, pelo, mano, luz, fondo y encuadre quedan idénticos.»
>
> **Si la luz quedó sucia o muy rosada:** «Cambiá solo el color de la luz. Principal violeta puro #5B3DF5 desde la izquierda, borde coral #FF5A5F solo en el pelo de la derecha, sombras azul noche #100C32. Nada más cambia.»

### 2. Receta: 5:40, se prenden las luces

**Lugar:** `receta` · **Formato:** vertical 2:3 · **Lentes:** Agostina Klein azul, $6.900
**Adjuntar:** 1 `modelos.png` · 2 `referencias/klein-azul.png`

Abajo va «Receta» en letras enormes que cruzan la foto.

```
Fotografía editorial de moda, hiperrealista, vertical 2:3.

PAPEL DE CADA IMAGEN
Imagen 1: identidad. La modelo es INÉS, la tercera columna.
Imagen 2: producto, cuatro vistas del mismo armazón de receta. Copiá exactos la forma cuadrada, el azul intenso translúcido, las dos barras metálicas de cada punta y el grosor. El logo del cristal es una pegatina: no va. Los cristales son transparentes.

ESCENA: Inés de las rodillas para arriba, en un pasillo de paneles metálicos gris azulado con tres tubos de luz blanca verticales empotrados en la pared. Se acomoda los anteojos con la punta de los dedos de la mano derecha, sin tapar el armazón, y se ríe de algo fuera de cuadro.

ROPA: campera amplia naranja #FF8A1F de tela técnica con pliegues marcados, musculosa gris piedra.

LUZ: los tubos dan una luz blanca fría de borde en los dos hombros y en los rulos. Una luz suave y neutra de frente mantiene natural el tono de piel. El naranja de la campera es lo más saturado de la foto y el azul del armazón, lo segundo.

ENCUADRE: cámara a la altura del pecho. La cara está entre el 30 % y el 45 % del alto, centrada, y mide por lo menos un sexto del ancho. El 35 % inferior es solo campera y sombra, sin manos ni detalles, porque encima va un título blanco.

LÍMITES: ojos visibles y sin reflejos en los cristales. Sin texto, sin carteles, sin otras personas.
```

> **Si los ojos quedan tapados:** «Cambiá solo los reflejos de los cristales: dejalos transparentes, con los dos ojos nítidos y un brillo muy fino en el borde superior. Nada más cambia.»

### 3. Sol: 7:10, pleno sol

**Lugar:** `perfil` · **Formato:** vertical 5:6, fondo transparente · **Lentes:** Ray-Ban Aviator, $11.900
**Adjuntar:** 1 `modelos.png` · 2 `referencias/aviador.png` · 3 `referencias/paleta.png`

La web pone el violeta detrás. Por eso va recortado, con luz naranja de frente y turquesa atrás: contrasta con el fondo y el borde no se pierde.

```
Retrato de campaña hiperrealista, vertical 5:6, con fondo completamente transparente (canal alfa).

PAPEL DE CADA IMAGEN
Imagen 1: identidad. El modelo es BRUNO, la segunda columna.
Imagen 2: producto. Anteojos de sol aviador de metal dorado fino. Copiá exactos el doble puente, la forma de gota, el grosor del metal y el cristal verde oscuro.
Imagen 3: solo referencia del naranja y el coral de la luz.

POSE: de la mitad del pecho para arriba, cuerpo de frente y cabeza girada en tres cuartos hacia la derecha. Mentón alto, boca relajada, como quien mira salir el sol. Los anteojos se ven enteros, con los dos cristales y la patilla hasta la oreja.

ROPA: buzo lila claro de algodón pesado, sin estampa.

LUZ: de frente y desde la derecha, sol bajo naranja #FF8A1F, duro, con sombras nítidas bajo la nariz y la mandíbula. Desde atrás a la izquierda, luz turquesa que dibuja el pelo, la oreja y el hombro. En cada cristal, un degradé suave de naranja a coral.

ENCUADRE: los hombros llegan a los dos costados y al borde inferior. Queda un 6 % de aire arriba del pelo. La cabeza ocupa el 45 % del alto.

RECORTE: silueta limpia, con pelos sueltos naturales en el contorno. Sin halo claro, sin sombra proyectada, sin cuadriculado dibujado.

LÍMITES: sin texto, sin logos en la ropa.
```

> **Si vino con fondo:** no hace falta repetirla. El comando lo saca solo.

### 4. Cómo se compra: 6:00, primer plano

**Lugar:** `armado` · **Formato:** vertical 2:3 · **Lentes:** Agostina Mandarina, $6.900
**Adjuntar:** 1 `modelos.png` · 2 `referencias/mandarina.png`

```
Retrato íntimo hiperrealista, vertical 2:3.

PAPEL DE CADA IMAGEN
Imagen 1: identidad. El modelo es TEO, la cuarta columna.
Imagen 2: producto, dos vistas. Copiá exactos el contorno redondeado, el puente en forma de ojo de cerradura, los dos remaches por punta y el acetato naranja miel translúcido. El logo y el semicírculo de puntos blancos de los cristales no van: son una pegatina y un reflejo del estudio. Los cristales son transparentes.

ENCUADRE: primer plano, de la frente a la clavícula. Los ojos quedan al 40 % del alto. Teo mira directo a cámara con la cabeza apenas ladeada. Una mano sostiene el cuello de la campera, abajo a la derecha.

LUZ: un tubo blanco vertical fuera de cuadro, a la izquierda, marca media cara. La otra mitad cae en violeta profundo. El sol recién asoma desde atrás: un filo coral #FF5A5F en la oreja y el hombro derecho. La luz atraviesa el acetato y proyecta una mancha naranja chica sobre el pómulo.

ROPA: campera azul noche #100C32 de nailon, con el cierre abierto.

FONDO: azul noche #100C32 que funde a negro en los bordes.

EXPRESIÓN: tranquila, atenta, casi sonriendo.

LÍMITES: ojos nítidos, sin reflejos encima. Piel con textura real. Sin texto.
```

### 5. Toda la tienda: 6:30

**Lugar:** `sonrisa` · **Formato:** cuadrado 1:1 · **Lentes:** Agostina Ámbar, $6.900
**Adjuntar:** 1 `modelos.png` · 2 `referencias/ambar.png`

```
Retrato de campaña hiperrealista, cuadrado 1:1.

PAPEL DE CADA IMAGEN
Imagen 1: identidad. La modelo es INÉS, la tercera columna.
Imagen 2: producto, cuatro vistas. Copiá exactos el rectángulo ancho, el acetato ámbar veteado muy grueso, de cantos biselados, y los remaches chicos de las puntas. El logo del cristal es una pegatina: no va. Los cristales son transparentes.

ENCUADRE: primer plano de la cara, corrida a la derecha: la nariz está al 62 % del ancho. Los rulos tocan los bordes derecho y superior. El 35 % izquierdo es fondo vacío.

MOMENTO: risa espontánea, ojos achinados pero abiertos, mirando a cámara.

LUZ: principal suave y neutra desde la izquierda. Contraluz coral #FF5A5F a la derecha, que prende las puntas de los rulos.

FONDO: azul noche #100C32, liso. El borde izquierdo es exactamente de ese color.

LÍMITES: sin texto, sin joyas grandes, sin pelo tapando el armazón.
```

### 6. Regalos: Nochebuena en Uruguay

**Lugar:** `regalo` · **Formato:** horizontal 6:5 · **Lentes:** Guess mariposa rosa, $8.900
**Adjuntar:** 1 `referencias/guess-rosa.png` · 2 `referencias/paleta.png`

La actual tiene pinos con nieve. Acá en diciembre hace 30 grados. El título va en un bloque violeta al costado, así que la foto no necesita lugar para texto.

```
Fotografía publicitaria hiperrealista, horizontal 6:5. Nochebuena de verano en Uruguay.

PAPEL DE CADA IMAGEN
Imagen 1: producto, cuatro vistas del mismo armazón. Copiá exactos la forma mariposa, el rosa translúcido en degradé, el relieve del frente y las varillas doradas. El logo del cristal no va. Los cristales son transparentes.
Imagen 2: solo los colores del cielo.

ESCENA: una mano entra desde la derecha y sostiene el armazón abierto hacia la cámara, con el pulgar y el índice en la patilla. Puño arremangado de tela roja con ribete blanco de Papá Noel y antebrazo húmedo por el calor. Detrás, una azotea al anochecer con el cielo de la Imagen 2, guirnaldas de bombitas tibias y los primeros fuegos artificiales, coral y dorados.

EL TRUCO: a través de los dos cristales, los fuegos artificiales se ven perfectamente nítidos. Fuera de los cristales, los mismos fuegos están muy desenfocados y continúan la misma forma.

ENCUADRE: el armazón ocupa el 70 % del ancho, centrado, apenas inclinado. Completo, sin cortarse.

LUZ: guirnaldas cálidas sobre la mano y el rosa del acetato. Sombras violetas.

LÍMITES: sin nieve, sin pinos, sin texto, sin caras. Mano natural con cinco dedos.
```

### 7. Verano: el Clubmaster como escultura

**Lugar:** `clubmaster` · **Formato:** horizontal 8:5 · **Adjuntar:** 1 `referencias/clubmaster.png` · 2 `referencias/paleta.png`

```
Fotografía de producto de lujo, hiperrealista, horizontal 8:5.

PAPEL DE CADA IMAGEN
Imagen 1: producto. Copiá exactos las cejas de acetato negro, el aro dorado inferior, el puente dorado, las plaquetas, los remaches ovalados y el cristal verde G-15. Misma vista en tres cuartos.
Imagen 2: colores del cielo.

ESCENA: los anteojos abiertos, apoyados sobre una lámina de agua quieta de dos centímetros, como un espejo, que llega hasta el horizonte. El sol, enorme y naranja, asoma a la mitad exactamente detrás del puente. El cielo sube de naranja a coral, violeta y azul noche.

DETALLES: reflejo completo del armazón en el agua, con ondas finas donde apoyan las patillas. La luz atraviesa los cristales y pinta dos manchas verdes sobre el agua.

ENCUADRE: cámara casi al ras del agua. El armazón entero ocupa el 78 % del ancho, centrado. Todo el producto en foco.

LÍMITES: sin arena, sin manos, sin texto agregado, sin destellos de lente.
```

### 8. Afiches de marca

**Lugar:** `marca-ray-ban`, `marca-guess`, `marca-agostina` · **Formato:** vertical 4:5
**Adjuntar:** 1 y 2 los lentes de la tabla · 3 `referencias/paleta.png`

| Marca | Imagen 1 | Imagen 2 | MATERIAL | COLOR |
|---|---|---|---|---|
| Ray-Ban | `aviador` | `mega-wayfarer` | bloques de vidrio esmerilado con cantos pulidos | naranja #FF8A1F |
| Guess | `guess-rojo` | `guess-rosa` | pliegues de vinilo brillante, anchos y tensos | coral #FF5A5F |
| Agostina | `klein-azul` | `mandarina` | tubos curvos de acrílico translúcido | violeta #5B3DF5 |

```
Naturaleza muerta publicitaria, hiperrealista, vertical 4:5.

PAPEL DE CADA IMAGEN
Imagen 1: armazón de arriba. Imagen 2: armazón de abajo. Son productos reales en venta: copiá exactos la forma, las proporciones, el color, los herrajes y las patillas. No rediseñes nada. Las pegatinas de los cristales no van.
Imagen 3: solo paleta.

ESCENA: los dos armazones abiertos, en tres cuartos, apoyados sobre [MATERIAL], todo en tonos de [COLOR]. Uno arriba y otro abajo, sin tocarse.

LUZ: sol bajo y duro desde la izquierda, con sombras largas y nítidas. La luz atraviesa los cristales y deja manchas de color sobre el material.

ENCUADRE: cada armazón ocupa el 80 % del ancho y se ve entero. El 22 % superior queda liso, para poner el logo después.

LÍMITES: sin texto agregado, sin manos, sin otros objetos, sin flores.
```

El logo ponelo después en Canva, con el archivo oficial de la marca. Dibujado por la IA sale con errores.

---

## Lentes puestos, para cada ficha

**Lugar:** `puesto:NOMBRE` · **Formato:** horizontal 4:3 · El comando lo suma solo a las fotos del producto.

Es un prompt único: cambiás lo que está entre corchetes. La ficha del modelo ya muestra la foto a color pleno.

```
Foto de catálogo hiperrealista, horizontal 4:3.

PAPEL DE CADA IMAGEN
Imagen 1: identidad. La persona es [VERA], la columna [1].
Imagen 2: producto. El armazón que lleva puesto. Es lo que la clienta va a recibir, así que tiene que ser el mismo objeto: copiá exactos la forma, el color, la transparencia, el grosor, el puente y los herrajes. No lo estilices ni lo mejores. Las pegatinas y los reflejos de los cristales no van.

TAMAÑO REAL: el frente del armazón mide [140 mm] y la cara, unos 138 mm de sien a sien. Las pupilas quedan centradas en los cristales y las cejas asoman por arriba.

POSE: de los hombros para arriba, cabeza en un giro leve hacia la izquierda, mirada a cámara. [Media sonrisa]. Cabeza completa, centrada, con un 10 % de aire arriba.

ROPA Y FONDO: remera lisa [azul noche]. Fondo liso y parejo color [#E0D9FF], sin sombra marcada.

LUZ: ventana grande y suave desde la izquierda. Colores naturales, sin luces de color: el tono del armazón tiene que verse real.

LÍMITES: ojos nítidos, sin reflejos encima. Piel real. Sin texto, sin joyas, sin pelo sobre el armazón.
```

El ancho en milímetros medilo con regla, de punta a punta del frente. Es lo que evita que el armazón salga gigante.

**Los ocho primeros**

| Lentes | Adjuntar | Persona | Fondo | Comando |
|---|---|---|---|---|
| Klein azul | `klein-azul` | Inés, columna 3 | `#C9DCFF` | `puesto:agostina-wd4270-c2` |
| Ámbar | `ambar` | Bruno, columna 2 | `#FFD9B8` | `puesto:agostina-wd1587p-c2` |
| Mandarina | `mandarina` | Teo, columna 4 | `#FFD9B8` | `puesto:agostina-wd1448p-c3` |
| Guess rosa | `guess-rosa` | Vera, columna 1 | `#FFD0DC` | `puesto:guess-gu50245` |
| Guess rojo | `guess-rojo` | Inés, columna 3 | `#FFC7CD` | `puesto:guess-gu50180-066` |
| Aviator | `aviador` | Vera, columna 1 | `#FFE9A6` | `puesto:rayban-rb3025-gold` |
| Clubmaster | `clubmaster` | Teo, columna 4 | `#FFE9A6` | `puesto:rayban-3016-black` |
| Mega Wayfarer | `mega-wayfarer` | Bruno, columna 2 | `#E0D9FF` | `puesto:rayban-rb0840s-color-negro` |

Para los de sol, reemplazá «ojos nítidos, sin reflejos encima» por «los ojos se adivinan detrás del cristal oscuro».

Para sumar otro modelo a las láminas, agregalo en `LAMINAS`, en `tools/referencias.py`, y corré ese archivo.

> **Si el armazón cambió:** «Compará los anteojos con la Imagen 2. Cambiá solo los anteojos para que sean idénticos en forma, color, grosor y herrajes. La persona, la luz y el fondo no cambian.» Si al segundo intento sigue distinto, descartala: mostrar un armazón que no es el que llega trae devoluciones.

---

## Limpiar fotos de producto

Acá no se crea nada: se edita tu foto. Una por chat.

### 9. Sacar la pegatina «Agostina Italy»

**Lugar:** `producto:NOMBRE` · **Formato:** el de la foto · **Adjuntar:** la foto, de `public/img/p/`

```
Editá esta foto de producto. Cambiá solo una cosa: borrá el logo "Agostina Italy" impreso en el cristal y dejá ese cristal limpio y transparente, igual que el otro.

Todo lo demás queda idéntico: forma del armazón, grosor, color, veta, brillos, tornillos, bisagras, patillas, textos grabados en las patillas, ángulo, posición y tamaño en el cuadro. Fondo blanco puro #FFFFFF. No mejores, no redondees y no corrijas el armazón.
```

`agostina-wd4270-c2-frente` · `agostina-wd4270-c2-tres-cuartos` · `agostina-wd4270-c2` · `agostina-wd4145-c2-frente` · `agostina-wd4145-c2-tres-cuartos` · `agostina-wd4145-c2` · `agostina-wd1250-c3` · `agostina-wd2266-c3-frente` · `agostina-wd2266-c3-tres-cuartos` · `agostina-wd2266-c3` · `agostina-wd1587p-c2-frente` · `agostina-wd1587p-c2-tres-cuartos` · `agostina-wd1587p-c2` · `agostina-wd1500-c4` · `agostina-wd1500-c4-1` · `agostina-wd1448p-c3` · `agostina-wd1448p-c3-1`

### 10. Sacar el reflejo del aro de luz

**Lugar:** `producto:NOMBRE` · **Formato:** el de la foto · **Adjuntar:** la foto

```
Editá esta foto de producto. Cambiá solo los reflejos de los cristales: borrá los semicírculos de puntos blancos y las rayas blancas. En su lugar dejá un degradé suave y continuo, del mismo color y la misma oscuridad que ya tiene cada cristal, con un único brillo tenue arriba.

Todo lo demás queda idéntico: armazón, puente, herrajes, patillas, transparencia, sombra, ángulo y tamaño en el cuadro. Fondo blanco puro #FFFFFF. No rediseñes el producto.
```

`agostina-sda3025-c2` · `agostina-sda3025-c2-1` · `agostina-sdm2013-c2` · `agostina-sdm2013-c2-1` · `agostina-al7002-c2`

En `agostina-wd1587p-c2`, `agostina-wd1448p-c3` y `agostina-wd1448p-c3-1` hacé primero la pegatina y después el reflejo.

---

## Local y redes

### 11. Mejorar las fotos del local

**Lugar:** `equipo-local` o `cliente-local` · **Formato:** horizontal 4:3 · **Adjuntar:** la foto original, sin recortar

```
Mejorá esta foto real de una óptica sin cambiar lo que pasó en ella.

CAMBIÁ SOLO: nitidez y ruido; balance de blancos neutro; luz más pareja, sin zonas quemadas; líneas verticales derechas.

NO CAMBIES: la cara, la expresión, la edad, el cuerpo, el pelo, la ropa, los armazones, los muebles ni los carteles. No inventes objetos ni personas.

Si falta imagen a los costados, extendé la pared de armazones con los mismos estantes.
```

Una foto nueva siempre gana: celular en horizontal, luces prendidas, lente limpia, y permiso de quien sale.

### 12. Historia de Instagram

**Formato:** vertical 9:16 · **Adjuntar:** 1 la portada terminada · 2 `referencias/paleta.png`

```
Afiche publicitario vertical 9:16.

IMAGEN 1: la foto de la campaña. Mantené idénticos la cara, los anteojos y la luz. Extendé el cuadro hacia arriba y hacia abajo.
IMAGEN 2: paleta.

COMPOSICIÓN: la cara ocupa los dos tercios superiores. Abajo, la foto se funde en un degradé de violeta a coral y naranja, como el horizonte antes de salir el sol.

TEXTO, exactamente este y una sola vez, en dos líneas, sobre el degradé:
"Se ve"
"venir"
Tipografía sans serif extendida, muy ancha y ultra negrita, en minúsculas salvo la S inicial, blanca, alineada a la izquierda, ocupando el 88 % del ancho.

LÍMITES: ningún otro texto, sin logos, sin íconos. Dejá libres el 14 % de arriba y el 18 % de abajo.
```

Otros textos para la serie: «Mirá quién / amanece» · «Te queda / clarísimo» · «Antes de / que salga»

### 13. Imagen para cuando comparten el enlace

Se arma sola con la portada. Volvé a correrlo cuando la cambies:

```
python tools/og.py "../LOGO OPTICA AMANECER 2026.png"
```

---

## Correcciones que sirven para todas

Pegá una sola por mensaje.

- **A. Otra cara.** «La persona no es la de la Imagen 1. Cambiá solo la cara para que sea la misma: forma, ojos, nariz, boca, piel y edad. Pose, anteojos, ropa, luz y fondo quedan idénticos.»
- **B. Manos.** «Rehacé solo la mano: cinco dedos, proporción natural y uñas cortas, en la misma posición. Nada más cambia.»
- **C. Piel de plástico.** «Cambiá solo la textura de la piel: poros visibles, vello fino, pequeñas irregularidades de color. Sin suavizado. Mismas facciones y misma luz.»
- **D. Anteojos flotando.** «Corregí solo el apoyo: el puente descansa en la nariz, las patillas pasan por arriba de las orejas, con una sombra fina de contacto sobre la piel.»
- **E. Falta lugar.** «Alejá la cámara un 15 % y extendé el fondo liso hacia [la izquierda]. La persona no cambia.»

## Para inventar otras

Mantené siempre estas cinco cosas y la foto va a encajar:

1. **Dos luces de color y nada más:** violeta `#5B3DF5` y coral `#FF5A5F` de madrugada; naranja `#FF8A1F` cuando ya salió el sol. Las sombras son azul noche `#100C32`, nunca negras.
2. **Fondo liso** o muy simple. Lo interesante es la cara y el armazón.
3. **Una prenda de color pleno:** lila, naranja o azul noche.
4. **El armazón entero y en foco**, copiado de una foto real.
5. **Expresión segura.** Nada de sonrisa de banco de imágenes señalando los anteojos.

En las fotos de producto y de lentes puestos no uses luces de color: ahí manda el tono real del armazón.
