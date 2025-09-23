const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba - SIN base de datos por ahora
app.get('/api/test', (req, res) => {
  res.json({ 
    message: '✅ Backend del Taller de Motos funcionando!',
    status: 'Servidor activo - Base de datos se configurará después',
    timestamp: new Date().toISOString()
  });
});

// Ruta de ejemplo para clientes (datos de prueba)
app.get('/api/clientes', (req, res) => {
  // Datos de prueba - luego vendrán de PostgreSQL
  const clientes = [
    { id: 1, nombre: 'Juan Pérez', telefono: '2281234567', email: 'juan@email.com' },
    { id: 2, nombre: 'María García', telefono: '2287654321', email: 'maria@email.com' }
  ];
  res.json({
    message: 'Lista de clientes (datos de prueba)',
    data: clientes
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📊 Ruta de prueba: http://localhost:${PORT}/api/test`);
  console.log(`👥 Ruta clientes: http://localhost:${PORT}/api/clientes`);
});