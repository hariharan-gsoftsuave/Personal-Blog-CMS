const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/auth.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => res.json({ service: "auth-service", status: "running" }));

app.use("/auth", authRoutes);

// global error handler
app.use(errorMiddleware);

module.exports = app;
