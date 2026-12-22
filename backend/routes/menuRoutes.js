const express = require("express");
const router = express.Router();

const {
  createMenuItem,
  getMenuItems,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem,
} = require("../controllers/menuController");

const { protect } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getMenuItems);
router.get("/:id", getMenuItemById);

// Protected admin routes
router.post("/", protect, createMenuItem);
router.put("/:id", protect, updateMenuItem);
router.delete("/:id", protect, deleteMenuItem);

module.exports = router;