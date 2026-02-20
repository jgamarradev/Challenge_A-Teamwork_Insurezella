# Insurezella — Home (Diseño)

Landing page de presentación para **Insurezella**, marca de seguros. Incluye header, banner, grids de productos/servicios, CTAs y footer, con animaciones al scroll y diseño responsive.

---

## Descripción del proyecto

Sitio estático de una sola página que sirve como diseño/referencia para la web de Insurezella. Incluye:

- **Header**: barra superior con contacto, barra principal con logo, navegación (con dropdown "Find Insurance"), CTA "Call Us Now" y menú hamburguesa en móvil.
- **Banner**: hero con título, texto, botón y imagen.
- **Icon grid**: categorías de seguros (Health, Medicare Supplement, etc.) en grid; en móvil se convierte en carrusel con dots.
- **CTA-Info**: bloques con imagen, texto y microfeatures (dos variantes en la página).
- **Info grid**: grid de tarjetas con tipos de seguro (Health, Medicare Supplement, Life, etc.) con efecto stagger al scroll.
- **Posts grid**: tarjetas de servicios (Health Insurance, Life Insurance, etc.) en 2 filas; en móvil, carrusel. Artículos con entrada desde izquierda/derecha según scroll.
- **Footer**: card con logo, claim, redes, enlaces de servicios, empresa y contacto; en móvil, layout en bloques con franja azul.
- **Scroll reveal**: animaciones al hacer scroll (fade-up, fade-in, from-left/from-right, stagger) inspiradas en LOA, sin librerías externas.

---

## Paso a paso (resumen del desarrollo)

1. **Estructura HTML**  
   Maquetado semántico por secciones (header, main, footer) con clases BEM y accesibilidad (ARIA, etiquetas, navegación).

2. **Estilos base y variables**  
   Variables CSS (colores, tipografía, anchos, breakpoints) y reset/box-sizing.

3. **Header**  
   Top bar + main header (logo, nav, CTA) y menú móvil; responsive para tablet (1023–769px) y móvil (768px: una sola franja azul, hamburguesa, contacto en header).

4. **Banner**  
   Grid 50/50 contenido–imagen; responsive móvil con columnas 60/40 y tipografía escalada.

5. **Icon grid**  
   Grid de 5 columnas con breakpoints (4 → 3 columnas) y en 768px slider con 3 "páginas" y dots.

6. **CTA-Info**  
   Grid 50/50, imagen con forma recortada y dots decorativos con parallax/scroll; responsive en una columna centrada.

7. **Info grid**  
   Grid de 3 columnas de tarjetas; en 768px 2 columnas; scroll reveal con stagger.

8. **Posts grid**  
   Dos filas de 2 tarjetas; en 768px carrusel. Scroll reveal por artículo: izquierda desde la izquierda, derecha desde la derecha.

9. **Footer**  
   Card con grid de 4 columnas; en 768px layout con franja azul y bloques tipo card. Card del footer con scroll reveal desde abajo.

10. **Scroll reveal**  
    Utilidades CSS (fade-up, fade-in, from-left, from-right, stagger) y `IntersectionObserver` en JS para añadir `.is-visible` y activar animaciones.

11. **Reorganización del CSS**  
    Orden del archivo por secciones en el mismo orden que el DOM: cada sección con sus estilos base y justo debajo su bloque responsive antes de pasar a la siguiente.

---

## Tecnologías utilizadas

| Tecnología        | Uso / versión |
|-------------------|----------------|
| **HTML5**         | Estructura semántica, formularios, accesibilidad (ARIA). |
| **CSS3**          | Variables (`:root`), Grid, Flexbox, media queries, transiciones, `prefers-reduced-motion`. |
| **JavaScript**    | Vanilla JS (ES5-style en IIFE). Sin frameworks. Compatible con navegadores modernos. |

No se usan preprocesadores (Sass/Less), ni bundlers, ni gestor de paquetes (npm/yarn). El proyecto es solo archivos estáticos (HTML, CSS, JS e imágenes).

**Navegadores objetivo**: últimos dos versiones de Chrome, Firefox, Safari y Edge (y equivalentes móviles).

---

## Estructura del repositorio

```
repo-reto/
├── index.html       # Página principal (una sola página)
├── styles.css       # Estilos globales (variables, secciones en orden DOM + responsive)
├── script.js        # Lógica: menú, dropdown, sliders (icon grid, posts grid), parallax dots, scroll reveal
└── README.md        # Este archivo
```

---

## Orden del CSS (`styles.css`)

El archivo está ordenado por **secciones en el mismo orden en que aparecen en el HTML**. Para cada sección va primero el bloque de estilos base y a continuación su bloque responsive; después se pasa a la siguiente sección.

1. **Variables y base** — `:root`, reset, `body`, enlaces.
2. **Header** — Contenedor, top header (y responsive 1023–769px), main header, mobile menu, **Header responsive móvil (768px)** y regla desktop para contacto móvil.
3. **Banner** — Estilos base y **Banner responsive móvil (768px)**.
4. **Icon grid** — Base y responsive (1100px, 900px, 768px).
5. **CTA-Info** — Base y responsive (768px).
6. **Info grid** — Base y responsive (768px).
7. **Posts grid** — Base y responsive (768px).
8. **Footer** — Base y **Footer responsive móvil (768px)**.
9. **Scroll Reveal** — Utilidades de animación y `@media (prefers-reduced-motion)`.

---

## Cómo ejecutar el proyecto localmente

Se recomienda usar **Live Server** en **Visual Studio Code** para evitar restricciones con `file://` (CORS, módulos, etc.) y tener recarga automática.

1. Abre la carpeta del proyecto en **VS Code**.
2. Instala la extensión **Live Server** (por Ritwick Dey) si no la tienes: en la barra lateral izquierda, pestaña Extensiones, busca "Live Server" e instala.
3. Haz clic derecho sobre `index.html` y elige **"Open with Live Server"**, o usa el botón "Go Live" de la barra inferior.
4. Se abrirá el navegador en una URL local (por ejemplo `http://127.0.0.1:5500/index.html`).

---

## Notas

- **Imágenes**: El HTML referencia imágenes en la carpeta `assets/` (por ejemplo `assets/logo.png`). Si quieres ver el logo y el resto de imágenes, crea la carpeta `assets` en la raíz del proyecto y coloca ahí los archivos (logo, hero, iconos de seguros, fotos de cards, etc.). Si la carpeta no existe, las rutas fallarán pero el resto de la página se verá correctamente.
- **Scroll reveal**: Las clases `.scroll-reveal`, `.scroll-reveal--fade-up`, `.scroll-reveal--from-left`, `.scroll-reveal--from-right` y `.scroll-reveal--stagger` se activan cuando el elemento entra en vista; el script usa `IntersectionObserver` y no requiere librerías adicionales.
- **Reducir movimiento**: Las animaciones de scroll reveal respetan `prefers-reduced-motion: reduce` reduciendo desplazamientos y duración.
