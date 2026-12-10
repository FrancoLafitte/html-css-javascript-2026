# REFLEXION — Ejercicio 1.2: Formularios Accesibles

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
> Hice una pagina de contacto accesible reutilizando el <header> y el <footer> del ejercicio 1.1.
> Dividi el <form> en dos <fieldset> con <legend> para agrupar campos relacionados sin usar <div>.
> Inclui todos los tipos pedidos (text, email, tel, radio, select, textarea, checkbox, submit) cada uno vinculado con su <label for="...">
> Lo hice utilizando atributos HTML5 (required, pattern), atributos ARIA (aria-required="true", aria-describedby apuntando a .error-message) y CSS en styles.css para los 5 estados (:hover, :focus bien visible, :disabled, :valid, :invalid).
---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Por qué es importante usar un `<label>` explícito con `for`?

> ✏️ **Tu respuesta:**
> Conecta el texto de la etiqueta con el campo en el codigo y Cuando haces clic sobre el texto del <label>, el navegador enfoca automaticamente el <input> o marca el checkbox/radio button. facilita el uso de pantallas tactiles.

### 2.2 — ¿Cuál es la diferencia entre `required` y `aria-required="true"`?
> ✏️ **Tu respuesta:**
> required valida y frena el envio en el navegador, aria required solo informa a tecnologias asistivas
### 2.3 — ¿Por qué no reemplazar `<label>` con `placeholder` ni ocultar el `:focus`?

> ✏️ **Tu respuesta:**
> El placeholder desaparece apenas empezas a escribir, y si sacas el "focus", alguien que navega con Tab por teclado no sabe en que campo esta parado
---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
> Entender como conectar todos los atributos de accesibilidad y mostrar u ocultar los mensajes .error-message usando solo CSS sin Javascript

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
> usaria :user-invalid en CSS para que los campos obligatorios no aparezcan en rojo con el mensaje de error apenas carga la pagina, sino recien despues de que el usuario interactue con ellos

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
> Validar con JS y usar <div>  o aria-label sin <label> visible.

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
> Fui consultandole cosas y ayudandome con dudas o funcionamiento de diferentes cosas.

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
