import { Router } from "express";
import mongoose from "mongoose";
import requireAuth from "../middleware/requireAuth.js";

const Site = mongoose.model("Site", new mongoose.Schema({ _id: String, data: Object }, { timestamps: true }));
const str = (v) => String(v ?? "").slice(0, 3000);
const list = (v) => (Array.isArray(v) ? v.slice(0, 60) : []);
const clean = (b) => ({
  profile: Object.fromEntries(["name", "summary", "email", "phone", "location", "github", "linkedin"].map((k) => [k, str(b.profile?.[k])])),
  headline: str(b.headline), availability: str(b.availability),
  roles: list(b.roles).map(str),
  skills: Object.fromEntries(Object.entries(b.skills || {}).slice(0, 20).map(([k, v]) => [k.replace(/[.$]/g, ""), list(v).map(str)])),
  experience: list(b.experience).map((e) => ({ role: str(e.role), org: str(e.org), period: str(e.period) })),
});
const router = Router();
router.get("/", async (req, res) => {
  try { res.json((await Site.findById("main"))?.data || null); }
  catch { res.status(500).json({ error: "Failed to load content" }); }
});
router.put("/", requireAuth, async (req, res) => {
  try {
    const data = clean(req.body);
    await Site.findByIdAndUpdate("main", { data }, { upsert: true });
    res.json(data);
  } catch { res.status(400).json({ error: "Failed to save" }); }
});
export default router;
