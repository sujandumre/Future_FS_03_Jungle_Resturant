
const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    // Customer information
    name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    // Reservation details
    date: {
      type: Date,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    guests: {
      type: Number,
      required: true,
      min: 1,
    },

    occasion: {
      type: String,
      default: "Regular Dining",
      trim: true,
    },

    // Optional package information
    packageName: {
      type: String,
      default: "",
      trim: true,
    },

    // Payment preference
    paymentMethod: {
      type: String,
      enum: ["Cash", "eSewa", "Khalti", "QR"],
      default: "Cash",
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },

    // Additional customer requests
    message: {
      type: String,
      default: "",
      trim: true,
    },

    // Where the reservation originated
    bookingChannel: {
      type: String,
      enum: ["Website", "WhatsApp", "Admin"],
      default: "Website",
    },

    // Admin reservation management
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },

    // Billing reference will be connected later
    invoiceNumber: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Reservation = mongoose.model(
  "Reservation",
  reservationSchema
);

module.exports = Reservation;
