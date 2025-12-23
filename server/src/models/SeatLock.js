const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const SeatLock = sequelize.define('SeatLock', {
  expiresAt: DataTypes.DATE
});

module.exports = SeatLock;
