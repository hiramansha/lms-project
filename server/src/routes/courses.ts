import { Router } from "express";
import Course from "../models/Course";
import { AuthRequest, requireAuth, requireStaff } from "../middleware/auth";

const router = Router();

router.get("/", async (_req, res) => {
  try { res.json(await Course.find({ published: true }).populate("instructor", "name")); }
  catch { res.status(500).json({ message: "Could not load courses" }); }
});

router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate("instructor", "name");
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch { res.status(400).json({ message: "Invalid course ID" }); }
});

router.post("/", requireAuth, requireStaff, async (req: AuthRequest, res) => {
  try {
    const course = await Course.create({ ...req.body, instructor: req.user!.id });
    res.status(201).json(course);
  } catch { res.status(400).json({ message: "Could not create course" }); }
});

router.patch("/:id", requireAuth, requireStaff, async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch { res.status(400).json({ message: "Could not update course" }); }
});

router.delete("/:id", requireAuth, requireStaff, async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course deleted" });
  } catch { res.status(400).json({ message: "Could not delete course" }); }
});

export default router;
