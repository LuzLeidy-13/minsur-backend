const express = require('express');
const router = express.Router();
const Incidencia = require('../models/Incidencia');

router.get('/', async (req, res) => {
  try {
    const { gravedad, area, fecha } = req.query;
    const filter = {};
    if (gravedad) filter.gravedad = gravedad;
    if (area) filter.area = area;
    if (fecha) {
      const start = new Date(fecha);
      const end = new Date(fecha);
      end.setDate(end.getDate() + 1);
      filter.fecha = { $gte: start, $lt: end };
    }
    const incidencias = await Incidencia.find(filter).sort({ fecha: -1 });
    res.json({ success: true, incidencias });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const incidencia = await Incidencia.findById(req.params.id);
    if (!incidencia) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, incidencia });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const nueva = new Incidencia(req.body);
    await nueva.save();
    res.json({ success: true, incidencia: nueva });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const actualizada = await Incidencia.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizada) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, incidencia: actualizada });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const eliminada = await Incidencia.findByIdAndDelete(req.params.id);
    if (!eliminada) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;