const express = require('express');
const router = express.Router();
const Personal = require('../models/Personal');

// Obtener todos (con filtros)
router.get('/', async (req, res) => {
  try {
    const { cargo, area, turno, activo } = req.query;
    const filter = {};
    if (cargo) filter.cargo = cargo;
    if (area) filter.area = area;
    if (turno) filter.turno = turno;
    if (activo !== undefined) filter.activo = activo === 'true';
    const personal = await Personal.find(filter);
    res.json({ success: true, personal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Obtener cargos únicos (para el filtro)
router.get('/cargos', async (req, res) => {
  try {
    const cargos = await Personal.distinct('cargo');
    res.json({ success: true, cargos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Obtener uno
router.get('/:id', async (req, res) => {
  try {
    const personal = await Personal.findById(req.params.id);
    if (!personal) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, personal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Crear
router.post('/', async (req, res) => {
  try {
    const nuevo = new Personal(req.body);
    await nuevo.save();
    res.json({ success: true, personal: nuevo });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Actualizar
router.put('/:id', async (req, res) => {
  try {
    const actualizado = await Personal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizado) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, personal: actualizado });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Eliminar
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Personal.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;