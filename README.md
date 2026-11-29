# Práctica 7 — API de productos con MongoDB

## Cómo correrlo
1. `npm install`
2. Edita `.env` y pon tu cadena de conexión real de MongoDB Atlas (base `tienda`).
3. `npm start`

## Rutas
GET /productos · GET /productos/:id · POST /productos · PUT /productos/:id · DELETE /productos/:id

Body de ejemplo (POST/PUT):
{ "nombre": "Audifonos Bluetooth", "descripcion": "Audifonos inalambricos con microfono", "precio": 2200 }

El archivo `.env` NO se sube a GitHub (está en `.gitignore`).
