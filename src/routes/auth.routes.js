const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/auth.controller");
const {
  loginValidate,
  registerValidate,
} = require("../validators/auth.validator");

const validate = require("../middlewares/validate.middleware");

router.post("/register", registerValidate, validate, register);
router.post("/login", loginValidate, validate, login);

module.exports = router;
