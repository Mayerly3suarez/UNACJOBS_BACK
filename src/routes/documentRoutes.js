const express = require("express");
const router = express.Router();
const docCtrl = require("../controllers/documentController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

// crear documento (docente)
router.post("/", auth, docCtrl.uploadMiddleware, docCtrl.createDocument);

// listar documentos del usuario o admin puede pasar userId en query
router.get("/", auth, docCtrl.getDocumentsByUser);

// obtener documento
router.get("/:id", auth, docCtrl.getDocument);

// actualizar (propietario o admin)
router.put("/:id", auth, docCtrl.uploadMiddleware, docCtrl.updateDocument);

// eliminar
router.delete("/:id", auth, docCtrl.deleteDocument);

module.exports = router;
