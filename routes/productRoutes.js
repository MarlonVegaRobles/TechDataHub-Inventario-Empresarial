const express = require('express');
const router = express.Router();
const inventarioController = require('../controllers/productController');

// Rutas para inventario
router.get('/', inventarioController.getAllInventarios);
router.get('/:id', inventarioController.getInventarioById);
router.post('/', inventarioController.createInventario);
router.put('/:id', inventarioController.updateInventario);
router.delete('/:id', inventarioController.deleteInventario);

module.exports = router;