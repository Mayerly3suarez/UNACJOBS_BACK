const express = require("express");
const { getAlertsByUser, markAsRead } = require("../controllers/alertController.js");
const auth = require("../middlewares/authMiddleware.js");

const router = express.Router();

// Obtener alertas del usuario autenticado
router.get("/", auth, getAlertsByUser);

// Marcar una alerta como leída
router.put("/:id/read", auth, markAsRead);

module.exports = router;
