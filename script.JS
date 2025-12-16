// API 
const API_URL = "https://fakestoreapi.com/products";

// DOM
const catalogoGrid = document.getElementById("catalogo-grid");
const carritoLista = document.getElementById("carrito-lista");
const carritoCount = document.getElementById("carrito-count");
const carritoTotal = document.getElementById("carrito-total");

// Carrito  
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const PRECIOS_ARG = {
  9: 180000,   //Externo 2tb
  10: 120000, // Externo 1tb
  11: 350000, // Externo 256GB
  12: 280000, // Disco SSD
  13: 345000, // Monitor simple
  14: 610000  // Monitor curvo
};

/* cargar productos*/

async function cargarProductos() {
  try {
    const res = await fetch(API_URL);
    let productos = await res.json();

    // filtrar de api lo que necesito
    productos = productos.filter(p => p.category === "electronics");

    // aplicar precios manuales 
    productos = productos.map(p => {
      if (PRECIOS_ARG[p.id]) {
        return {
          ...p,
          price: PRECIOS_ARG[p.id],
          disponible: true
        };
      } else {
        return {
          ...p,
          disponible: false
        };
      }
    });

    renderProductos(productos);
  } catch (error) {
    catalogoGrid.innerHTML = "<p>Error al cargar productos.</p>";
  }
}

/* 2. render productos */

function renderProductos(productos) {
  catalogoGrid.innerHTML = "";

  productos.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("prod-card");

    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>

      ${
        p.disponible
          ? `<p class="price">$${p.price.toLocaleString("es-AR")}</p>
             <button class="btn agregar"
               data-id="${p.id}"
               data-title="${p.title}"
               data-price="${p.price}"
               data-img="${p.image}">
               Agregar al carrito
             </button>`
          : `<p class="price">Consultar stock</p>
             <a href="#contacto" class="btn">Consultar</a>`
      }
    `;

    catalogoGrid.appendChild(card);
  });

  // eventos agregar al carrito
  document.querySelectorAll(".agregar").forEach(btn =>
    btn.addEventListener("click", agregarAlCarrito)
  );
}

/* agregar al carrito */

function agregarAlCarrito(e) {
  const btn = e.target;
  const id = btn.dataset.id;
  const title = btn.dataset.title;
  const price = Number(btn.dataset.price);
  const img = btn.dataset.img;

  const existe = carrito.find(item => item.id === id);

  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({
      id,
      title,
      price,
      img,
      cantidad: 1
    });
  }

  guardarCarrito();
  renderCarrito();
}

/* render carrito */

function renderCarrito() {
  carritoLista.innerHTML = "";

  if (carrito.length === 0) {
    carritoLista.innerHTML = "<p>Tu carrito está vacío.</p>";
    carritoTotal.textContent = "Total: $0";
    carritoCount.textContent = "0";
    return;
  }

  carrito.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("carrito-item");

    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div class="carrito-info">
        <h4>${item.title}</h4>
        <p>$${item.price.toLocaleString("es-AR")}</p>

        <div class="carrito-controls">
          <button class="menos" data-id="${item.id}">-</button>
          <span class="cantidad">${item.cantidad}</span>
          <button class="mas" data-id="${item.id}">+</button>
        </div>

        <button class="eliminar" data-id="${item.id}">Eliminar</button>
      </div>
    `;

    carritoLista.appendChild(div);
  });

  document.querySelectorAll(".mas").forEach(b => b.addEventListener("click", sumarCantidad));
  document.querySelectorAll(".menos").forEach(b => b.addEventListener("click", restarCantidad));
  document.querySelectorAll(".eliminar").forEach(b => b.addEventListener("click", eliminarProducto));

  actualizarTotales();
}

/* modificar cantidades */

function sumarCantidad(e) {
  const item = carrito.find(i => i.id === e.target.dataset.id);
  item.cantidad++;
  guardarCarrito();
  renderCarrito();
}

function restarCantidad(e) {
  const item = carrito.find(i => i.id === e.target.dataset.id);
  if (item.cantidad > 1) {
    item.cantidad--;
  } else {
    carrito = carrito.filter(i => i.id !== item.id);
  }
  guardarCarrito();
  renderCarrito();
}

/* eliminar  */

function eliminarProducto(e) {
  carrito = carrito.filter(i => i.id !== e.target.dataset.id);
  guardarCarrito();
  renderCarrito();
}

/* totales */

function actualizarTotales() {
  const total = carrito.reduce((acc, i) => acc + i.price * i.cantidad, 0);
  carritoTotal.textContent = `Total: $${total.toLocaleString("es-AR")}`;
  carritoCount.textContent = carrito.reduce((acc, i) => acc + i.cantidad, 0);
}

/* localstorage */

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

/* init */

document.addEventListener("DOMContentLoaded", () => {
  cargarProductos();
  renderCarrito();
});

/*validacion de contacto */

const form = document.querySelector(".contact-form");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const mensajeInput = document.getElementById("mensaje");
const formMsg = document.getElementById("form-msg");

if (form) {
  form.addEventListener("submit", function (e) {
    let errores = [];

    // validar nombre
    if (nombreInput.value.trim() === "") {
      errores.push("El nombre es obligatorio.");
    }

    // validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      errores.push("Ingresa un correo electronico valido.");
    }

    // validar mensaje
    if (mensajeInput.value.trim().length < 10) {
      errores.push("El mensaje debe tener al menos 10 caracteres.");
    }

    // si hay errores, frena envio
    if (errores.length > 0) {
      e.preventDefault();
      formMsg.textContent = errores.join(" ");
      formMsg.classList.remove("ok");
      formMsg.classList.add("error");
    } else {
      // mensaje OK 
      formMsg.textContent = "Mensaje listo para enviar 👍";
      formMsg.classList.remove("error");
      formMsg.classList.add("ok");
    }
  });
}
