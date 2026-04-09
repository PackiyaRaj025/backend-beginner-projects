const express = require("express");
const { register, login } = require("../controllers/authController");
const {
  validateRegisterInput,
  validateLoginInput
} = require("../middleware/validateInput");

const router = express.Router();

// Register route with input validation middleware.
router.post("/register", validateRegisterInput, register);

// Login route with input validation middleware.
router.post("/login", validateLoginInput, login);

module.exports = router;
