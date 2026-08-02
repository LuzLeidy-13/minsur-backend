require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// ===== IMPORTAR MODELOS (necesarios para el Dashboard) =====
const Personal = require('./models/Personal');
const Reporte = require('./models/Reporte');
const Incidencia = require('./models/Incidencia');
const Turno = require('./models/Turno');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/minsur';
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Conectado a MongoDB'))
.catch(err => console.error('❌ Error al conectar a MongoDB:', err));

// ===== RUTAS EXISTENTES =====
const authRoutes = require('./routes/auth');
const personalRoutes = require('./routes/personal');
const reportesRoutes = require('./routes/reportes');
const incidenciasRoutes = require('./routes/incidencias');
const turnosRoutes = require('./routes/turnos');
const usuariosRoutes = require('./routes/usuarios');

app.use('/api/auth', authRoutes);
app.use('/api/personal', personalRoutes);
app.use('/api/reportes', reportesRoutes);
app.use('/api/incidencias', incidenciasRoutes);
app.use('/api/turnos', turnosRoutes);
app.use('/api/usuarios', usuariosRoutes);

// ===== RUTAS DEL DASHBOARD (NUEVAS) =====
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const stats = {
      totalReportes: await Reporte.countDocuments(),
      totalPersonal: await Personal.countDocuments(),
      personalActivo: await Personal.countDocuments({ activo: true }),
      totalIncidencias: await Incidencia.countDocuments()
    };
    res.json({ success: true, stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/dashboard/personal-por-cargo', async (req, res) => {
  try {
    const data = await Personal.aggregate([{ $group: { _id: '$cargo', count: { $sum: 1 } } }]);
    const result = {};
    data.forEach(item => result[item._id] = item.count);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/dashboard/personal-por-area', async (req, res) => {
  try {
    const data = await Personal.aggregate([{ $group: { _id: '$area', count: { $sum: 1 } } }]);
    const result = {};
    data.forEach(item => result[item._id] = item.count);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/dashboard/incidencias-por-gravedad', async (req, res) => {
  try {
    const data = await Incidencia.aggregate([{ $group: { _id: '$gravedad', count: { $sum: 1 } } }]);
    const result = {};
    data.forEach(item => result[item._id] = item.count);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/dashboard/personal-por-turno', async (req, res) => {
  try {
    const data = await Personal.aggregate([{ $group: { _id: '$turno', count: { $sum: 1 } } }]);
    const result = {};
    data.forEach(item => result[item._id] = item.count);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/dashboard/ultimos-reportes', async (req, res) => {
  try {
    const reportes = await Reporte.find().sort({ fecha: -1 }).limit(5);
    res.json({ success: true, reportes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});


// ===== RUTA DE PRUEBA =====
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Servidor funcionando' });
});

// =============================================
// ENCARGADOS POR ÁREA Y TURNO
// =============================================
app.get('/api/encargados', async (req, res) => {
  try {
    const { turno, area } = req.query;
    const filter = { esEncargado: true, activo: true };
    if (turno) filter.turno = turno;
    if (area) filter.area = area;
    const encargados = await Personal.find(filter);
    res.json({ success: true, encargados });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===== INICIAR SERVIDOR =====
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});