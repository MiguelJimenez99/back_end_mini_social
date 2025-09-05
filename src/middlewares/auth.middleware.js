const jwt = require("jsonwebtoken");

const verificationToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({
      message: "Token vencido o invalido",
    });
  }

  const verify = jwt.verify(token, process.env.JWT_SECRET);
  req.userId = verify.user;
  next();
};

module.exports = verificationToken;
