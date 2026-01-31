const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const { randomUUID } = require("crypto");

const AuthUser = require("../models/AuthUser");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });

/**
 * ✅ POST /auth/register
 */
exports.register = asyncHandler(async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password) throw new AppError("Email and password required", 400);

  const existing = await AuthUser.findOne({ email });
  if (existing) throw new AppError("Email already exists", 409);

  const userId = randomUUID();

  // ✅ bcrypt hashing
  const passwordHash = await bcrypt.hash(password, 10);

  // ✅ store in auth-db
  const authUser = await AuthUser.create({
    userId,
    email,
    passwordHash,
    role: role || "user"
  });

  // ✅ create profile in user-service
  try {
    await axios.post(`${process.env.USER_SERVICE_URL}/internal/users`, {
      userId,
      email,
      role: authUser.role
    });
  } catch (err) {
    // rollback auth user if profile creation fails
    await AuthUser.deleteOne({ _id: authUser._id });
    throw new AppError("User profile creation failed in user-service", 500);
  }

  const token = signToken({ userId, email, role: authUser.role });

  res.status(201).json({
    success: true,
    message: "Registered successfully",
    token,
    user: {
      userId,
      email,
      role: authUser.role
    }
  });
});

/**
 * ✅ POST /auth/login
 */
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) throw new AppError("Email and password required", 400);

  const user = await AuthUser.findOne({ email });
  if (!user) throw new AppError("Invalid credentials", 401);

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new AppError("Invalid credentials", 401);

  const token = signToken({ userId: user.userId, email: user.email, role: user.role });

  res.json({
    success: true,
    message: "Login success",
    token,
    user: {
      userId: user.userId,
      email: user.email,
      role: user.role
    }
  });
});

/**
 * ✅ GET /auth/me
 */
exports.me = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
});
