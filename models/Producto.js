const mongoose = require('mongoose')

// Schema del producto con sus validaciones
const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String, required: true },
  precio: { type: Number, required: true, min: 0 } // no negativo
})

module.exports = mongoose.model('Producto', productoSchema)
