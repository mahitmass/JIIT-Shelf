import express from "express";
import SubjectClick from "../models/SubjectClick.js";

const router = express.Router();

router.post("/subject-click", async (req, res) => {
  const { subjectId, title, rawName, branch, sem } = req.body;

  if (!subjectId)
    return res.status(400).json({ error: "subjectId is required" });

  const date = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  const metadata = {};
  if (title) metadata.subjectName = title;
  if (rawName) metadata.rawName = rawName;
  if (branch) metadata.branch = branch;
  if (sem) metadata.sem = String(sem);

  try {
    const existing = await SubjectClick.findOne({ subjectId, date });

    if (existing) {
      existing.count += 1;
      Object.assign(existing, metadata);
      await existing.save();
    } else {
      try {
        await SubjectClick.create({
          subjectId,
          subjectName: title,
          ...metadata,
          date,
          count: 1,
        });
      } catch (error) {
        console.error(error);
        const updateDoc = { $inc: { count: 1 } };
        if (Object.keys(metadata).length > 0) {
          updateDoc.$set = metadata;
        }
        await SubjectClick.updateOne({ subjectId, date }, updateDoc);
      }
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Click log error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/trending-today", async (req, res) => {
  const date = new Date().toISOString().slice(0, 10);

  try {
    const top = await SubjectClick.find({ date }).sort({ count: -1 }).limit(2);

    res.json(top);
  } catch (err) {
    console.error("Trending error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
