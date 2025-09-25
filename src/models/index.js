const sequelize = require("../config/db");
const User = require("./User");
const Document = require("./Document");
const Contract = require("./Contract");
const Alert = require("./Alert");

// relaciones
User.hasMany(Document, { foreignKey: "userId", onDelete: "CASCADE" });
Document.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Contract, { foreignKey: "userId", onDelete: "CASCADE" });
Contract.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Alert, { foreignKey: "userId", onDelete: "CASCADE" });
Alert.belongsTo(User, { foreignKey: "userId" });

Document.hasMany(Alert, { foreignKey: "documentId", onDelete: "CASCADE" });
Alert.belongsTo(Document, { foreignKey: "documentId" });

module.exports = {
  sequelize,
  User,
  Document,
  Contract,
  Alert
};
