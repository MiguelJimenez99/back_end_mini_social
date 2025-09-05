const { body } = require("express-validator");

const registerValidate = [
  body("name").notEmpty().withMessage("El nombre no puede ir vacio"),
  body("lastname").notEmpty().withMessage("El apellido no puede ir vacio"),
  body("email").isEmail().withMessage("Ingrese un correo valido"),
  body("password")
    .isLength({ min: 7 })
    .withMessage("La contraseña debe tener minimo 7 caracteres"),
];

const loginValidate = [
  body("email").isEmail().withMessage("Ingresa su correo"),
  body("password").notEmpty().withMessage("Ingrese su contraseña"),
];

module.exports = { registerValidate, loginValidate };
