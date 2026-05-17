const express = require("express");

const {
  createContactMessage,
  getAllContactMessages,
  getSingleContactMessage,
  deleteContactMessage,
} = require("../controllers/contactController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// public route
router.post("/", createContactMessage);

// admin routes
router.get("/", protect, adminOnly, getAllContactMessages);
router.get("/:id", protect, adminOnly, getSingleContactMessage);
router.delete("/:id", protect, adminOnly, deleteContactMessage);

module.exports = router;