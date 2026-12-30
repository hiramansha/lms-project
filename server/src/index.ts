import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import courseRoutes from "./routes/courses";
import questionRoutes from "./routes/questions";

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "lms-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/questions", questionRoutes);

const port = Number(process.env.PORT || 5000);
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms")
  .then(() => app.listen(port, () => console.log(`LMS API running on http://localhost:${port}`)))
  .catch((error) => { console.error("MongoDB connection failed:", error); process.exit(1); });
