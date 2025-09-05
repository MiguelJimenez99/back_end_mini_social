const User = require("../models/user.model");

//controlador para obtener la informacion del perfil del usuario
const dataUser = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select([
      "-password",
      "-rol",
      "-__v",
    ]);

    if (!user) {
      return res.status(404).json({
        error: "Error al obtener la informacion del usuario",
      });
    }

    res.status(200).json({
      message: "Datos de usuario obtenidos correctamente",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

//controlador para editar perfil de usuario
const editProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "Perfil de usuario no encontrado",
      });
    }

    const { name, lastname, email } = req.body;

    await User.findByIdAndUpdate(
      userId,
      {
        name,
        lastname,
        email,
      },
      { new: true }
    );

    res.status(200).json({
      message: "Perfil actualizado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

//controlador para editar foto de perfil
const editPhotoProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "No se encontro el perfil del usuario",
      });
    }

    const { avatar } = req.body;

    const avatarImg = req.file
      ? `${req.file.path}`
      : "user_profile_default.jpg";

    await User.findByIdAndUpdate(userId, {
      avatar: avatarImg,
    });

    await res.status(200).json({
      message: "Imagen de perfil actualizada",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

module.exports = { dataUser, editProfile, editPhotoProfile };
