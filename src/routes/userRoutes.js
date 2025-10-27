const express = require("express");
const router = express.Router();
const userController = require("../controllers/usercontroller.js");
const auth = require("../middlewares/authMiddleware.js");

router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/me", auth, userController.me);

module.exports = router;
