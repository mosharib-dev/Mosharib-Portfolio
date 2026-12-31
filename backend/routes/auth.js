import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();

// Single-owner login: credentials live in env vars, not a database, since
// there's exactly one admin. POST { email, password } -> { token }.
const tries = new Map();
const limit = (req, res, next) => {
  const recent = (tries.get(req.ip) || []).filter((t) => Date.now() - t < 900000);
  if (recent.length >= 10) return res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });
  tries.set(req.ip, [...recent, Date.now()]);
  next();
};

router.post("/login", limit, async (req, res) => {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
  const jwtSecret = process.env.JWT_SECRET;

  if (!adminEmail || !adminPasswordHash || !jwtSecret) {
    return res.status(503).json({ error: "Admin login is not configured on this server" });
  }
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  if (email.trim().toLowerCase() !== adminEmail.trim().toLowerCase()) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const valid = await bcrypt.compare(password, adminPasswordHash);
  if (!valid) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = jwt.sign({ email: adminEmail, role: "admin" }, jwtSecret, { expiresIn: "7d" });
  res.json({ token });
});

export default router;