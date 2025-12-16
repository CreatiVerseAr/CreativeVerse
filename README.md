# 🌐 Creative Verse — Sitio Web

Este proyecto fue desarrollado como presentacion de mi microemprendimiento **Creative Verse**, enfocado en desarrollo web, branding y marketing digital para emprendedores y pymes.  
La idea fue construir una pagina simple pero profesional, que muestre mis servicios y refleje el estilo visual de la marca.

---

## 🔧 Estructura general
El sitio esta dividido de forma **semantica** usando las etiquetas principales:
- **`<header>`**: contiene el logo, el nombre de la marca y la barra de navegacion.  
- **`<main>`**: reune todo el contenido principal del sitio.  
- **`<section>`**: separa las areas de Hero, Productos, Reseñas y Contacto.  
- **`<footer>`**: cierra la pagina con los enlaces, el logo y los derechos de autor.

---

## 🎯 Hero
El **Hero** es la seccion principal o “pantalla de presentacion” del sitio.  
Es lo primero que ve el usuario al entrar: el titulo, una breve descripcion y un llamado a la accion.  
En este caso, el Hero comunica la esencia del proyecto con el mensaje:

> “Tu marca tambien puede verse bien en la web.”

Ademas, incluye:
- Un fondo con **efecto parallax**, que genera sensacion de profundidad al desplazarse.  
- Chips o etiquetas que muestran los servicios principales.  
- Un boton que invita a contactar.

---

### ✨ ¿Que es el efecto *Parallax*?
El **Parallax** es un efecto visual en el que el fondo se mueve a una velocidad diferente al contenido de primer plano.  
Esto crea una sensacion de movimiento y profundidad, haciendo que la pagina se sienta mas viva y moderna.  
Se aplico sobre las imagenes de fondo en el Hero, Productos y Reseñas.

---

## 💼 Productos
Esta seccion presenta los servicios agrupados en **cards**, organizadas con **Flexbox** para que sean totalmente **responsivas**.  
Cada card muestra un paquete distinto:
- Starter Brand  
- Web Pro  
- E-commerce  
- Social Boost  

El fondo tiene una imagen con efecto de profundidad y oscuro para mantener la estetica del resto del sitio.

---

## 💬 Reseñas
Aca se muestran opiniones simuladas de clientes satisfechos.  
Esta maquetada con **CSS Grid**, una tecnica moderna que permite organizar el contenido en una cuadricula flexible.  

### 🧱 ¿Que es CSS Grid?
**CSS Grid** es un sistema de diseño que permite dividir la pagina en columnas y filas, logrando estructuras mas precisas y adaptables que con los metodos tradicionales.  
En esta web, se usa para distribuir las reseñas en distintas proporciones segun el tamaño de pantalla.

El fondo tambien tiene un leve **parallax** con una textura de codigo, reforzando el estilo visual “dev”.

---

## ✉️ Contacto
El formulario esta conectado con **Formspree**, lo que permite recibir los mensajes directamente por mail sin necesidad de backend.  
Tiene validacion de campos, mensajes claros y un diseño limpio y consistente con el resto del sitio.

---

## 🎨 Diseño y estilo

El estilo general esta basado en tonos **violeta, negro y gris**, buscando un equilibrio entre lo digital y lo elegante.  
Se usaron dos tipografías de Google Fonts:
- **Bebas Neue** para los titulos  
- **Roboto** para el texto  

### 🌈 ¿Que son los gradientes?
Los **gradientes** son transiciones suaves entre dos o mas colores.  
Se usan en el fondo del sitio para generar luz, movimiento y una sensacion tecnologica sin usar imágenes pesadas.  
En este diseño se combinaron **gradientes lineales** y **radiales**, mezclando violetas y tonos oscuros para crear profundidad y contraste.

El diseño combina **sombra suave**, **bordes redondeados** y **efectos de hover**, para transmitir modernidad sin perder claridad visual.

---

## ⚙️ Aspectos técnicos
- Fondo con **gradientes** y **radiales** superpuestos.  
- Uso de **Flexbox** y **Grid** para una maquetacion fluida.  
- Diseño **responsive** con media queries para tablets y celulares.  
- **Efecto parallax** en desktop (desactivado en mobile por rendimiento).  
- Favicon personalizado e imagenes optimizadas.  
- Codigo limpio, comentado y organizado por secciones.
---

## 🧰 Tecnologias usadas
- **HTML5** — estructura semantica del sitio  
- **CSS3** — estilos, efectos visuales y gradientes  
- **Flexbox & CSS Grid** — maquetacion adaptable y moderna  
- **Formspree** — gestion de formularios sin backend  
- **Google Fonts** — tipografias Bebas Neue y Roboto  
- **Parallax y animaciones CSS** — profundidad y dinamismo  
- **Media Queries** — adaptacion a distintos tamaños de pantalla  
- **Favicon y optimizacion de recursos**  
---
## 🛒 Tienda dinamica (API + JavaScript)

Incluye una seccion de Tienda desarrollada con JS, que consume datos desde una API REST publica utilizando fetch().

Los productos se cargan de forma dinamica en el DOM, generando tarjetas que muestran:

- Imagen del producto

- Nombre

- Precio

Botón para agregar al carrito

Esta sección simula el funcionamiento real de un e-commerce, permitiendo demostrar el uso de JS y APIs sin necesidad de un backend propio.

## 🧠 Carrito de compras dinámico

El sitio cuenta con un carrito de compras funcional, implementado completamente con Js, que permite:

- Agregar productos desde la tienda

- Aumentar y disminuir cantidades

- Eliminar productos del carrito

- Calcular el total de la compra en tiempo real

- Mostrar un contador dinámico de productos en la barra de navegacion

## 💾 Persistencia con LocalStorage

El estado del carrito se guarda en localStorage, lo que permite:

Que los productos no se pierdan al recargar la página

Mantener el carrito activo incluso al cerrar y volver a abrir el sitio

Esto reproduce el comportamiento tipico de un e-commerce real.

## 🧪 Manipulacion del DOM y validaciones

Se utilizo Js para:

Renderizar dinamicamente productos y el carrito

Escuchar eventos del usuario (agregar, quitar, eliminar productos)

Actualizar totales y contadores en tiempo real

Mostrar mensajes cuando el carrito esta vacio

El formulario de contacto utiliza validaciones basicas de HTML (required, tipo email) y esta conectado a Formspree, permitiendo recibir consultas por correo electrónico sin necesidad de backend.


## 🚀 Resultado
El sitio logra comunicar la esencia de **Creative Verse**:  
una marca que mezcla creatividad, diseño y desarrollo con una impronta profesional y moderna.  
Visualmente, transmite confianza, innovacion y un enfoque digital sin perder calidez.
