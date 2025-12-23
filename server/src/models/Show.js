const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Show = sequelize.define('Show', {
  showTime: DataTypes.DATE,
  screen: {
    type: DataTypes.STRING,
    defaultValue: 'Screen 1'
  }
});

module.exports = Show;
