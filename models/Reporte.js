const mongoose = require('mongoose');

const ReporteSchema = new mongoose.Schema({
  fecha: { type: Date, required: true },
  turno: { type: String, required: true },
  area: { type: String, required: true },
  supervisor: { type: String },
  personal: { type: String },
  descripcion: { type: String, required: true },
  incidencias: { type: Number, default: 0 },
  gravedad: { type: String, enum: ['Baja', 'Media', 'Alta'], default: 'Baja' },
}, { timestamps: true });

module.exports = mongoose.model('Reportes', ReporteSchema);