const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Seat = sequelize.define('Seat', {
  seatNumber: DataTypes.STRING,
  status: {
    type: DataTypes.ENUM('AVAILABLE', 'LOCKED', 'BOOKED'),
    defaultValue: 'AVAILABLE'
  },
  holdExpiresAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  bookedBy: {
    type: DataTypes.STRING,
    allowNull: true
  },
  bookedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  holdId: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = Seat;
