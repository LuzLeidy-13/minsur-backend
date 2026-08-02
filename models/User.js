const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // En producción usar hash
  nombre: { type: String, required: true },
  rol: { type: String, enum: ['admin', 'supervisor', 'personal'], default: 'personal' },
  activo: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);