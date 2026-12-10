
const express = require("express");
const router = express.Router();

const {
  createReservation,
  getReservations,
  updateReservationStatus,
  updatePaymentStatus,
  deleteReservation,
} = require("../controllers/reservationController");

const { protect } = require("../middleware/authMiddleware");

// Public route: customers can submit reservation requests
router.post("/", createReservation);

// Protected routes: admin only
router.get("/admin", protect, getReservations);

router.patch("/:id/status", protect, updateReservationStatus);
router.patch("/:id/payment-status", protect, updatePaymentStatus);
router.delete("/:id", protect, deleteReservation);

module.exports = router;
