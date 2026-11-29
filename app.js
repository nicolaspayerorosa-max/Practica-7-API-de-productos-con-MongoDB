// Cargar las variables de entorno desde el archivo .env
require('dotenv').config()
const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware para leer JSON en el cuerpo de las peticiones
app.use(express.json())

// Conexión a MongoDB (la URI viene del .env, nunca del código)
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch((error) => console.error('Error al conectar a MongoDB:', error.message))

// Verifica que el body traiga los tres campos obligatorios
function faltanCampos(body) {
  const { nombre, descripcion, precio } = body
  return (
    nombre === undefined ||
    descripcion === undefined ||
    precio === undefined
  )
}

// Devuelve 400 para errores de validación o id inválido, 500 para el resto
function manejarError(res, error) {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ mensaje: 'Datos invalidos', detalle: error.message })
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ mensaje: 'Id no valido' })
  }
  console.error(error)
  res.status(500).json({ mensaje: 'Error interno del servidor' })
}

// GET /productos -> listar todos los productos
app.get('/productos', async (req, res) => {
  try {
    const productos = await Producto.find()
    res.json(productos)
  } catch (error) {
    manejarError(res, error)
  }
})

// GET /productos/:id -> obtener un producto por su _id
app.get('/productos/:id', async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id)
    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.json(producto)
  } catch (error) {
    manejarError(res, error)
  }
})

// POST /productos -> crear un producto
app.post('/productos', async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body
    const nuevoProducto = await Producto.create({ nombre, descripcion, precio })
    res.status(201).json(nuevoProducto)
  } catch (error) {
    manejarError(res, error)
  }
})

// PUT /productos/:id -> actualizar un producto
app.put('/productos/:id', async (req, res) => {
  try {
    // Reemplazo completo: deben venir todos los campos
    if (faltanCampos(req.body)) {
      return res.status(400).json({ mensaje: 'Faltan campos obligatorios' })
    }
    const { nombre, descripcion, precio } = req.body
    const actualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      { nombre, descripcion, precio },
      { new: true, runValidators: true }
    )
    if (!actualizado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.json(actualizado)
  } catch (error) {
    manejarError(res, error)
  }
})

// DELETE /productos/:id -> eliminar un producto
app.delete('/productos/:id', async (req, res) => {
  try {
    const eliminado = await Producto.findByIdAndDelete(req.params.id)
    if (!eliminado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.json({ mensaje: 'Producto eliminado', producto: eliminado })
  } catch (error) {
    manejarError(res, error)
  }
})

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`)
})
