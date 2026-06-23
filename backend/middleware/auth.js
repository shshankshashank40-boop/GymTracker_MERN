const jwt = require("jsonwebtoken");
const User = require("../models/User");

// 🔒 Authentication + Role middleware
module.exports = (roleRequired) => {
  return async (req, res, next) => {
    try {
      const authHeader = req.header("Authorization");
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ msg: "No token provided" });
      }

      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "change_this_to_a_secret");

      // 🧠 Fetch full user document from DB (important!)
      const user = await User.findById(decoded.id);
      if (!user) {
        return res.status(404).json({ msg: "User not found" });
      }

      // ✅ Attach full user object to request
      req.user = user;

      // 🔐 Optional role check
      if (roleRequired && user.role !== roleRequired) {
        return res.status(403).json({ msg: "Access denied: insufficient permissions" });
      }

      next();
    } catch (err) {
      console.error("❌ Auth middleware error:", err.message);
      res.status(401).json({ msg: "Invalid or expired token" });
    }
  };
};
