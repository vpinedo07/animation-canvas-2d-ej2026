# Aplicación Web de Canvas con Círculos Glassmorphism, Gravedad y Efectos de Lanzamiento

## Descripción

Esta aplicación web permite generar y animar múltiples círculos dentro de un elemento **Canvas** utilizando **HTML**, **CSS**, **JavaScript** y **Bootstrap**.  

La interfaz fue diseñada con un estilo moderno tipo **Glassmorphism**, incorporando una imagen de fondo que resalta la transparencia de los componentes visuales, incluyendo el contenedor principal, el canvas y los propios círculos.

El usuario puede personalizar dinámicamente distintos parámetros desde controles en la interfaz, como:

- La cantidad de círculos
- El ancho del canvas
- El alto del canvas
- El efecto de lanzamiento de los círculos

Los círculos son generados con apariencia de vidrio translúcido y se comportan como pelotas, incorporando:

- Gravedad
- Rebote en los bordes
- Pérdida de energía
- Fricción horizontal
- Detención progresiva

---

## Características principales

- Interfaz moderna con **Bootstrap 5**
- Diseño visual con efecto **Glassmorphism**
- Imagen de fondo para resaltar la transparencia
- Uso de **Navbar** y **Footer**
- Controles HTML para modificar:
  - número de círculos
  - ancho del canvas
  - alto del canvas
  - tipo de lanzamiento
- Generación dinámica de **N círculos**
- Círculos con:
  - transparencia
  - brillo
  - sombreado
  - reflejo
- Simulación física con:
  - gravedad
  - rebote
  - fricción
  - detención

---

## Efectos de lanzamiento disponibles

La aplicación permite elegir desde qué posición serán “aventados” los círculos:

- Esquina superior izquierda
- Esquina superior derecha
- Esquina inferior izquierda
- Esquina inferior derecha
- Desde abajo
- Desde arriba

Cada efecto modifica la posición inicial y la velocidad inicial de los círculos, permitiendo distintos comportamientos visuales.

---

## Tecnologías utilizadas

- **HTML5**
- **CSS3**
- **JavaScript**
- **Bootstrap 5**
- **Canvas API**

---

## Estructura del proyecto

```bash
/proyecto-canvas-glass
│── index.html
│── css/
│   └── styles.css
│── js/
│   └── app.js
│── img/
│   └── background.jpg