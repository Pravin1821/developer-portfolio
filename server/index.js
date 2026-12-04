import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { processContactRequest } from "./contact-service.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ ok: true, status: "healthy" });
});

app.post("/api/contact", async (req, res) => {
  try {
    const result = await processContactRequest(req.body);
    return res.status(result.status).json(result.body);
  } catch (error) {
    console.error("API Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error occurred.",
    });
  }
});

const distPath = path.resolve(__dirname, "..", "dist");
const indexHtmlPath = path.join(distPath, "index.html");

if (fs.existsSync(indexHtmlPath)) {
  app.use(express.static(distPath));
  app.get("*", (_req, res) => {
    res.sendFile(indexHtmlPath);
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
