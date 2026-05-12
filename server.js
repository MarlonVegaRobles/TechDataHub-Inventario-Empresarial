const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { conectarMongoDB } = require('./config/database');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
const productRoutes = require('./routes/productRoutes');
app.use('/api/inventario', productRoutes);

// Ruta para servir el frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
const localUrl = `http://localhost:${PORT}`;

conectarMongoDB()
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log('\x1b[33m%s\x1b[0m', `Servidor corriendo en local: ${localUrl}`);
    });

    server.on('error', error => {
      if (error.code === 'EADDRINUSE') {
        console.error('\x1b[31m%s\x1b[0m', `Error: El puerto ${PORT} ya está en uso. Cierra el proceso existente o cambia PORT.`);
      } else {
        console.error('\x1b[31m%s\x1b[0m', 'Error en el servidor:', error);
      }
      process.exit(1);
    });
  })
  .catch(err => {
    console.error('\x1b[31m%s\x1b[0m', 'Error inicializando la aplicación:', err);
    process.exit(1);
  });
