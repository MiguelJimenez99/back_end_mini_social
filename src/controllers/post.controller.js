const Post = require("../models/post.model");

/**
 * The function `getAllPost` retrieves all posts with user and comment details, sorts them by creation
 * date, and returns a response with the posts data or an error message.
 
 */
const getAllPost = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("userId", "name lastname avatar")
      .populate("comments.userId", "name lastname")
      .sort({ createdAt: -1 });

    if (posts.length === 0) {
      return res.status(404).json({
        message: "No tienes publicaciones registradas",
        data: [],
      });
    }

    res.status(200).json({
      message: "Mis publicaciones",
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

const getPostUser = async (req, res) => {
  try {
    const userId = req.userId;
    const posts = await Post.find({ userId });

    if (posts.length === 0) {
      return res.status(400).json({
        message: "No tienes publicaciones",
        data: [],
      });
    }

    res.status(200).json({
      message: "Publicaciones obtenidas correctamente",
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

/**
 * The function `newPost` creates a new post with content provided by a user and saves it to the
 * database, handling errors appropriately.
 */
const newPost = async (req, res) => {
  try {
    const userId = req.userId;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({
        message: "El contenido no puede ir vacio",
      });
    }

    const post = new Post({
      userId,
      content,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
    });

    await post.save();

    /* `req.io.emit("newPost", { userId, content, createdAt: post.createdAt });` is emitting a custom
    event named "newPost" using the `io` object available in the `req` (request) object. This event
    is typically used in applications that utilize socket.io for real-time communication between the
    server and clients. */
    req.io.emit("newPost", {
      userId,
      content,
      createdAt: post.createdAt,
    });

    res.status(201).json({
      message: "Publicacion creada correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

/**
 * The function `comentsPublic` is responsible for adding a new comment to a post and handling error
 * responses.
 */
const comentsPublic = async (req, res) => {
  try {
    const postId = req.params.id;
    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        message: "Publicacion no encontrada",
      });
    }

    /* The code snippet `const { text } = req.body; const userId = req.userId; const comments = {
    userId, text }; post.comments.push(comments);` is handling the logic for adding a new comment to
    a post. */
    const { text, _id } = req.body;
    const userId = req.userId;

    const comments = { userId, text, _id };
    post.comments.push(comments);

    await post.save();

    const dataUserComment = await Post.findById(postId).populate(
      "comments.userId",
      "name lastname"
    );

    const newComment =
      dataUserComment.comments[dataUserComment.comments.length - 1];

    req.io.emit("newComment", { postId, comments: newComment });

    res.status(200).json({
      message: "Comentario enviado",
      data: post,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

//controlador para dar like a la publicacion
/**
 * The function `likePost` handles the logic for liking or unliking a post in a social media
 * application.
 */
const likePost = async (req, res) => {
  try {
    const userId = req.userId;
    const postId = req.params.id;
    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        message: "Publicacion no encontrada",
      });
    }

    /* This code snippet is handling the logic for liking or unliking a post. */
    if (post.likes.includes(userId)) {
      post.likes = post.likes.filter((id) => id.toString() !== userId);
    } else {
      post.likes.push(userId);
    }

    await post.save();
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor",
      error: error.message,
    });
  }
};

module.exports = { newPost, getAllPost, getPostUser, likePost, comentsPublic };
