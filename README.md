# TechDataHub-Inventario-Empresarial

Sistema de gestión de inventario empresarial con una API RESTful en Node.js/Express, MongoDB y un cliente web en HTML, CSS y JavaScript.

## Descripción del proyecto

Aplicación CRUD para administrar productos del inventario. El backend expone rutas RESTful y el frontend consume esas rutas de forma asíncrona usando `fetch` y `async/await`.

## Tecnologías

- Node.js
- Express
- MongoDB / Mongoose
- JavaScript puro en el frontend
- Bootstrap 5
- HTML5 y CSS3

## Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/MarlonVegaRobles/TechDataHub-Inventario-Empresarial.git
   cd TechDataHub-Inventario-Empresarial
   ```

2. Instala dependencias:
   ```bash
   npm install
   ```

3. Crea un archivo `.env` en la raíz del proyecto con la conexión a MongoDB:
   ```env
   MONGO_URI=<tu_uri_de_mongodb>
   PORT=3000
   ```

   > Si no usas MongoDB Atlas, la aplicación también puede usar el fallback local: `mongodb://127.0.0.1:27017/TechDataHub-Inventario-Empresarial`.

4. Inicia el servidor:
   ```bash
   npm start
   ```

5. Abre la aplicación en el navegador:
   ```text
   http://localhost:3000
   ```

## Estructura del proyecto

```
TechDataHub-Inventario-Empresarial/
├── config/
│   └── database.js          # Conexión a MongoDB
├── controllers/
│   └── productController.js # Lógica del CRUD
├── models/
│   └── Product.js           # Modelo de datos
├── public/
│   ├── css/
│   │   └── styles.css       # Estilos personalizados
│   ├── js/
│   │   └── app.js           # Lógica del frontend
│   └── index.html           # Interfaz de usuario
├── routes/
│   └── productRoutes.js     # Definición de rutas de la API
├── server.js                # Configuración del servidor Express
├── package.json             # Dependencias y scripts
└── README.md                # Documentación del proyecto
```

## Modelo de datos

El recurso `inventario` contiene los siguientes campos:

- `name` (String) - Nombre del producto
- `price` (Number) - Precio unitario
- `description` (String) - Descripción del producto
- `createdAt` / `updatedAt` - Timestamps automáticos

## API RESTful

### Rutas disponibles

- `GET /api/inventario`
  - Obtiene todos los productos.
  - Respuesta: `200 OK`.

- `GET /api/inventario/:id`
  - Obtiene un producto por su ID.
  - Respuesta: `200 OK` si existe.
  - Respuesta: `404 Not Found` si no existe.
  - Respuesta: `400 Bad Request` si el ID es inválido.

- `POST /api/inventario`
  - Crea un nuevo producto.
  - Requiere: `name`, `price`, `description`.
  - Respuesta: `201 Created` con el producto creado.
  - Respuesta: `400 Bad Request` si faltan campos o el precio no es válido.

- `PUT /api/inventario/:id`
  - Actualiza un producto existente.
  - Respuesta: `200 OK` con el producto actualizado.
  - Respuesta: `404 Not Found` si no existe.
  - Respuesta: `400 Bad Request` si el ID o los datos son inválidos.

- `DELETE /api/inventario/:id`
  - Elimina un producto.
  - Respuesta: `200 OK` si se elimina correctamente.
  - Respuesta: `404 Not Found` si no existe.
  - Respuesta: `400 Bad Request` si el ID es inválido.

### Ejemplo de cuerpo para crear producto

```json
{
  "name": "Router Corporativo",
  "price": 129.99,
  "description": "Router de alto rendimiento para oficinas"
}
```

## Uso del frontend

1. Abre `http://localhost:3000`.
2. Registra nuevos productos con el formulario.
3. Edita un producto usando el botón de editar.
4. Elimina un producto usando el botón de eliminar.
5. La tabla se actualiza automáticamente con los datos actuales.

## Scripts disponibles

- `npm start` - Inicia el servidor en modo producción.
- `npm run dev` - Inicia el servidor con `nodemon`.

## Consideraciones

- El frontend está desarrollado sin frameworks de frontend.
- La aplicación es responsiva y usa Bootstrap.
- Todas las llamadas a la API se realizan con `fetch` y `async/await`.

## Autor

Marlon Alexander Vega Robles

## Licencia

MIT
