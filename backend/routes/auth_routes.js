const express = require("express");

const router = express.Router();

const { register } = require("../controllers/auth_controller");

const validate = require("../middleware/validate_middleware");

const { registerSchema } = require("../validators/user_validator");

// Registration API
router.post(
  "/register",
  validate(registerSchema),
  register
);

module.exports = router;