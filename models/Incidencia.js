const mongoose = require('mongoose');

const IncidenciaSchema = new mongoose.Schema({
  fecha: { type: Date, required: true },
  area: { type: String, required: true },
  descripcion: { type: String, required: true },
  gravedad: { type: String, enum: ['Baja', 'Media', 'Alta'], default: 'Baja' },
  resuelta: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Incidencia', IncidenciaSchema);