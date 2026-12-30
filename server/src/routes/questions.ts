import { Router } from "express";
import Question from "../models/Question";
import { AuthRequest, requireAuth } from "../middleware/auth";

const router = Router();

router.get("/:courseId", async (req, res) => {
  try {
    res.json(await Question.find({ course: req.params.courseId })
      .populate("author", "name role avatar").populate("replies.author", "name role avatar").sort({ createdAt: -1 }));
  } catch { res.status(400).json({ message: "Could not load discussion" }); }
});

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { course, lessonTitle, body } = req.body;
    if (!course || !body?.trim()) return res.status(400).json({ message: "Course and question are required" });
    const question = await Question.create({ course, lessonTitle, body, author: req.user!.id });
    res.status(201).json(await question.populate("author", "name role avatar"));
  } catch { res.status(400).json({ message: "Could not post question" }); }
});

router.post("/:id/replies", requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.body.body?.trim()) return res.status(400).json({ message: "Reply cannot be empty" });
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ message: "Question not found" });
    question.replies.push({ author: req.user!.id as any, body: req.body.body });
    await question.save();
    await question.populate("author", "name role avatar");
    await question.populate("replies.author", "name role avatar");
    res.status(201).json(question);
  } catch { res.status(400).json({ message: "Could not post reply" }); }
});

export default router;
