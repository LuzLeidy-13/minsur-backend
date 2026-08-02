const mongoose = require('mongoose');

const TurnoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  horaInicio: { type: String, required: true },
  horaFin: { type: String, required: true },
  personalAsignado: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Turno', TurnoSchema);