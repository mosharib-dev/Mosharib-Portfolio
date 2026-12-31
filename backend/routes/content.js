import { Router } from "express";
import requireAuth from "../middleware/requireAuth.js";

export default function contentRoutes(Model) {
  const router = Router();
  const run = (fn) => async (req, res) => {
    try {
      const out = await fn(req);
      out ? res.json(out) : res.status(404).json({ error: "Not found" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  };
  const list = (filter) => Model.find(filter).sort({ order: 1, createdAt: -1 });
  router.get("/", run(() => list({ published: true })));
  router.get("/all", requireAuth, run(() => list({})));
  router.post("/", requireAuth, run((req) => Model.create(req.body)));
  router.put("/:id", requireAuth, run((req) => Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })));
  router.delete("/:id", requireAuth, run((req) => Model.findByIdAndDelete(req.params.id)));
  return router;
}
