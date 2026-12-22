
const express = require("express");
const router = express.Router();

const {
  createBill,
  getBills,
  getBillById,
  updateBillPaymentStatus,
} = require("../controllers/billController");

const { protect } = require("../middleware/authMiddleware");

// Create a bill
router.post("/", protect, createBill);

// Get all bills
router.get("/", protect, getBills);

router.get("/:id", protect, getBillById);

router.put("/:id/payment-status", protect, updateBillPaymentStatus);
module.exports = router;
