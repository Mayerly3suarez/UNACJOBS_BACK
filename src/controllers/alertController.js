const { Alert } = require("../models");

exports.getAlertsByUser = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const alerts = await Alert.findAll({ where: { userId } });
    res.json(alerts);
  } catch (err) {
    next(err);
  }
};

exports.markAsRead = async (req, res, next) => {
  try {
    const alert = await Alert.findByPk(req.params.id);
    if (!alert) return res.status(404).json({ error: "Alerta no encontrada" });
    if (alert.userId !== req.user.id && req.user.rol !== "admin") return res.status(403).json({ error: "No autorizado" });

    await alert.update({ leido: true });
    res.json({ message: "Alerta marcada como leída", alert });
  } catch (err) {
    next(err);
  }
};
