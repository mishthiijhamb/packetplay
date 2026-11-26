const router = require("express").Router();
const bcrypt = require("bcryptjs");
const rateLimit = require("express-rate-limit");
const User = require("../models/User");
const { signToken } = require("../utils/token");
const { protect } = require("../middleware/auth.middleware");
const loginLimit = rateLimit({ windowMs: 15*60*1000, limit: 20, standardHeaders: true, legacyHeaders: false });
router.post("/register", async (req,res,next) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !/^\S+@\S+\.\S+$/.test(email) || !password || password.length < 8) return res.status(400).json({ message: "Enter a name, valid email and password of at least 8 characters." });
    if (await User.findOne({ email })) return res.status(409).json({ message: "An account with this email already exists." });
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hash });
    res.status(201).json({ token: signToken(user.id), user: { id:user.id, name:user.name, email:user.email, role:user.role } });
  } catch(e){next(e)}
});
router.post("/login", loginLimit, async (req,res,next) => {
  try {
    const user = await User.findOne({ email: String(req.body.email || "").trim().toLowerCase() }).select("+password");
    if (!user) return res.status(404).json({ code: "ACCOUNT_NOT_FOUND", message: "No account was found for this email." });
    if (!(await bcrypt.compare(req.body.password || "", user.password))) return res.status(401).json({ message: "Email or password is incorrect." });
    res.json({ token: signToken(user.id), user: { id:user.id, name:user.name, email:user.email, role:user.role } });
  } catch(e){next(e)}
});
router.get("/me", protect, (req,res) => res.json({ user: req.user }));
module.exports = router;