const express = require('express');
const router = express.Router();
const Turno = require('../models/Turno');

router.get('/', async (req, res) => {
  try {
    const turnos = await Turno.find();
    res.json({ success: true, turnos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const turno = await Turno.findById(req.params.id);
    if (!turno) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, turno });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const nuevo = new Turno(req.body);
    await nuevo.save();
    res.json({ success: true, turno: nuevo });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const actualizado = await Turno.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizado) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, turno: actualizado });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Turno.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;