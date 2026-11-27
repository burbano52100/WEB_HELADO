/* configuración, referencias al dom y datos locales de respaldo */
const url_api = "http://localhost:3000/api/productos";
const lista_productos = document.getElementById("lista-productos");
const estado_productos = document.getElementById("estado-productos");

const productos_locales = [
  { nombre: "Vainilla", descripcion: "Helado clásico de vainilla natural.", precio: 8000 },
  { nombre: "Chocolate", descripcion: "Helado intenso de chocolate artesanal.", precio: 9000 },
  { nombre: "Cookies & Cream", descripcion: "Crema suave con trozos de galleta.", precio: 9500 },
  { nombre: "Arequipe", descripcion: "Dulce de leche cremoso y casero.", precio: 9500 },
  { nombre: "Café", descripcion: "Sabor a café tostado recién molido.", precio: 9000 },
  { nombre: "Fresa", descripcion: "Helado refrescante de fresa natural.", precio: 8500 },
  { nombre: "Mango biche", descripcion: "Mango verde con sal, limón y ají.", precio: 9500 },
  { nombre: "Mango maduro", descripcion: "Helado tropical de mango maduro.", precio: 9500 },
  { nombre: "Maracuyá", descripcion: "Frutal y ácido, con todo su aroma.", precio: 9500 },
  { nombre: "Limón cremoso", descripcion: "Cítrico refrescante con textura cremosa.", precio: 9000 },
  { nombre: "Mora", descripcion: "Mora fresca y ligeramente ácida.", precio: 9000 },
  { nombre: "Frutos rojos", descripcion: "Mezcla de frutos rojos naturales.", precio: 9500 },
  { nombre: "Banano y mantequilla de maní", descripcion: "Banano maduro con mantequilla de maní.", precio: 10000 },
  { nombre: "Menta con chispas de chocolate", descripcion: "Menta fresca con chispas de chocolate.", precio: 10000 },
  { nombre: "Ron con pasas", descripcion: "Ron añejo con pasas maceradas.", precio: 10500 },
  { nombre: "Pistacho", descripcion: "Pistacho tostado y finamente molido.", precio: 10500 },
  { nombre: "Coco con panela", descripcion: "Coco rallado con dulce de panela.", precio: 10000 },
  { nombre: "Cheesecake de frutos rojos", descripcion: "Cheesecake cremoso con frutos rojos.", precio: 11000 }
];

/* renderiza las tarjetas de productos en el contenedor */
function mostrarproductos(productos) {
  lista_productos.innerHTML = "";

  productos.forEach((producto, indice) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.style.setProperty("--retraso", `${indice * 45}ms`);
    tarjeta.innerHTML = `
      <h3>${producto.nombre}</h3>
      <p>${producto.descripcion}</p>
      <p class="precio">$${producto.precio.toLocaleString("es-co")}</p>
    `;
    lista_productos.appendChild(tarjeta);
  });
}

/* carga productos desde la api; si falla, usa datos locales */
async function cargarproductos() {
  try {
    const respuesta = await fetch(url_api);
    if (!respuesta.ok) throw new Error("error al cargar productos");

    const productos = await respuesta.json();
    estado_productos.textContent = "sabores disponibles desde el servidor:";
    mostrarproductos(productos);
  } catch (error) {
    estado_productos.textContent = "mostrando sabores de ejemplo (backend no disponible):";
    mostrarproductos(productos_locales);
  }
}

/* inicia la carga cuando el documento está listo */
document.addEventListener("DOMContentLoaded", () => {
  cargarproductos();

  const boton_contacto = document.getElementById("boton-contacto");
  const modal_contacto = document.getElementById("modal-contacto");
  const cerrar_contacto = document.getElementById("cerrar-contacto");

  boton_contacto.addEventListener("click", (evento) => {
    evento.preventDefault();
    modal_contacto.showModal();
  });

  cerrar_contacto.addEventListener("click", () => {
    modal_contacto.close();
  });

  modal_contacto.addEventListener("click", (evento) => {
    if (evento.target === modal_contacto) modal_contacto.close();
  });
});
