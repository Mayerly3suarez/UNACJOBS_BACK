const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Document = sequelize.define("Document", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  descripcion: { type: DataTypes.TEXT, allowNull: true },
  estado: { type: DataTypes.ENUM("pendiente", "en_revision", "completado"), defaultValue: "pendiente" },
  fechaVencimiento: { type: DataTypes.DATE, allowNull: true },
  archivoUrl: { type: DataTypes.STRING, allowNull: true },
  tipoContrato: { type: DataTypes.STRING, allowNull: true }
}, {
  tableName: "documents",
  timestamps: true
});

module.exports = Document;
