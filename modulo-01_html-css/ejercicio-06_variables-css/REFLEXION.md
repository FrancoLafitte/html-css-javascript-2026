# REFLEXION — Ejercicio 1.6: CSS Custom Properties y Sistema de Temas

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>Arme un sistema de diseño separado en 5 archivos (tokens, base, components, theme, index). En tokens centralice colores semanticos, escala tipografica, espaciados, bordes, sombras y transiciones. Ningun componente tiene valores fijos porque todo usa var(--...). Agregue tema claro y oscuro automatico y manual con data-theme, localStorage y una pagina dema con tipografia, paleta, botones, tarjeta, inputs, badges y alertas.
---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Por qué sin variables CSS este sistema de temas sería casi imposible o muy difícil de mantener?

> ✏️ **Tu respuesta:**
> Porque sin variables habria que repetir todos los selectores de colores para el modo oscuro y editar decenas o cientos de lineas a mano cada vez que se quiera cambiar un color o tamaño. Con variables cambias solo :root o [data-theme="dark"] y se actualiza todo

### 2.2 — ¿Para qué sirve `localStorage` y por qué cargamos `theme.js` en el `<head>`?

> ✏️ **Tu respuesta:**
> localStorage guarda en el navegador el tema elegido para recordarlo al recargar la pagina. Cargar theme.js en el <head> hace que aplique data-theme antes de que se pinte el <body>, evitando el parpadeo blanco inicial.

### 2.3 — ¿Cómo interactúan `[data-theme="dark"]` y `@media (prefers-color-scheme: dark)`?

> ✏️ **Tu respuesta:**
>@media (prefers-color-scheme: dark) detecta el modo oscuro del sistema operativo por defecto (usando :not([data-theme="ligth"])), pero cuando el usuario hace clic en el boton, [data-theme="dark"] o [data-theme="ligth"] toma prioridad para respetar su eleccion manual.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
> Entender como evitar el parpadeo al recargar y combinar prefers-color-scheme con el toggle manual

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>Agregaria un tercer tema estilo sepia. Usaria clamp() para tipografia fluida o documentar cada token en un DESIGN_SYSTEM.md

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>Usar SASS/LESS o librerias de UI o meter todo el CSS en un unico archivo pero nos sirve separar tokens base y components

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
La verdad que mucho no entendia asi que me deje ayudar por la IA lo trate de entender y con eso complete la REFLEXION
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
