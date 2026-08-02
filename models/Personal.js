const mongoose = require('mongoose');

const PersonalSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  cargo: { type: String, required: true },
  area: { type: String, required: true },
  turno: { type: String, required: true },
  activo: { type: Boolean, default: true },
  esEncargado: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Personal', PersonalSchema);