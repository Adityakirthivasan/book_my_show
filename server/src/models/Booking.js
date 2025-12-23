const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Booking = sequelize.define('Booking', {
  status: DataTypes.STRING
});

module.exports = Booking;
