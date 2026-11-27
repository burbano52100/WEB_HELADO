/* configuración del servidor, middlewares y rutas de la api */
const express = require("express");
const cors = require("cors");
const path = require("path");
const { inicializarbasedatos, obtenerproductos } = require("./basedatos");

const aplicacion = express();
const puerto = process.env.port || 3000;

aplicacion.use(cors());

aplicacion.get("/api/productos", async (_solicitud, respuesta) => {
  try {
    const productos = await obtenerproductos();
    respuesta.json(productos);
  } catch (error) {
    respuesta.status(500).json({ error: "no se pudieron obtener los productos" });
  }
});

/* sirve el frontend estático e inicia el servidor tras inicializar la base de datos */
aplicacion.use(express.static(path.join(__dirname, "../frontend")));

inicializarbasedatos()
  .then(() => {
    aplicacion.listen(puerto, () => {
      console.log(`servidor corriendo en http://localhost:${puerto}`);
    });
  })
  .catch((error) => {
    console.error("error al inicializar la base de datos:", error);
    process.exit(1);
  });
