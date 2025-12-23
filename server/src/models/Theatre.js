const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Theatre = sequelize.define('Theatre', {
  name: DataTypes.STRING,
  location: DataTypes.STRING
});

module.exports = Theatre;
