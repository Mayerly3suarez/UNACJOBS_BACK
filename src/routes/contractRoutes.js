const express = require("express");
const router = express.Router();
const contractCtrl = require("../controllers/contractController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

// admin puede crear para cualquier userId, docente crea para si mismo
router.post("/", auth, contractCtrl.createContract);

// listar
router.get("/", auth, contractCtrl.getContracts);

// update / delete (podrías añadir role('admin') si quieres restringir)
router.put("/:id", auth, contractCtrl.updateContract);
router.delete("/:id", auth, contractCtrl.deleteContract);

module.exports = router;
