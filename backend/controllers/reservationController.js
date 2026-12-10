
const Reservation = require("../models/Reservation");

// @desc    Create a reservation request
// @route   POST /api/reservations
// @access  Public
const createReservation = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      date,
      time,
      guests,
      occasion,
      packageName,
      paymentMethod,
      message,
    } = req.body;

    // Validate required fields
    if (!name || !phone || !date || !time || !guests) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required reservation details.",
      });
    }

    // Validate reservation date
    const reservationDate = new Date(date);

    if (Number.isNaN(reservationDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation date.",
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (reservationDate < today) {
      return res.status(400).json({
        success: false,
        message: "Reservation date cannot be in the past.",
      });
    }

    // Validate guest count
    const guestCount = Number(guests);

    if (!Number.isInteger(guestCount) || guestCount < 1) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid number of guests.",
      });
    }

    // Validate payment method
    const allowedPayments = ["Cash", "eSewa", "Khalti", "QR"];

    if (
      paymentMethod &&
      !allowedPayments.includes(paymentMethod)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method.",
      });
    }

    // Create reservation
    const reservation = await Reservation.create({
      name,
      phone,
      email,
      date: reservationDate,
      time,
      guests: guestCount,
      occasion,
      packageName,
      paymentMethod,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Reservation request submitted successfully.",
      reservation,
    });
  } catch (error) {
    console.error("Create reservation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create reservation.",
    });
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations/admin
// @access  Admin
const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: reservations.length,
      reservations,
    });
  } catch (error) {
    console.error("Get reservations error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve reservations.",
    });
  }
};

// @desc    Update reservation status
// @route   PATCH /api/reservations/:id/status
// @access  Admin
const updateReservationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Completed",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation status.",
      });
    }

    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Reservation status updated successfully.",
      reservation,
    });
  } catch (error) {
    console.error("Update reservation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update reservation.",
    });
  }
};

const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;

    const allowedStatuses = [
      "Pending",
      "Paid",
      "Failed",
      "Refunded",
    ];

    if (!allowedStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment status.",
      });
    }

    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true, runValidators: true }
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Payment status updated successfully.",
      reservation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete a reservation
// @route   DELETE /api/reservations/:id
// @access  Admin
const deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(
      req.params.id
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Reservation deleted successfully.",
    });
  } catch (error) {
    console.error("Delete reservation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete reservation.",
    });
  }
};

module.exports = {
  createReservation,
  getReservations,
  updateReservationStatus,
  updatePaymentStatus,
  deleteReservation,
};
