# REFLEXION — Ejercicio 1.5: Diseño Responsive

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
> Adapte el magazine del 1.4 con estrategia mobile-first: los estilos base arman todo en 1 sola columna para celular con menu hamburguesa sin JS, y despues con media queries min-width (640px, 1024px, 1200px) se muestra el menu horizontal, las tarjetas pasan a 2-3 + columnas con auto-fit, el layout principal pasa a 2fr 1fr, y se ajusta la tipografia(h1, line-height y max-width: 65ch)

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué significa `mobile-first` y qué ventaja tiene sobre usar `max-width`?

> ✏️ **Tu respuesta:**
> Arrancar diseñando para pantallas chicas y sumar reglas a medida que crece la pantalla con min-width. La ventaja es que el celular no carga ni tiene que sobreescribir estilos pesados de escritorio, y te obliga a priorizar el contenido importante.
### 2.2 — ¿Cómo funciona el menú hamburguesa sin JavaScript?

> ✏️ **Tu respuesta:**
> Usa un <input type="checkbox"> oculto vinculado a un <label> (for="menu-toggle"). Al tocar el ícono ☰, el checkbox cambia de estado y el selector CSS .menu-toggle:checked ~ .nav-menu muestra el menu.
### 2.3 — ¿Por qué cambia la tipografía (`h1`, `line-height` y `max-width: 65ch`) entre mobile y desktop?

> ✏️ **Tu respuesta:**
> En un celular un h1 mas chico evita que ocupe media pantalla y un line-height:1.6 facilita leer en ancho angosto; en escritorio se agranda el titulo(48px), se baja el interlineado (1.5) y se limita el parrafo a 65ch para que las lineas no seean larguisimas y cansen la vista
---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
> Entender el truquito del checkbox con ~ en CSS para el menu sin JS, o coordinar los breakpoints con min-width sin romper las columnas.
### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
> Agregar un clamp() para que el tamanio del h1 escale fluido sin saltos bruscos entre breakpoints, o usar <picture>/ srcset para imagenes mas livianas en mobile.
### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
> Usar JS para abrir el menu o usar media queries con max-width.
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
> Use IA para entender y ayudarme con los codigos de CSS y HTML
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
