const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const dotenv = require("dotenv");
const chalk = require("chalk");

//middlewares
const logger = require("./middlewares/logger.middleware");

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT"],
  },
});

const socketMiddleware = require("./middlewares/socket.io.middleware")(io);
app.use(socketMiddleware);

 io.on("connection", (socket) => {
   console.log("🔥 Nuevo cliente conectado:", socket.id);
 });

app.use(express.json());
app.use(cors());
app.use(logger);

//rutas
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");

app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRoutes);
app.use("/api", userRoutes);
app.use("/api", postRoutes);

//conexion a base de datos y servidor
const Puerto = process.env.PUERTO;
const Url_Database = process.env.URL_DATABASE;

mongoose
  .connect(Url_Database)
  .then(() => {
    console.log(chalk.green("Base de datos conectada correctamente"));
  })
  .catch((error) => {
    console.log(`Error al conectar con la base de datos: ${error}`);
  });

server.listen(Puerto, () => {
  console.log(
    chalk.yellow(`Servidor escuchando en http://localhost:${Puerto}`)
  );
});
