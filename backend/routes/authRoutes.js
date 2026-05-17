const express = require("express");
const {
  signupUser,
  loginUser,
  createAdmin,
} = require("../controllers/authController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", signupUser);
router.post("/login", loginUser);
// router.post("/create-admin", createAdmin);

// protected user route
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "User profile fetched successfully",
    user: req.user,
  });
});

// protected admin route
router.get("/admin", protect, adminOnly, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome admin",
    user: req.user,
  });
});

module.exports = router;