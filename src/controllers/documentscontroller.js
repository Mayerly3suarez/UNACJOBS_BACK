const { Document } = require("../models");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// configuración multer (almacena en carpeta /uploads)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${file.fieldname}${ext}`;
    cb(null, name);
  }
});
const upload = multer({ storage });

exports.uploadMiddleware = upload.single("archivo");

exports.createDocument = async (req, res, next) => {
  try {
    const { nombre, descripcion, fechaVencimiento, tipoContrato } = req.body;
    const archivoUrl = req.file ? req.file.path : null;

    const doc = await Document.create({
      nombre, descripcion, fechaVencimiento: fechaVencimiento || null,
      archivoUrl, tipoContrato, userId: req.user.id
    });

    res.status(201).json({ message: "Documento creado", doc });
  } catch (err) {
    next(err);
  }
};

exports.getDocumentsByUser = async (req, res, next) => {
  try {
    const userId = req.params.userId || req.user.id;
    const docs = await Document.findAll({ where: { userId } });
    res.json(docs);
  } catch (err) {
    next(err);
  }
};

exports.getDocument = async (req, res, next) => {
  try {
    const doc = await Document.findByPk(req.params.id);
    if (!doc) return res.status(404).json({ error: "Documento no encontrado" });
    res.json(doc);
  } catch (err) {
    next(err);
  }
};

exports.updateDocument = async (req, res, next) => {
  try {
    const doc = await Document.findByPk(req.params.id);
    if (!doc) return res.status(404).json({ error: "Documento no encontrado" });

    // solo propietario o admin
    if (req.user.rol !== "admin" && doc.userId !== req.user.id) return res.status(403).json({ error: "No autorizado" });

    const updates = req.body;
    if (req.file) updates.archivoUrl = req.file.path;

    await doc.update(updates);
    res.json({ message: "Documento actualizado", doc });
  } catch (err) {
    next(err);
  }
};

exports.deleteDocument = async (req, res, next) => {
  try {
    const doc = await Document.findByPk(req.params.id);
    if (!doc) return res.status(404).json({ error: "Documento no encontrado" });

    if (req.user.rol !== "admin" && doc.userId !== req.user.id) return res.status(403).json({ error: "No autorizado" });

    await doc.destroy();
    res.json({ message: "Documento eliminado" });
  } catch (err) {
    next(err);
  }
};
