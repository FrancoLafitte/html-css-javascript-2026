# REFLEXION — Ejercicio [1.3]: [Layout con Flexbox]

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
> Arme la galeria de proyectos con 6 tarjetas usando solo Flexbox y variables CSS (--color-primario, --color-fondo, --color-texto): <header> sticky con space-between, <nav> horizontal con gap, barra de filtros centrada y .galeria con flex-wrap: wrap + tarjetas en columna para que el boton "Ver mas" quede siempre abajo con margin-top: auto


---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué hace `flex-wrap`?

> ✏️ **Tu respuesta:**
> Permite que los elementos salten a la linea siguiente cuando no entran en una sola fila

### 2.2 — ¿Cómo lograste que las tarjetas ocupen 1/3 del ancho y el botón quede abajo?

> ✏️ **Tu respuesta:**
> Con flex: 0 0 calc((100% - 3rem) / 3) descontando los gaps y usando display: flex; flex-direction: column + flex: 1 en el contenido + margin-top: auto en el boton
### 2.3 — ¿Para qué sirven las variables CSS en `:root`?

> ✏️ **Tu respuesta:**
> Centralizan los colores en un solo lugar para reutilizarlos y mantener coherencia visual.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
> Calcular el calc() del ancho restando los gap para que entren 3 tarjetas exactas por fila

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
> Agregar media queries para que en celulares pase de 3 columnas a 1 o 2 columnas y no queden tarjetas muy angostas

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
> CSS Grid o Bootstrap porque la consigna pedía usar solo Flexbox puro sin Grid ni librerías externas.
---

## Sección 4 — Declaración de uso de IA

```
[ ] Resolví el ejercicio completamente sin ayuda de IA
[ ] Usé IA para entender algún concepto, pero escribí el código yo
[ x] Usé IA para generar un borrador que luego modifiqué y entendí
[ ] Usé IA extensamente y completé la reflexión para entender lo que hice
```

*Si usaste IA, describí brevemente cómo:*

> ✏️ **Tu respuesta (opcional si no usaste IA):**
> como era muy repetitivo le pedi a la IA que me complete los demas randoms

---

## Sección 5 — Autoevaluación

En una escala del 1 al 5, ¿cuánto entendés ahora el concepto central de este ejercicio?

```
[ ] 1 — Muy poco, necesito repasar
[ ] 2 — Entiendo lo básico
[ x] 3 — Lo entiendo bien
[ ] 4 — Lo entiendo bien y puedo explicárselo a otro
[ ] 5 — Podría dar una clase sobre esto
```
