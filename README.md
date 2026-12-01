# Ralentí · M5 Pixel Perfect

Landing page de Ralentí, un producto inventado: un lector que se enchufa al puerto OBD del coche y explica en el móvil qué significa el testigo del motor, cuánta prisa corre la avería y cuánto suele costar arreglarla.

Misión M5 «Pixel Perfect» de Desarrollo Web I (U-tad, 2026-27). Hecha con Tailwind CSS v4 instalado con npm, configurado al estilo CSS-first (`@import` + `@theme`, sin `tailwind.config.js`), mobile-first, con modo oscuro y una animación de entrada registrada en `@theme`.

## Cómo arrancarlo

Hace falta Node.js 20 o superior.

```bash
npm install       # instala Vite, Tailwind y las fuentes
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # genera la versión final en dist/
npm run preview   # sirve dist/ para comprobar el build
```

## Estructura

```
index.html          Marcado de la página con las utilidades de Tailwind
vite.config.js      Vite con el plugin @tailwindcss/vite
src/style.css       @import de Tailwind, @custom-variant dark, @theme con los tokens y las animaciones
src/main.js         Punto de entrada: importa fuentes y CSS e inicia los módulos
src/tema.js         Botón de modo oscuro: clase .dark en <html> y elección guardada
src/lector.js       Lector interactivo de la portada
src/codigos.js      Datos de los códigos de avería y de las tres prisas
public/favicon.svg  Icono del testigo
```

## Decisiones

### Sistema de diseño en `@theme`

Todo lo que es marca es un token en `src/style.css` y el HTML usa las utilidades que Tailwind genera a partir de ellos. No hay colores arbitrarios del tipo `bg-[#e8edf2]`: aparte de los tokens solo se usa el blanco, para el texto sobre los botones azules y los bordes finos del lector. El único valor arbitrario es el reparto de columnas de la portada, `lg:grid-cols-[1.1fr_1fr]`.

- Color: `papel` y `tinta` para el tema claro (una hoja de taller con tinta azul marino), `noche` y `niebla` para el oscuro (el cuadro de instrumentos de noche), `ambar` como único acento (el color del testigo del motor) y tres colores de gravedad, `urgente`, `pronto` y `espera`, cada uno con su versión clara para fondos oscuros.
- Tipografía: Barlow Condensed para títulos y Barlow para el texto, por su parecido con la rotulación DIN de carreteras y salpicaderos. Share Tech Mono solo para la cifra del lector, que imita un display.
- Espaciado: `--spacing-seccion` y `--spacing-seccion-lg` marcan el ritmo vertical de todas las secciones (`py-seccion lg:py-seccion-lg`) y `--spacing-margen` el margen lateral.
- Anchos, radios y sombra: `--container-texto` limita las líneas de lectura a unos 70 caracteres, `--container-pagina` el ancho máximo, y los radios distinguen el aparato (`rounded-aparato`) de los botones (`rounded-boton`).

He comprobado el contraste de todas las parejas de texto y fondo con la fórmula de WCAG: todas pasan de 4,5:1 en los dos temas.

### Mobile-first y breakpoints

Las clases sin prefijo son las de móvil (diseñado para 360 px) y los prefijos solo añaden cambios hacia arriba:

- `sm` (640 px): la leyenda de prisas y los datos de compatibilidad pasan a tres columnas, porque caben sin partir palabras.
- `md` (768 px): aparece la navegación, los pasos pasan a tres columnas y los títulos crecen.
- `lg` (1024 px): los bloques de dos partes (portada, lecturas, compatibilidad, precio y preguntas) se ponen lado a lado. Lo dejé en `lg` y no en `md` porque a 768 px la portada en dos columnas apretaba demasiado el titular y la cifra del lector.

### Flexbox o Grid

- Flex para lo que es una fila o una columna de elementos: la cabecera, los botones de la portada, la franja de compatibilidad, la ficha de precio con su lista y la línea de cada pregunta.
- Grid para lo que es una retícula en dos dimensiones o con columnas proporcionales: la portada (`lg:grid-cols-[1.1fr_1fr]`), los tres pasos, el reparto 7 + 5 de la sección de lecturas en un grid de 12 columnas, los datos de compatibilidad y las preguntas (1/3 + 2/3).
- Los botones de códigos del lector son el único sitio que cambia de sistema: en móvil van en un grid de 4 columnas iguales para que quepan en una fila a 360 px, y desde `sm` pasan a flex porque ya sobra espacio.
- No hay `position: absolute` para maquetar. El único es el enlace «Saltar al contenido», que solo aparece al recibir el foco con el teclado.

### Modo oscuro

Arranca según el sistema operativo y se puede cambiar con un botón. Para eso redefino la variante con `@custom-variant dark (&:where(.dark, .dark *));`, de forma que `dark:` depende de la clase `.dark` en `<html>` en lugar de la media query. Un script pequeño en el `<head>` pone la clase antes de pintar (si no, se vería un destello del tema claro) y `src/tema.js` gestiona el botón con `aria-pressed` y guarda la elección en `localStorage`. Mientras el usuario no pulse el botón, la página sigue los cambios del sistema.

El lector de la portada se ve oscuro en los dos temas porque representa un aparato; en el tema oscuro lleva un `ring` fino para que no se funda con el fondo.

### Animación (reto bonus)

`--animate-arranque`, `--animate-testigo` y `--animate-lectura` están declaradas en `@theme` junto con sus `@keyframes`, así que Tailwind genera las utilidades `animate-arranque`, `animate-testigo` y `animate-lectura`. Es un único momento al cargar: el lector sube a su sitio y el testigo parpadea dos veces antes de quedarse fijo, como el autotest del cuadro al dar el contacto. Al elegir otro código, la cifra se enciende de nuevo. Todas van con `motion-safe:`, así que no se ejecutan si el sistema pide movimiento reducido.

### Accesibilidad

Enlace para saltar al contenido, `focus-visible` con contorno en los dos temas, `aria-pressed` en el botón de tema y en los códigos, `aria-live` en la pantalla del lector, preguntas con `<details>` nativo y la gravedad siempre escrita, nunca indicada solo con color.

## Uso de IA

Herramienta: Claude (Anthropic), modelo Claude Opus 5.5, trabajando como agente: escribió el código, hizo los commits por ramas, sacó capturas de la página y las revisó.

Qué partes se hicieron con IA: todo el código, los textos de la página y este README. No he escrito código a mano en esta misión. Lo que decidí yo fue el producto (un producto inventado, descartando hacer la landing de Sentinel o de FirebirdStudio), el modo oscuro con botón que arranca según el sistema (descartando el `dark:` por defecto, que solo sigue al sistema) y crear un repositorio propio para la misión en lugar de una carpeta dentro de mi repositorio DesarrolloWeb2.

Prompts reales:

1. El encargo inicial, junto con el enunciado en PDF: «Use all the tools you need. Take control of the computer and make a repo in uni desarollo web, there, develop everything with branches and all and commit it and push it, tiene que tener todos los requisitos [...]».
2. Las respuestas a las preguntas que me hizo antes de empezar: «Producto inventado», «Botón + sistema» para el modo oscuro y «Repo nuevo en Uni».

Cómo se verificó lo generado:

- `npm run build` sin errores ni avisos después de cada rama.
- Capturas automáticas a 360, 768 y 1280 px en tema claro y oscuro, comprobando que no hay desbordamiento horizontal ni errores en la consola.
- Cálculo del contraste WCAG de cada pareja de colores del `@theme`.
- Prueba del botón de tema: clic, recarga de la página con la elección guardada y arranque con el sistema en modo oscuro.
- Prueba de las animaciones con y sin `prefers-reduced-motion`.
- Revisión del CSS generado para confirmar que las utilidades de los tokens propios y las clases que se ponen desde JavaScript existen.

## Autopsia

### 1. Modo oscuro por clase en lugar del `dark:` por defecto

Lo discutible: Tailwind v4 ya trae `dark:` funcionando con `prefers-color-scheme`, sin una línea de JavaScript. Yo lo cambié por una clase para poder ofrecer un botón, y eso obliga a tener un script en el `<head>`, un módulo para el botón y `localStorage`.

Alternativa descartada: dejar solo el sistema. Es más simple, pero quien tiene el móvil en oscuro y quiere ver la página clara (o al revés) no puede hacer nada. Al arrancar igualmente según el sistema, el resultado por defecto es el mismo que con la media query y el botón solo añade la opción de cambiarlo.

### 2. Sin menú hamburguesa en móvil

Lo discutible: por debajo de 768 px la navegación desaparece (`hidden md:block`) y solo quedan el logo, el botón de tema y «Reservar».

Alternativa descartada: un menú desplegable con su botón. Para una sola página con cinco secciones seguidas, en móvil se navega haciendo scroll, y un menú habría añadido JavaScript, gestión del foco y un estado abierto/cerrado sin aportar mucho. La acción importante, reservar, sigue visible siempre en la cabecera.
