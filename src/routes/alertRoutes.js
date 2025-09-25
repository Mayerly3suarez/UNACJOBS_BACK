const express = require("express");
const router = express.Router();
const alertCtrl = require("../controllers/alertController");
const auth = require("../middlewares/authMiddleware");

router.get("/", auth, alertCtrl.getAlertsByUser);
router.put("/:id/read", auth, alertCtrl.markAsRead);

module.exports = router;
