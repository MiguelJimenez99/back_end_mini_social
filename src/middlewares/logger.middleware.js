const logger = (req, res, next) => {
  //obtengo la hora y fecha actual
  const now = new Date();
  const timestamp = now.toLocaleString();

  //obtengo el metodo de la peticion
  const method = req.method;
  const url = req.originalUrl;

  console.log(`[ ${timestamp} ] ${method} ${url}`);
  next();
};

module.exports = logger;
