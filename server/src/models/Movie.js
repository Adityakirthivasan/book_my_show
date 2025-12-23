const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Movie = sequelize.define('Movie', {
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  poster: DataTypes.STRING,
  genre: DataTypes.STRING,
  rating: DataTypes.FLOAT,
  duration: DataTypes.STRING
});

module.exports = Movie;
