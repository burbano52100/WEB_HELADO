/* conexión sqlite y utilidades para ejecutar consultas */
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const ruta_basedatos = path.join(__dirname, "../database/helados.db");
const basedatos = new sqlite3.Database(ruta_basedatos);

function ejecutar(consulta_sql, parametros = []) {
  return new Promise((resolver, rechazar) => {
    basedatos.run(consulta_sql, parametros, function al_ejecutar(error) {
      if (error) rechazar(error);
      else resolver(this);
    });
  });
}

function consultar(consulta_sql, parametros = []) {
  return new Promise((resolver, rechazar) => {
    basedatos.all(consulta_sql, parametros, (error, filas) => {
      if (error) rechazar(error);
      else resolver(filas);
    });
  });
}

/* crea la tabla, inserta datos iniciales si está vacía y expone consultas */
async function inicializarbasedatos() {
  await ejecutar(`
    create table if not exists productos (
      id integer primary key autoincrement,
      nombre text not null,
      descripcion text not null,
      precio integer not null
    )
  `);

  const filas = await consultar("select count(*) as total from productos");
  if (filas[0].total === 0) {
    const datos_iniciales = [
      ["Vainilla", "Helado clásico de vainilla natural.", 8000],
      ["Chocolate", "Helado intenso de chocolate artesanal.", 9000],
      ["Cookies & Cream", "Crema suave con trozos de galleta.", 9500],
      ["Arequipe", "Dulce de leche cremoso y casero.", 9500],
      ["Café", "Sabor a café tostado recién molido.", 9000],
      ["Fresa", "Helado refrescante de fresa natural.", 8500],
      ["Mango biche", "Mango verde con sal, limón y ají.", 9500],
      ["Mango maduro", "Helado tropical de mango maduro.", 9500],
      ["Maracuyá", "Frutal y ácido, con todo su aroma.", 9500],
      ["Limón cremoso", "Cítrico refrescante con textura cremosa.", 9000],
      ["Mora", "Mora fresca y ligeramente ácida.", 9000],
      ["Frutos rojos", "Mezcla de frutos rojos naturales.", 9500],
      ["Banano y mantequilla de maní", "Banano maduro con mantequilla de maní.", 10000],
      ["Menta con chispas de chocolate", "Menta fresca con chispas de chocolate.", 10000],
      ["Ron con pasas", "Ron añejo con pasas maceradas.", 10500],
      ["Pistacho", "Pistacho tostado y finamente molido.", 10500],
      ["Coco con panela", "Coco rallado con dulce de panela.", 10000],
      ["Cheesecake de frutos rojos", "Cheesecake cremoso con frutos rojos.", 11000]
    ];

    for (const [nombre, descripcion, precio] of datos_iniciales) {
      await ejecutar(
        "insert into productos (nombre, descripcion, precio) values (?, ?, ?)",
        [nombre, descripcion, precio]
      );
    }
  }
}

function obtenerproductos() {
  return consultar("select id, nombre, descripcion, precio from productos order by id");
}

module.exports = { inicializarbasedatos, obtenerproductos };
