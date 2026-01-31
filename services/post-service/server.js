const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.json({
    service: "post-service",
    status: "running",
    port: process.env.PORT
  });
});

// DB connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ post MongoDB connected"))
  .catch((err) => console.log("❌ post MongoDB connection error:", err.message));

// server start
app.listen(process.env.PORT, () => {
  console.log(`✅ post Service running on http://localhost:${process.env.PORT}`);
});
