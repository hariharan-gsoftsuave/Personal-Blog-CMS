const mongoose = require("mongoose");

const authUserSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true }, // shared ID across services
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, default: "user" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AuthUser", authUserSchema);
