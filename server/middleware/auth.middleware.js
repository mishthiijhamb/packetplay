const jwt = require("jsonwebtoken");
const User = require("../models/User");
exports.protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Please log in to continue." });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) return res.status(401).json({ message: "Account no longer exists." });
    next();
  } catch (error) { next(error.name === "JsonWebTokenError" || error.name === "TokenExpiredError" ? Object.assign(new Error("Invalid or expired session."), { status: 401 }) : error); }
};
exports.adminOnly = (req, res, next) => req.user?.role === "admin" ? next() : res.status(403).json({ message: "Administrator access required." });