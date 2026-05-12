const Inventario = require('../models/Product');

const isInvalidObjectId = (error) => error.name === 'CastError' && error.kind === 'ObjectId';

// Obtener todos los inventarios
exports.getAllInventarios = async (req, res) => {
  try {
    const inventarios = await Inventario.find();
    res.status(200).json(inventarios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener un inventario por ID
exports.getInventarioById = async (req, res) => {
  try {
    const inventario = await Inventario.findById(req.params.id);
    if (!inventario) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.status(200).json(inventario);
  } catch (error) {
    if (isInvalidObjectId(error)) {
      return res.status(400).json({ message: 'ID de producto inválido' });
    }
    res.status(500).json({ message: error.message });
  }
};

// Crear un nuevo inventario
exports.createInventario = async (req, res) => {
  const { name, price, description } = req.body;

  if (!name || price === undefined || isNaN(price) || !description) {
    return res.status(400).json({ message: 'Todos los campos son requeridos y el precio debe ser un número válido.' });
  }

  const inventario = new Inventario({
    name,
    price,
    description
  });

  try {
    const newInventario = await inventario.save();
    res.status(201).json(newInventario);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar un inventario
exports.updateInventario = async (req, res) => {
  try {
    const inventario = await Inventario.findById(req.params.id);
    if (!inventario) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    if (req.body.name !== undefined) {
      inventario.name = req.body.name;
    }
    if (req.body.price !== undefined) {
      if (isNaN(req.body.price)) {
        return res.status(400).json({ message: 'Precio inválido.' });
      }
      inventario.price = req.body.price;
    }
    if (req.body.description !== undefined) {
      inventario.description = req.body.description;
    }

    const updatedInventario = await inventario.save();
    res.status(200).json(updatedInventario);
  } catch (error) {
    if (isInvalidObjectId(error)) {
      return res.status(400).json({ message: 'ID de producto inválido' });
    }
    res.status(400).json({ message: error.message });
  }
};

// Eliminar un inventario
exports.deleteInventario = async (req, res) => {
  try {
    const inventario = await Inventario.findByIdAndDelete(req.params.id);
    if (!inventario) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    res.status(200).json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    if (isInvalidObjectId(error)) {
      return res.status(400).json({ message: 'ID de producto inválido' });
    }
    res.status(500).json({ message: error.message });
  }
};