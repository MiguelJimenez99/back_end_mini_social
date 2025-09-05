const express = require("express");
const router = express.Router();

const {
  dataUser,
  editProfile,
  editPhotoProfile,
} = require("../controllers/user.controller");
const verificationToken = require("../middlewares/auth.middleware");
const uploads = require("../middlewares/multer.middleware");

router.get("/me", verificationToken, dataUser);
router.put("/editProfile/:id", verificationToken, editProfile);
router.put(
  "/editPhotoProfile/:id",
  verificationToken,
  uploads.single("avatar"),
  editPhotoProfile
);

module.exports = router;
