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

/* número de whatsapp del negocio (código de país + número, sin espacios ni +) */
const numero_whatsapp = "573159959845";

/* renderiza las tarjetas de productos en el contenedor */
function mostrarproductos(lista_productos, productos) {
  productos.forEach((producto, indice) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta revelar";
    tarjeta.style.setProperty("--sabor", producto.color);
    /* posición de la tarjeta: los helados saludan en orden al llegar a sabores */
    tarjeta.style.setProperty("--orden", indice);

    /* foto del helado sobre un círculo del color del sabor */
    const foto = document.createElement("div");
    foto.className = "tarjeta-foto";

    const imagen = document.createElement("img");
    imagen.className = "tarjeta-imagen";
    /* la foto aparece suave cuando termina de cargar */
    const mostrar = () => imagen.classList.add("cargada");
    imagen.addEventListener("load", mostrar, { once: true });
    imagen.addEventListener("error", mostrar, { once: true });
    imagen.src = producto.imagen;
    imagen.alt = `helado de ${producto.nombre.toLowerCase()}`;
    imagen.width = 400;
    imagen.height = 400;
    imagen.loading = "lazy";
    imagen.decoding = "async";
    foto.appendChild(imagen);

    /* el nombre es un botón que cubre toda la tarjeta: al tocarla se abre la vista del sabor */
    const nombre = document.createElement("h3");
    const abrir = document.createElement("button");
    abrir.type = "button";
    abrir.className = "tarjeta-boton";
    abrir.textContent = producto.nombre;
    abrir.setAttribute("aria-haspopup", "dialog");
    abrir.addEventListener("click", () => abrirsabor(producto));
    nombre.appendChild(abrir);

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement("p");
    precio.className = "precio";
    precio.textContent = `$${producto.precio.toLocaleString("es-CO")}`;

    /* aviso que aparece al pasar el cursor */
    const ver = document.createElement("span");
    ver.className = "tarjeta-ver";
    ver.setAttribute("aria-hidden", "true");
    ver.textContent = "ver sabor →";

    tarjeta.append(foto, nombre, descripcion, precio, ver);
    lista_productos.appendChild(tarjeta);
  });
}

/* cinta de sabores: pone todos los helados dos veces seguidas para que el
   desplazamiento infinito (css) no tenga cortes */
function mostrarcinta(pista, productos) {
  [...productos, ...productos].forEach((producto) => {
    const item = document.createElement("div");
    item.className = "cinta-item";
    item.style.setProperty("--sabor", producto.color);

    const imagen = document.createElement("img");
    imagen.src = producto.imagen;
    imagen.alt = "";
    imagen.width = 110;
    imagen.height = 110;
    imagen.loading = "lazy";
    imagen.decoding = "async";

    const nombre = document.createElement("span");
    nombre.textContent = producto.nombre;

    item.append(imagen, nombre);
    pista.appendChild(item);
  });
}

/* vista del sabor: llena la ventana con su foto, color, precio y un mensaje
   de whatsapp que ya trae el nombre del sabor */
function abrirsabor(producto) {
  const ventana = document.getElementById("modal-sabor");
  const imagen = ventana.querySelector(".sabor-imagen");
  const mensaje = `hola, quiero pedir un helado de ${producto.nombre.toLowerCase()}`;

  ventana.style.setProperty("--sabor", producto.color);
  imagen.src = producto.imagen;
  imagen.alt = `helado de ${producto.nombre.toLowerCase()}`;
  ventana.querySelector("h2").textContent = producto.nombre;
  ventana.querySelector(".modal-descripcion").textContent = producto.descripcion;
  ventana.querySelector(".sabor-precio").textContent = `$${producto.precio.toLocaleString("es-CO")}`;
  ventana.querySelector(".boton-whatsapp").href = `https://wa.me/${numero_whatsapp}?text=${encodeURIComponent(mensaje)}`;

  ventana.showModal();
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

/* el encabezado es transparente sobre la foto de inicio y se vuelve sólido,
   con sombra, cuando la página baja más de 80px */
function activarencabezado() {
  const encabezado = document.querySelector(".encabezado");
  const actualizar = () => encabezado.classList.toggle("desplazado", window.scrollY > 80);

  window.addEventListener("scroll", actualizar, { passive: true });
  actualizar();
}

/* detiene el desplazamiento animado que esté en curso */
let detener_desplazamiento = () => {};

/* desplaza la página hasta el destino: arranca suave, acelera y frena con calma */
function desplazarhacia(destino, sin_animacion, alterminar) {
  detener_desplazamiento();

  const margen = parseFloat(getComputedStyle(destino).scrollMarginTop) || 0;
  const inicio = window.scrollY;
  const maximo = document.documentElement.scrollHeight - window.innerHeight;
  const final = Math.min(Math.max(destino.getBoundingClientRect().top + inicio - margen, 0), maximo);
  const distancia = final - inicio;

  if (sin_animacion) {
    window.scrollTo({ top: final, behavior: "instant" });
    alterminar();
    return;
  }

  /* más lejos tarda un poco más, entre 0.8 y 1.5 segundos */
  const duracion = Math.min(Math.max(Math.abs(distancia), 800), 1500);
  const suavizar = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const control = new AbortController();
  let comienzo = null;
  let cuadro = 0;

  detener_desplazamiento = () => {
    cancelAnimationFrame(cuadro);
    control.abort();
  };

  /* si la persona usa la rueda o toca la pantalla, le devolvemos el control */
  window.addEventListener("wheel", detener_desplazamiento, { passive: true, signal: control.signal });
  window.addEventListener("touchstart", detener_desplazamiento, { passive: true, signal: control.signal });

  const paso = (tiempo) => {
    if (comienzo === null) comienzo = tiempo;
    const progreso = Math.min((tiempo - comienzo) / duracion, 1);
    window.scrollTo({ top: inicio + distancia * suavizar(progreso), behavior: "instant" });

    if (progreso < 1) {
      cuadro = requestAnimationFrame(paso);
    } else {
      control.abort();
      alterminar();
    }
  };

  cuadro = requestAnimationFrame(paso);
}

/* al llegar a sabores se destaca el título y los helados saludan uno tras otro */
function destacarsabores(seccion) {
  seccion.classList.remove("llegada");
  void seccion.offsetWidth; /* reinicia la animación si ya se había mostrado */
  seccion.classList.add("llegada");
}

/* los enlaces internos (inicio, sabores) llevan a su sección con animación */
function activarnavegacion() {
  const reducir_movimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((enlace) => {
    enlace.addEventListener("click", (evento) => {
      const destino = document.querySelector(enlace.getAttribute("href"));
      if (!destino) return;

      evento.preventDefault();
      desplazarhacia(destino, reducir_movimiento.matches, () => {
        if (destino.id === "sabores") destacarsabores(destino);
      });
    });
  });
}

/* titular de la portada: cada palabra aparece una tras otra (el texto sigue en el html) */
function activartitular() {
  const titulo = document.querySelector(".hero-contenido h1");
  const partes = [...titulo.childNodes];
  let indice = 0;

  titulo.textContent = "";
  partes.forEach((nodo) => {
    if (nodo.nodeType !== Node.TEXT_NODE) {
      titulo.appendChild(nodo);
      return;
    }
    nodo.textContent.split(/(\s+)/).forEach((trozo) => {
      if (!trozo) return;
      if (/^\s+$/.test(trozo)) {
        titulo.append(" ");
        return;
      }
      const palabra = document.createElement("span");
      palabra.className = "palabra";
      palabra.textContent = trozo;
      palabra.style.setProperty("--i", indice++);
      titulo.appendChild(palabra);
    });
  });

  titulo.classList.add("cinetico");
}

/* texto rotativo de la portada: "hoy se antoja ..." recorre la lista de productos,
   cambiando el nombre del sabor cada pocos segundos */
function activarrotativo() {
  const palabra = document.querySelector(".rotativo");
  const reducir_movimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
  let indice = 0;

  const mostrar = () => {
    const producto = productos[indice];
    palabra.textContent = producto.nombre.toLowerCase();
    /* reinicia la animación de entrada en cada cambio */
    palabra.classList.remove("cambio");
    void palabra.offsetWidth;
    palabra.classList.add("cambio");
    indice = (indice + 1) % productos.length;
  };

  mostrar();
  /* si la persona pidió menos movimiento, el sabor se queda quieto */
  if (!reducir_movimiento.matches) setInterval(mostrar, 2600);
}

/* cifras de la historia: cuentan desde cero hasta su valor cuando aparecen en pantalla */
function activarcontadores() {
  const cifras = document.querySelectorAll("[data-contar]");
  const reducir_movimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
  /* "sabores" toma el total de la lista de productos; las demás usan su número */
  const meta = (cifra) => (cifra.dataset.contar === "sabores" ? productos.length : Number(cifra.dataset.contar));
  const escribir = (cifra, valor) => {
    cifra.textContent = `${valor}${cifra.dataset.sufijo || ""}`;
  };

  /* sin animación: se muestra el valor final directamente */
  if (reducir_movimiento.matches || !("IntersectionObserver" in window)) {
    cifras.forEach((cifra) => escribir(cifra, meta(cifra)));
    return;
  }

  const observador = new IntersectionObserver((entradas) => {
    entradas
      .filter((entrada) => entrada.isIntersecting)
      .forEach((entrada) => {
        const cifra = entrada.target;
        const final = meta(cifra);
        let comienzo = null;
        observador.unobserve(cifra);

        /* 1.4 segundos, frenando al final */
        const paso = (tiempo) => {
          if (comienzo === null) comienzo = tiempo;
          const progreso = Math.min((tiempo - comienzo) / 1400, 1);
          escribir(cifra, Math.round(final * (1 - Math.pow(1 - progreso, 3))));
          if (progreso < 1) requestAnimationFrame(paso);
        };
        requestAnimationFrame(paso);
      });
  }, { threshold: 0.6 });

  cifras.forEach((cifra) => {
    escribir(cifra, 0);
    observador.observe(cifra);
  });
}

/* menú lateral en celulares: el botón abre y cierra el panel; tocar un enlace,
   tocar fuera del panel o la tecla escape también lo cierran */
function activarmenu() {
  const boton = document.querySelector(".menu-boton");
  const panel = document.getElementById("menu-principal");

  const cambiar = (abierto) => {
    document.body.classList.toggle("menu-abierto", abierto);
    boton.setAttribute("aria-expanded", abierto);
    boton.setAttribute("aria-label", abierto ? "cerrar menú" : "abrir menú");
  };

  boton.addEventListener("click", () => cambiar(!document.body.classList.contains("menu-abierto")));

  panel.addEventListener("click", (evento) => {
    if (evento.target.closest("a, button")) cambiar(false);
  });

  document.addEventListener("click", (evento) => {
    if (!document.body.classList.contains("menu-abierto")) return;
    if (!panel.contains(evento.target) && !boton.contains(evento.target)) cambiar(false);
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && document.body.classList.contains("menu-abierto")) cambiar(false);
  });
}

/* ventanas emergentes (contacto y sabor): salen con una animación y se cierran
   con la x, con la tecla escape o al hacer clic en el fondo oscuro */
function activarventana(ventana) {
  const cerrar = () => ventana.classList.add("cerrando");

  /* cuando termina la animación de salida se cierra de verdad */
  ventana.addEventListener("animationend", (evento) => {
    if (evento.target !== ventana || evento.animationName !== "cerrar-modal") return;
    ventana.close();
    ventana.classList.remove("cerrando");
  });

  ventana.querySelector(".cerrar-contacto").addEventListener("click", cerrar);

  /* la tecla escape también cierra con la animación de salida */
  ventana.addEventListener("cancel", (evento) => {
    evento.preventDefault();
    cerrar();
  });

  /* cierra solo al hacer clic en el fondo oscuro, no en su relleno */
  ventana.addEventListener("click", (evento) => {
    if (evento.target !== ventana) return;
    const area = ventana.getBoundingClientRect();
    const fuera =
      evento.clientX < area.left || evento.clientX > area.right ||
      evento.clientY < area.top || evento.clientY > area.bottom;
    if (fuera) cerrar();
  });
}

/* marca en el menú la sección que se está viendo */
function activarmenuactivo() {
  if (!("IntersectionObserver" in window)) return;
  const enlaces = document.querySelectorAll('.enlaces-navegacion a[href^="#"]');

  const observador = new IntersectionObserver((entradas) => {
    entradas
      .filter((entrada) => entrada.isIntersecting)
      .forEach((entrada) => {
        enlaces.forEach((enlace) => {
          if (enlace.getAttribute("href") === `#${entrada.target.id}`) {
            enlace.setAttribute("aria-current", "location");
          } else {
            enlace.removeAttribute("aria-current");
          }
        });
      });
  }, { rootMargin: "-45% 0px -50% 0px" });

  document.querySelectorAll("section[id]").forEach((seccion) => observador.observe(seccion));
}

/* inclinación 3d suave de las tarjetas y luz que sigue al cursor (solo con ratón) */
function activarinclinacion() {
  const permitido = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

  document.querySelectorAll(".tarjeta").forEach((tarjeta) => {
    tarjeta.addEventListener("pointermove", (evento) => {
      if (!permitido.matches) return;
      const area = tarjeta.getBoundingClientRect();
      const x = (evento.clientX - area.left) / area.width - 0.5;
      const y = (evento.clientY - area.top) / area.height - 0.5;
      /* máximo 4 grados hacia cada lado */
      tarjeta.style.setProperty("--giro-x", `${(-y * 8).toFixed(2)}deg`);
      tarjeta.style.setProperty("--giro-y", `${(x * 8).toFixed(2)}deg`);
      tarjeta.style.setProperty("--luz-x", `${((x + 0.5) * 100).toFixed(1)}%`);
      tarjeta.style.setProperty("--luz-y", `${((y + 0.5) * 100).toFixed(1)}%`);
    });

    tarjeta.addEventListener("pointerleave", () => {
      ["--giro-x", "--giro-y", "--luz-x", "--luz-y"].forEach((propiedad) => tarjeta.style.removeProperty(propiedad));
    });
  });
}

/* muestra los sabores, las animaciones y activa el menú y las ventanas */
document.addEventListener("DOMContentLoaded", () => {
  mostrarproductos(document.getElementById("lista-productos"), productos);
  mostrarcinta(document.getElementById("cinta-sabores"), productos);
  activartitular();
  activarrotativo();
  activarcontadores();
  activarrevelado();
  activarencabezado();
  activarnavegacion();
  activarmenuactivo();
  activarmenu();
  activarinclinacion();

  /* año actual en el pie para que no quede desactualizado */
  document.getElementById("anio").textContent = new Date().getFullYear();

  const modal_contacto = document.getElementById("modal-contacto");

  document.querySelectorAll("[data-abrir-contacto]").forEach((boton) => {
    boton.addEventListener("click", () => {
      modal_contacto.showModal();
    });
  });

  activarventana(modal_contacto);
  activarventana(document.getElementById("modal-sabor"));
});
