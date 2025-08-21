const express = require("express");
const cookieParser = require("cookie-parser"); // corregido typo
const bodyParser = require("body-parser");
const morgan = require("morgan");

require("./dataBase.js"); // tu conexión a la DB

const server = express();
server.name = "API"; // asignación correcta de la propiedad

// Middlewares para procesar datos
server.use(bodyParser.urlencoded({ extended: true, limit: "50mb" }));
server.use(bodyParser.json({ limit: "50mb" }));
server.use(cookieParser()); // manejo de cookies
server.use(morgan("dev")); // logs de peticiones

// Configuración CORS para permitir comunicación con el frontend
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000'); // dominio permitido
  res.header('Access-Control-Allow-Credentials', 'true'); // permite enviar cookies
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  next();
});

// Manejo de errores
server.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || err;
  console.error(err);
  res.status(status).send(message);
});

module.exports = server;

