require("dotenv").config();
const { Sequelize } = require("sequelize");
const fs = require("fs");
const path = require("path");
const { DB_USER, DB_PASSWORD, DB_LOCALHOST } = process.env;

const sequelize = new Sequelize(
  `postgres://${DB_USER}:${DB_PASSWORD}@${DB_LOCALHOST}/movies`,
  {
    logging: false,
    native: false,
  }
);

const basename = path.basename(__filename);
const modelDefiners = [];

// Leer y cargar todos los modelos
fs.readdirSync(path.join(__dirname, 'models'))
  .filter((file) => 
    file.indexOf('.') !== 0 &&
    file !== basename &&
    file.slice(-3) === '.js'
  )
  .forEach((file) => {
    modelDefiners.push(require(path.join(__dirname, 'models', file)));
  });

// Ejecutar cada definición de modelo
modelDefiners.forEach((model) => model(sequelize));

// Capitalizar nombres de modelos
let entries = Object.entries(sequelize.models);
let capsEntries = entries.map(([name, model]) => [
  name[0].toUpperCase() + name.slice(1),
  model,
]);
sequelize.models = Object.fromEntries(capsEntries);

// Relaciones entre modelos
// Ejemplo: sequelize.models.Movie.hasMany(sequelize.models.Actor);

module.exports = {
  ...sequelize.models,
  conn: sequelize,
};
