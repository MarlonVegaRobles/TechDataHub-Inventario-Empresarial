const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/TechDataHub-Inventario-Empresarial';

const conectarMongoDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('\x1b[32m%s\x1b[0m', 'Conexión a MongoDB exitosa');
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error);
    process.exit(1);
  }
};

module.exports = { conectarMongoDB };
