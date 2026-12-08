# REFLEXION — Ejercicio 1.1: Estructura Semántica HTML

> **Instrucciones:** Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras. Respuestas copiadas de internet o generadas por IA sin elaboración propia no son válidas.
>
> Tiempo esperado para completar esta reflexión: 20–30 minutos.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu archivo HTML y cuáles fueron las decisiones de estructura que tomaste. No copies el código, explicá el razonamiento.*

> ✏️ **Tu respuesta aquí:**
> Elegi un articulo de blog sobre el impacto de la IA en el desarrollo de software. 
> Dividi la pagina en 3 bloquees, (<header>, <main> y <footer>) para separar la navegacion del contenido principal y del pie de pagina.
> En el main envolvi todo el post en <article> y le puse un <header> propio para agrupar el <h1>y los metadatos de autor/fecha con <time>.
> El cuerpo del codigo lo separe en 3 <section> (beneficios, desafios y conclusion con <figure>/<figcaption>) y agregue un <aside> para los atributos relacionados que complementan la lectura sin ser parte del texto central. 
> [Escribí tu explicación]

---

## Sección 2 — Preguntas conceptuales

Respondé cada pregunta. Las respuestas deben ser tuyas. Podés investigar, pero explicá con tus palabras.

### 2.1 — ¿Cuál es la diferencia entre `<section>` y `<article>`? ¿Cuándo usarías cada uno?

> ✏️ **Tu respuesta:**
> <article> Es contenido que si lo sacas de la pagina y lo pones en otro lado, como un feed o una red social, sigue teniendo sentido por si solo, ejemplo el post del blog.
> <section> Agrupa un bloque tematico dentro de algo mas grande, ejemplo los bloques que hice de Beneficios o Desafios dependen del articulo para tener contexto completo.

---

### 2.2 — ¿Por qué es importante el atributo `datetime` en la etiqueta `<time>`? ¿Quién lo usa?

> ✏️ **Tu respuesta:**
> Porque el formato que utiliza la etiqueta es para que lo entienda una maquina(datetime="2026-11-05"), entonces utilizando el texto de adentro lo puede entender una persona (5 de noviembre de 2026)

---

### 2.3 — Tu página tiene `<header>` en dos lugares: uno para la página y uno dentro del `<article>`. ¿Eso es válido? ¿Por qué?

> ✏️ **Tu respuesta:**
> Si, porque <header> no significa "la parte de arriba de toda la web", sino que es la cabecera del contenedor en el que esta.
---

### 2.4 — Un motor de búsqueda como Google lee tu HTML. ¿Qué ventaja le da usar etiquetas semánticas versus usar solo `<div>` con clases?

> ✏️ **Tu respuesta:**
> Un <div> no le dice nada al buscador sobre que hay adentro, con las etiquetas semanticas el buscador entiende que es los mas importante y que es secundario.
---

### 2.5 — Encontrá **un error semántico** en el siguiente fragmento y explicá cómo lo corregirías:

```html
<div class="navigation">
  <div class="nav-item"><a href="/home">Inicio</a></div>
  <div class="nav-item"><a href="/about">Nosotros</a></div>
</div>

<div class="main-content">
  <div class="post-title">Mi primer artículo</div>
  <div class="post-body">
    <p>Contenido del artículo...</p>
  </div>
</div>
```

> ✏️ **Tu respuesta:**
> <div class="navegation"> y los nav-item deberian ser un <nav> con una lista <ul>/<li>
---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué etiqueta usaste para el logo y por qué? ¿Hay alternativas?

> ✏️ **Tu respuesta:**
> Use <img> con alt="Logo del Blog Tech" dentro del <header>
> Como alternativa podria envolver esa imagen en un <a> para que al hacer clic vuelva al inicio.
---

### 3.2 — ¿Elegiste `<ul>` u `<ol>` para tu lista? ¿Por qué esa y no la otra?

> ✏️ **Tu respuesta:**
> Elegi <ul> tanto para los beneficion como para los desafios porque el orden de los puntos no altera el sentido. 
---

### 3.3 — Si alguien accede a tu página solo con un lector de pantalla (sin ver el HTML), ¿podría navegar y entender el contenido? ¿Qué cambiarías para mejorar la experiencia?

> ✏️ **Tu respuesta:**
> Si se puede navegar, porque los lectores de pantalla saltan entre landmarks(<header>, <nav>, <main>, <aside>, <footer>) y entre los titulos (<h1> y <h2>).
> En los <nav> o <header> repetidos se pueden sumar atributos aria-label para diferenciarlos mejor, o poner rutas reales en los href.
---

## Sección 4 — Declaración de uso de IA

Marcá con una `x` lo que corresponda:

```
[ ] Resolví el ejercicio completamente sin ayuda de IA
[ x] Usé IA para entender algún concepto, pero escribí el código yo
[ ] Usé IA para generar un borrador que luego modifiqué y entendí
[ ] Usé IA extensamente y completé la reflexión para entender lo que hice
```

*Si usaste IA, describí brevemente cómo:*

> ✏️ **Tu respuesta (opcional si no usaste IA):**
> 
---

## Sección 5 — Autoevaluación

En una escala del 1 al 5, ¿cuánto entendés ahora el concepto de HTML semántico?

```
[ ] 1 — Muy poco, necesito repasar
[ ] 2 — Entiendo lo básico
[x] 3 — Lo entiendo bien
[ ] 4 — Lo entiendo bien y puedo explicárselo a otro
[ ] 5 — Podría dar una clase sobre esto
```

*¿Qué parte te resultó más difícil?*

> ✏️ **Tu respuesta:**