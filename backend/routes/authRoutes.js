const express = require("express");
const router = express.Router();
const {
  signup,
  login,
  forgotPassword,
  getProfile,
  updateProfile,
} = require("../controllers/authController");
const { verifyToken } = require("../middleware/auth");

router.post("/signup", signup);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.get("/profile", verifyToken, getProfile);
router.put("/profile", verifyToken, updateProfile);

module.exports = router;
