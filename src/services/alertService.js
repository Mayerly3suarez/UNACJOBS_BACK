const { Alert, Document, User } = require("../models");

async function generarAlertasVencimiento(diasAntes = 15) {
  // Busca documentos con fechaVencimiento dentro de diasAntes
  const fechaLimite = new Date();
  fechaLimite.setDate(fechaLimite.getDate() + diasAntes);

  const documentos = await Document.findAll({
    where: {
      fechaVencimiento: { [require("sequelize").Op.lte]: fechaLimite },
      estado: { [require("sequelize").Op.ne]: "completado" }
    },
    include: [{ model: User }]
  });

  const alerts = [];
  for (const doc of documentos) {
    const mensaje = `El documento "${doc.nombre}" del usuario ${doc.User ? doc.User.nombre : "N/A"} vence el ${doc.fechaVencimiento?.toLocaleDateString()}`;
    const alert = await Alert.create({
      mensaje,
      fechaAlerta: new Date(),
      userId: doc.userId,
      documentId: doc.id
    });
    alerts.push(alert);
    // opcional: enviar correo con sendEmail
  }
  return alerts;
}

module.exports = {
  generarAlertasVencimiento
};
