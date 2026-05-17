const express = require("express");

const {
  createDoctor,
  getAllDoctors,
  getSingleDoctor,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/doctorController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// public routes
router.get("/", getAllDoctors);
router.get("/:id", getSingleDoctor);

// admin routes
router.post("/", protect, adminOnly, createDoctor);
router.put("/:id", protect, adminOnly, updateDoctor);
router.delete("/:id", protect, adminOnly, deleteDoctor);

module.exports = router;