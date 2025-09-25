const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Alert = sequelize.define("Alert", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  mensaje: { type: DataTypes.STRING, allowNull: false },
  leido: { type: DataTypes.BOOLEAN, defaultValue: false },
  fechaAlerta: { type: DataTypes.DATE, allowNull: false }
}, {
  tableName: "alerts",
  timestamps: true
});

module.exports = Alert;
