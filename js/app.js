/* lista de sabores: para cambiar un sabor, su precio, su color o su imagen, edita solo esta lista */
const productos = [
  { nombre: "Vainilla", descripcion: "Helado clásico de vainilla natural.", precio: 8000, color: "#ecc86f", imagen: "imagenes/sabores/vainilla.png" },
  { nombre: "Chocolate", descripcion: "Helado intenso de chocolate artesanal.", precio: 9000, color: "#7b4a32", imagen: "imagenes/sabores/chocolate.png" },
  { nombre: "Cookies & Cream", descripcion: "Crema suave con trozos de galleta.", precio: 9500, color: "#5f5552", imagen: "imagenes/sabores/cookies_cream.png" },
  { nombre: "Arequipe", descripcion: "Dulce de leche cremoso y casero.", precio: 9500, color: "#c98a45", imagen: "imagenes/sabores/arequipe.png" },
  { nombre: "Café", descripcion: "Sabor a café tostado recién molido.", precio: 9000, color: "#8a5a3c", imagen: "imagenes/sabores/cafe.png" },
  { nombre: "Fresa", descripcion: "Helado refrescante de fresa natural.", precio: 8500, color: "#ef6f86", imagen: "imagenes/sabores/fresa.png" },
  { nombre: "Mango biche", descripcion: "Mango verde con sal, limón y ají.", precio: 9500, color: "#9cbf3b", imagen: "imagenes/sabores/mango_biche.png" },
  { nombre: "Mango maduro", descripcion: "Helado tropical de mango maduro.", precio: 9500, color: "#f4a53a", imagen: "imagenes/sabores/mango_maduro.png" },
  { nombre: "Maracuyá", descripcion: "Frutal y ácido, con todo su aroma.", precio: 9500, color: "#eebb22", imagen: "imagenes/sabores/maracuya.png" },
  { nombre: "Limón cremoso", descripcion: "Cítrico refrescante con textura cremosa.", precio: 9000, color: "#b9d25a", imagen: "imagenes/sabores/limon_cremoso.png" },
  { nombre: "Mora", descripcion: "Mora fresca y ligeramente ácida.", precio: 9000, color: "#7d3a6b", imagen: "imagenes/sabores/mora.png" },
  { nombre: "Frutos rojos", descripcion: "Mezcla de frutos rojos naturales.", precio: 9500, color: "#c4334f", imagen: "imagenes/sabores/frutos_rojos.png" },
  { nombre: "Banano y mantequilla de maní", descripcion: "Banano maduro con mantequilla de maní.", precio: 10000, color: "#d9ac55", imagen: "imagenes/sabores/banano_mani.png" },
  { nombre: "Menta con chispas de chocolate", descripcion: "Menta fresca con chispas de chocolate.", precio: 10000, color: "#6cc4a1", imagen: "imagenes/sabores/menta_chispas.png" },
  { nombre: "Ron con pasas", descripcion: "Ron añejo con pasas maceradas.", precio: 10500, color: "#a0663f", imagen: "imagenes/sabores/ron_pasas.png" },
  { nombre: "Pistacho", descripcion: "Pistacho tostado y finamente molido.", precio: 10500, color: "#93b464", imagen: "imagenes/sabores/pistacho.png" },
  { nombre: "Coco con panela", descripcion: "Coco rallado con dulce de panela.", precio: 10000, color: "#c9a26b", imagen: "imagenes/sabores/coco_panela.png" },
  { nombre: "Cheesecake de frutos rojos", descripcion: "Cheesecake cremoso con frutos rojos.", precio: 11000, color: "#e0899b", imagen: "imagenes/sabores/cheesecake_frutos_rojos.png" }
];

/* renderiza las tarjetas de productos en el contenedor */
function mostrarproductos(lista_productos, productos) {
  productos.forEach((producto) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta revelar";
    tarjeta.style.setProperty("--sabor", producto.color);

    /* foto del helado sobre un círculo del color del sabor */
    const foto = document.createElement("div");
    foto.className = "tarjeta-foto";

    const imagen = document.createElement("img");
    imagen.className = "tarjeta-imagen";
    imagen.src = producto.imagen;
    imagen.alt = `helado de ${producto.nombre.toLowerCase()}`;
    imagen.width = 400;
    imagen.height = 400;
    imagen.loading = "lazy";
    imagen.decoding = "async";
    foto.appendChild(imagen);

    const nombre = document.createElement("h3");
    nombre.textContent = producto.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement("p");
    precio.className = "precio";
    precio.textContent = `$${producto.precio.toLocaleString("es-CO")}`;

    tarjeta.append(foto, nombre, descripcion, precio);
    lista_productos.appendChild(tarjeta);
  });
}

/* muestra con animación los elementos .revelar cuando entran en pantalla */
function activarrevelado() {
  const elementos = document.querySelectorAll(".revelar");

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((elemento) => elemento.classList.add("visible"));
    return;
  }

  const observador = new IntersectionObserver((entradas) => {
    entradas
      .filter((entrada) => entrada.isIntersecting)
      .forEach((entrada, indice) => {
        /* los que aparecen juntos entran uno tras otro */
        entrada.target.style.setProperty("--retraso", `${Math.min(indice, 6) * 80}ms`);
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  elementos.forEach((elemento) => observador.observe(elemento));
}

/* agrega sombra al encabezado cuando la página se desplaza */
function activarencabezado() {
  const encabezado = document.querySelector(".encabezado");
  const actualizar = () => encabezado.classList.toggle("desplazado", window.scrollY > 10);

  window.addEventListener("scroll", actualizar, { passive: true });
  actualizar();
}

/* muestra los sabores, las animaciones y activa la ventana de contacto */
document.addEventListener("DOMContentLoaded", () => {
  mostrarproductos(document.getElementById("lista-productos"), productos);
  activarrevelado();
  activarencabezado();

  /* año actual en el pie para que no quede desactualizado */
  document.getElementById("anio").textContent = new Date().getFullYear();

  const modal_contacto = document.getElementById("modal-contacto");
  const cerrar_contacto = document.getElementById("cerrar-contacto");

  document.querySelectorAll("[data-abrir-contacto]").forEach((boton) => {
    boton.addEventListener("click", () => {
      modal_contacto.showModal();
    });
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
