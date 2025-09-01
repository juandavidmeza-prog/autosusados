const mysql = require('mysql2/promise');

const connection = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',              // deja vacío si root no tiene clave
  database: 'autosusados',   // <-- ¡ESTE es el nombre correcto!
  waitForConnections: true,
  connectionLimit: 10
});

// Obtener todos los autos
async function obtenerAutos() {
  const [rows] = await connection.query('SELECT * FROM autos');
  return rows;
}

// Insertar un auto
async function crearAuto(Modelo, Anio, Estado, Km, Precio_en_dolares, MSRP) {
  const [result] = await connection.query(
    `INSERT INTO autos (Modelo, Anio, Estado, Km, Precio_en_dolares, MSRP)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [Modelo, Anio, Estado, Km, Precio_en_dolares, MSRP]
  );
  return result;
}

module.exports = { obtenerAutos, crearAuto };
