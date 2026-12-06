const logger = (req, res, next) => {
  const tarih = new Date().toLocaleString('tr-TR');
  console.log(`[${tarih}] ${req.method} -> ${req.originalUrl}`);
  next();
};

module.exports = logger;