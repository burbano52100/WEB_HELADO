/* lista de sabores: para cambiar un sabor o un precio, edita solo esta lista */
const productos = [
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
function mostrarproductos(lista_productos, productos) {
  productos.forEach((producto, indice) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.style.setProperty("--retraso", `${indice * 45}ms`);

    const nombre = document.createElement("h3");
    nombre.textContent = producto.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement("p");
    precio.className = "precio";
    precio.textContent = `$${producto.precio.toLocaleString("es-CO")}`;

    tarjeta.append(nombre, descripcion, precio);
    lista_productos.appendChild(tarjeta);
  });
}

/* muestra los sabores y activa la ventana de contacto */
document.addEventListener("DOMContentLoaded", () => {
  mostrarproductos(document.getElementById("lista-productos"), productos);

  const boton_contacto = document.getElementById("boton-contacto");
  const modal_contacto = document.getElementById("modal-contacto");
  const cerrar_contacto = document.getElementById("cerrar-contacto");

  boton_contacto.addEventListener("click", () => {
    modal_contacto.showModal();
  });

  cerrar_contacto.addEventListener("click", () => {
    modal_contacto.close();
  });

  /* cierra la ventana solo al hacer clic en el fondo oscuro, no en su relleno */
  modal_contacto.addEventListener("click", (evento) => {
    if (evento.target !== modal_contacto) return;
    const area = modal_contacto.getBoundingClientRect();
    const fuera =
      evento.clientX < area.left || evento.clientX > area.right ||
      evento.clientY < area.top || evento.clientY > area.bottom;
    if (fuera) modal_contacto.close();
  });
});
