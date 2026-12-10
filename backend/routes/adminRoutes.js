
const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
} = require("../controllers/adminController");

// Admin registration
router.post("/register", registerAdmin);

// Admin login
router.post("/login", loginAdmin);

module.exports = router;
