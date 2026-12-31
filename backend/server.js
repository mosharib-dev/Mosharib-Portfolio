import express from "express";
import cors from "cors";
import siteRoutes from "./routes/site.js";
import contentRoutes from "./routes/content.js";
import { Service, Testimonial } from "./models/content.js";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import projectRoutes from "./routes/projects.js";
import blogRoutes from "./routes/blog.js";
import contactRoutes from "./routes/contact.js";
import githubRoutes from "./routes/github.js";
import authRoutes from "./routes/auth.js";
import leetcodeRoutes from "./routes/leetcode.js";


dotenv.config();

const app = express();
app.set("trust proxy", 1);
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*" }));
app.use(express.json());
app.use("/api/site", siteRoutes);
app.use("/api/services", contentRoutes(Service));
app.use("/api/testimonials", contentRoutes(Testimonial));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/projects", projectRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/github", githubRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/leetcode", leetcodeRoutes);

app.use((req, res) => res.status(404).json({ error: "Not found" }));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 API running on http://localhost:${PORT}`));
});