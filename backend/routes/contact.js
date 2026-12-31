import { Router } from "express";
import Contact from "../models/Contact.js";
import nodemailer from "nodemailer";
import requireAuth from "../middleware/requireAuth.js";

const router = Router();

const hits = new Map();
const limit = (req, res, next) => {
  const now = Date.now(), recent = (hits.get(req.ip) || []).filter((t) => now - t < 900000);
  if (recent.length >= 5) return res.status(429).json({ error: "Too many messages. Try again in 15 minutes." });
  hits.set(req.ip, [...recent, now]);
  next();
};

router.post("/", limit, async (req, res) => {
  if (req.body.website) return res.status(201).json({ ok: true }); // honeypot
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "name, email, and message are required" });
  }

  let saved = false;
  try {
    const { phone, company, service, budget, timeline } = req.body;
    await Contact.create({ name, email, subject, message, phone, company, service, budget, timeline });
    saved = true;

    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_TO_EMAIL,
        replyTo: email,
        subject: subject || `New message from ${name}`,
        text: message,
      });
    }

    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err.message);
    if (saved) return res.status(201).json({ ok: true });
    res.status(500).json({ error: "Could not send message. Please try again." });
  }
});

// GET /api/contact — list all messages, newest first (admin only)
router.get("/", requireAuth, async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Failed to load messages" });
  }
});

// PATCH /api/contact/:id/read — toggle read state (admin only)
router.patch("/:id/read", requireAuth, async (req, res) => {
  try {
    const msg = await Contact.findById(req.params.id);
    if (!msg) return res.status(404).json({ error: "Message not found" });
    msg.read = req.body.read ?? !msg.read;
    await msg.save();
    res.json(msg);
  } catch (err) {
    res.status(400).json({ error: "Failed to update message" });
  }
});

// DELETE /api/contact/:id (admin only)
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Message not found" });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete message" });
  }
});

router.patch("/:id", requireAuth, async (req, res) => {
  const { status, priority, notes, followUp } = req.body;
  try {
    const lead = await Contact.findByIdAndUpdate(req.params.id, { status, priority, notes, followUp }, { new: true, runValidators: true });
    lead ? res.json(lead) : res.status(404).json({ error: "Lead not found" });
  } catch {
    res.status(400).json({ error: "Failed to update lead" });
  }
});

export default router;