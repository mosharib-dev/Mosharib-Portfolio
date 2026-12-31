import { Router } from "express";
import Project from "../models/Project.js";
import requireAuth from "../middleware/requireAuth.js";

const router = Router();

// GET /api/projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Failed to load projects" });
  }
});

// GET /api/projects/:slug
router.get("/:slug", async (req, res) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug });
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: "Failed to load project" });
  }
});

// POST /api/projects  (requires admin login — see middleware/requireAuth.js)
router.post("/", requireAuth, async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", requireAuth, async (req, res) => {
  try {
    const { _id, createdAt, updatedAt, __v, ...data } = req.body;
    const project = await Project.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    project ? res.json(project) : res.status(404).json({ error: "Project not found" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", requireAuth, async (req, res) => {
  try {
    (await Project.findByIdAndDelete(req.params.id)) ? res.json({ ok: true }) : res.status(404).json({ error: "Project not found" });
  } catch {
    res.status(400).json({ error: "Failed to delete project" });
  }
});

export default router;