const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Usuario no encontrado' });
    }
    // En producción comparar hash con bcrypt
    if (user.password !== password) {
      return res.status(401).json({ success: false, message: 'Contraseña incorrecta' });
    }
    if (!user.activo) {
      return res.status(401).json({ success: false, message: 'Usuario inactivo' });
    }
    // Devolver datos del usuario (sin password)
    const { password: _, ...userData } = user.toObject();
    res.json({ success: true, user: userData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;