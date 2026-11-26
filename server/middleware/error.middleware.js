exports.notFound = (req, res, next) => { const err = new Error(`Route not found: ${req.method} ${req.originalUrl}`); err.status = 404; next(err); };
exports.errorHandler = (err, req, res, next) => {
  const status = err.status || (err.name === "ValidationError" ? 400 : err.code === 11000 ? 409 : 500);
  const message = err.code === 11000 ? "That value is already in use." : err.message || "Server error";
  if (process.env.NODE_ENV !== "test") console.error(err.stack || err);
  res.status(status).json({ message, ...(process.env.NODE_ENV === "development" ? { stack: err.stack } : {}) });
};