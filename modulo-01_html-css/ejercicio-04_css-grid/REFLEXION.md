# REFLEXION — Ejercicio 1.4: Layout con CSS Grid

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
> Arme un magazine digital usando CSS Grid para el diseño general(grid-template-areas con las 6 areas y columnas 2fr 1fr) y Flexbox solo para el <header>. Puse la <aside class="sidebar"> antes que el articulo en el HTML para demostrar que Grid separa el orden visual del codigo, la cita destacada con grid-column: 1 / -1 y la galeria con repeat(auto-fit, minmax(250px, 1fr)) + una tarjeta destacada con span 2.
---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué hace `grid-template-areas`?

> ✏️ **Tu respuesta:**
> Permite dibujar el layout nombrando areas por filas y colimnas en el contenedor padre, y despues ubicar cada hijo con grid-area sin depender de su orden en el HTML.

### 2.2 — ¿Cuál es la diferencia entre `auto-fit` y `auto-fill`?

> ✏️ **Tu respuesta:**
> Ambos llenan la fila con tantas columnas como entren segun el minmax. Si hay pocos elemntos y sobra espacio, auto-fill mantiene las columans vacias reservadas, mientras que auto-fit las colapsa a 0 y estira las tarjetas existentes para ocupar todo el ancho

### 2.3 — ¿Cuándo conviene usar CSS Grid y cuándo Flexbox?

> ✏️ **Tu respuesta:**
> Flexbox es unidimensional, una fila o una columna a la vez. CSS Grid es bidimensional, filas y columnas juntas.
---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
> Entender como armar la matriz de grid-template-areas(que todas las filas tengan la misma cantidad de columnas).

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
> Agregar una media query para celulares donde 2fr 1fr pase a 1 sola columna para que el articulo y la sidebar no queden apretados. 

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
> Usar solo Flexbox o media queries para las tarjetas, que lo descartamos por la SPEC

---

## Sección 4 — Declaración de uso de IA

```
[ ] Resolví el ejercicio completamente sin ayuda de IA
[ ] Usé IA para entender algún concepto, pero escribí el código yo
[ ] Usé IA para generar un borrador que luego modifiqué y entendí
[ x] Usé IA extensamente y completé la reflexión para entender lo que hice
```

*Si usaste IA, describí brevemente cómo:*

> ✏️ **Tu respuesta (opcional si no usaste IA):**
> La verdad que no podia hacerlo solo asi que le pedi a la IA que me ayude bastante y fui escribiendo el codigo para ir entendiendo que estaba pasando
---

## Sección 5 — Autoevaluación

En una escala del 1 al 5, ¿cuánto entendés ahora el concepto central de este ejercicio?

```
[ ] 1 — Muy poco, necesito repasar
[ x] 2 — Entiendo lo básico
[ ] 3 — Lo entiendo bien
[ ] 4 — Lo entiendo bien y puedo explicárselo a otro
[ ] 5 — Podría dar una clase sobre esto
```
