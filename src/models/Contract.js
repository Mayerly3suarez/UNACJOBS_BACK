const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Contract = sequelize.define("Contract", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  tipo: { type: DataTypes.STRING, allowNull: false },
  fechaInicio: { type: DataTypes.DATE, allowNull: false },
  fechaFin: { type: DataTypes.DATE, allowNull: false },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
  tableName: "contracts",
  timestamps: true
});

module.exports = Contract;
