const express = require("express");
const {
  createDocument,
  getDocumentsByUser,
  deleteDocument
} = require("../controllers/documentscontroller.js");
const auth = require("../middlewares/authMiddleware.js");
const role = require("../middlewares/roleMiddleware.js");

const router = express.Router();

// 🔹 Solo usuarios autenticados pueden subir documentos
router.post("/", auth, createDocument);

// 🔹 Solo admin o el mismo usuario puede ver sus documentos
router.get("/", auth, role(["admin", "docente", "candidato"]), getDocumentsByUser);

// 🔹 Solo admin puede eliminar
router.delete("/:id", auth, role("admin"), deleteDocument);

module.exports = router;
