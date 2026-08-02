const express = require('express');
const router = express.Router();
const Reporte = require('../models/Reporte');

// Obtener todos con filtros
router.get('/', async (req, res) => {
  try {
    const { turno, area, fecha } = req.query;
    const filter = {};
    if (turno) filter.turno = turno;
    if (area) filter.area = area;
    if (fecha) {
      const start = new Date(fecha);
      const end = new Date(fecha);
      end.setDate(end.getDate() + 1);
      filter.fecha = { $gte: start, $lt: end };
    }
    const reportes = await Reporte.find(filter).sort({ fecha: -1 });
    res.json({ success: true, reportes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Obtener uno
router.get('/:id', async (req, res) => {
  try {
    const reporte = await Reporte.findById(req.params.id);
    if (!reporte) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, reporte });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Crear
router.post('/', async (req, res) => {
  try {
    const nuevo = new Reporte(req.body);
    await nuevo.save();
    res.json({ success: true, reporte: nuevo });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Actualizar
router.put('/:id', async (req, res) => {
  try {
    const actualizado = await Reporte.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizado) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, reporte: actualizado });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Eliminar
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Reporte.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;