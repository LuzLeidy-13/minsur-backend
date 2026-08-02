const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Obtener todos
router.get('/', async (req, res) => {
  try {
    const usuarios = await User.find().select('-password');
    res.json({ success: true, usuarios });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Obtener uno
router.get('/:id', async (req, res) => {
  try {
    const usuario = await User.findById(req.params.id).select('-password');
    if (!usuario) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, usuario });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Crear
router.post('/', async (req, res) => {
  try {
    // En producción hashear password
    const nuevo = new User(req.body);
    await nuevo.save();
    const { password, ...userData } = nuevo.toObject();
    res.json({ success: true, usuario: userData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Actualizar
router.put('/:id', async (req, res) => {
  try {
    const { password, ...updateData } = req.body;
    if (password) {
      // En producción hashear nueva contraseña
      updateData.password = password;
    }
    const actualizado = await User.findByIdAndUpdate(req.params.id, updateData, { new: true }).select('-password');
    if (!actualizado) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true, usuario: actualizado });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Eliminar
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await User.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;