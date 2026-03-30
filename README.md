# 🪐 Sistema Solar - CRUD de Planetas

Este proyecto es una aplicación web fullstack para administrar un catálogo de planetas del sistema solar. Permite visualizar, crear, editar y eliminar planetas (operaciones CRUD) utilizando una interfaz moderna y un backend en Node.js.

## 🚀 Características

- **Diseño Moderno:** Interfaz de usuario responsiva con tema oscuro ('dark mode'), construida con HTML y CSS puro ("Vanilla").
- **Operaciones CRUD:**
  - **Crear**: Añadir nuevos planetas con sus detalles (nombre, tipo, diámetro, distancia, lunas, anillos, descripción).
  - **Leer**: Visualizar los planetas registrados a través de una grilla interactiva y tarjetas de información.
  - **Actualizar**: Cargar y editar la información de un planeta existente con protección de datos.
  - **Eliminar**: Acción para borrar un planeta de la base de datos previa confirmación visual.
- **Backend API REST API:** API construida de forma robusta utilizando Express.js con validaciones (`express-validator`).
- **Feedback Visual:** Interfaz con manejo de errores o éxitos que mejora la experiencia de usuario (UX) mediante notificaciones asíncronas.

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5**, **CSS3**, **JavaScript (Vanilla JS)**.
- Consumo de API REST usando `fetch` y funciones asíncronas (`async/await`).

### Backend
- **Node.js**: Entorno de ejecución en el servidor.
- **Express.js**: Framework ágil para el manejo de rutas y servidor HTTP.
- **express-validator**: Validación exhaustiva del lado del servidor de la información recibida en los requests.
- **cors**: Middleware para evitar problemas de CORS y permitir la interacción entre cliente y servidor.

## 📁 Arquitectura Principal
- `app.js`: Configuración principal de Express, montaje de middlewares estáticos y control de rutas raíz.
- `index.js`: Archivo de entrada ("entry-point") que inicializa el servidor.
- `html/miweb.html`: Single-Page Application (SPA) modularizada que renderiza todo el frontend del Sistema Solar.
- `routes/PlanetasRutas.js`: Rutas documentadas de la API y validadores de middleware para el recurso "planeta".
- `controladores/PlanetaControlador.js`: Lógica funcional de Backend para las operaciones con la Base de Objetos JSON.

## 📦 Cómo Ejecutar el Proyecto

1. Clona este proyecto o extrae los archivos en tu estructura local.
2. Abre la terminal desde la carpeta raíz del proyecto.
3. Instala las dependencias necesarias:
   ```bash
   npm install
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   node index.js
   ```
5. Abre la aplicación en la URL de tu navegador web ingresando a:
   [http://localhost:3000/](http://localhost:3000/)

## 📡 API Endpoints (/planetas)

| Método | Endpoint         | Propósito                                |
|--------|------------------|------------------------------------------|
| `GET`  | `/planetas`      | Obtiene la lista completa de planetas.   |
| `GET`  | `/planetas/:id`  | Obtiene los detalles de un planeta.      |
| `POST` | `/planetas`      | Registra un nuevo planeta al catálogo.   |
| `PUT`  | `/planetas/:id`  | Actualiza la información de un planeta.  |
| `DELETE`| `/planetas/:id` | Elimina un planeta por ID.               |
