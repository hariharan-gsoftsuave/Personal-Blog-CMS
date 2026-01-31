const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use(cors());
app.use(express.json());

/**
 * ✅ Gateway health check
 */
app.get("/", (req, res) => {
  res.json({ service: "gateway", status: "running" });
});

/**
 * ✅ Proxy Routes
 * Gateway routes -> internal microservices
 */
app.use(
  "/api/auth",
  createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL,
    changeOrigin: true
  })
);

app.use(
  "/api/users",
  createProxyMiddleware({
    target: process.env.USER_SERVICE_URL,
    changeOrigin: true
  })
);

app.use(
  "/api/posts",
  createProxyMiddleware({
    target: process.env.POST_SERVICE_URL,
    changeOrigin: true
  })
);

app.use(
  "/api/logs",
  createProxyMiddleware({
    target: process.env.LOG_SERVICE_URL,
    changeOrigin: true
  })
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Gateway running on port ${PORT}`));
