const express = require("express");

const {
  bookAppointment,
  getMyAppointments,
  getAllAppointments,
  getSingleAppointment,
  updateAppointmentStatus,
  cancelMyAppointment,
} = require("../controllers/appointmentController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// user routes
router.post("/", protect, bookAppointment);
router.get("/my-appointments", protect, getMyAppointments);
router.put("/cancel/:id", protect, cancelMyAppointment);

// admin routes
router.get("/", protect, adminOnly, getAllAppointments);
router.get("/:id", protect, adminOnly, getSingleAppointment);
router.put("/status/:id", protect, adminOnly, updateAppointmentStatus);

module.exports = router;