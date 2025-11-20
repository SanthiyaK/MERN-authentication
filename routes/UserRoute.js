const express = require("express");
const {
  registerUser,
  loginUser,
  instructorAccess,
  studentAccess,
  adminAccess,
} = require("../controller/userController");

const auth = require("../middleware/auth");
const roleCheck = require("../middleware/roleCheck");

const router = express.Router();

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Instructor-only route
router.get("/instructor", auth, roleCheck("instructor"), instructorAccess);

// Student-only route
router.get("/student", auth, roleCheck("student"), studentAccess);

// Admin-only route
router.get("/admin", auth, roleCheck("admin"), adminAccess);

module.exports = router;
