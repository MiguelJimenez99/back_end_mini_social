const express = require("express");
const router = express.Router();

const {
  getAllPost,
  getPostUser,
  newPost,
  likePost,
  comentsPublic,
} = require("../controllers/post.controller");
const verificationToken = require("../middlewares/auth.middleware");
const uploads = require("../middlewares/multer.middleware");

router.get("/posts", verificationToken, getAllPost);
router.get("/postUser", verificationToken, getPostUser);
router.post("/newPost", verificationToken, uploads.single("avatar"), newPost);
router.put("/post/:id/comment", verificationToken, comentsPublic);
router.put("/post/:id/like", verificationToken, likePost);

module.exports = router;
