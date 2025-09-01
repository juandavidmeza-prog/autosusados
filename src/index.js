const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const autosController = require('./controllers/autosController'); // devuelve un Router

const app = express();
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

// Como el controlador ya trae /api en las rutas, aquí va sin prefijo:
app.use(autosController);

app.listen(3000, () => {
  console.log('Servidor ejecutándose en http://localhost:3000');
});
