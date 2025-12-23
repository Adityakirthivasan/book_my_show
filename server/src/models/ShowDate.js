const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ShowDate = sequelize.define('ShowDate', {
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    }
});

module.exports = ShowDate;
