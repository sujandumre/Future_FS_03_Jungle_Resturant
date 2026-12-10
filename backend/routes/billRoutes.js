
const express = require("express");
const router = express.Router();

const {
  createBill,
  getBills,
} = require("../controllers/billController");

const { protect } = require("../middleware/authMiddleware");

// Create a bill
router.post("/", protect, createBill);

// Get all bills
router.get("/", protect, getBills);

module.exports = router;
