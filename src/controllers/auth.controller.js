const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// importaciones propias
const User = require("../models/user.model");

const register = async (req, res) => {
  try {
    const { name, lastname, email, password } = req.body;

    if (!name || !lastname || !email || !password) {
      return res.status(400).json({
        error: "Todos los datos son requeridos",
      });
    }

    //validamos si el email ya se encuentra registrado
    const emailExists = await User.findOne({ email });

    if (emailExists) {
      return res.status(400).json({
        error: "El email ya se encuentra registrado",
      });
    }

    //encriptamos la contraseña
    const passwordEncript = await bcrypt.hash(password, 10);

    const avatar = req.file ? `${req.file.path}` : "user_profile_default.jpg";

    const newRegister = new User({
      name,
      lastname,
      email,
      password: passwordEncript,
      avatar: avatar,
    });

    await newRegister.save();
    res.status(201).json({
      message: "Usuario creado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

//controlador para iniciar sesion

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Por favor, ingrese sus datos de autenticacion",
      });
    }

    //verificamos que el correo este registrado
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        error: "Error al iniciar sesion, correo no registrado",
      });
    }

    //comparamos las contraseñas
    const comparePassword = await bcrypt.compare(password, user.password);
    if (!comparePassword) {
      return res.status(400).json({
        error: "Contraseña incorrecta",
      });
    }

    //creamos el token
    const token = jwt.sign({ user: user._id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    res.status(200).json({
      message: "Inicio de sesion exitoso",
      token: token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

module.exports = { register, login };
