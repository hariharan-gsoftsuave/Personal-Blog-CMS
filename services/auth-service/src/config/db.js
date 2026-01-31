const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Auth MongoDB connected");
  } catch (err) {
    console.log("❌ Auth MongoDB error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
