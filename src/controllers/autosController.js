const { Router } = require('express');
const router = Router();

const autosModel = require('../models/autosModel');

router.get('/api/autos', async (req, res) => {
  try {
    const autos = await autosModel.obtenerAutos();
    res.status(200).json(autos);
  } catch (error) {
    console.error('Error al obtener los autos:', error);
    res.status(500).json({ error: 'Error del servidor al obtener los autos' });
  }
});

router.post('/api/autos', async (req, res) => {
  try {
    const { Modelo, Anio, Estado, Km, Precio_en_dolares, MSRP } = req.body;
    await autosModel.crearAuto(Modelo, Anio, Estado, Km, Precio_en_dolares, MSRP);
    res.status(201).json({ mensaje: 'Auto creado con éxito' });
  } catch (error) {
    console.error('Error al insertar auto:', error);
    res.status(500).json({ error: 'Error del servidor al insertar auto' });
  }
});

module.exports = router;   // <-- IMPORTANTE: exportar el router directamente
