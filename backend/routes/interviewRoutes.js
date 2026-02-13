import express from "express";
import { startInterview } from "../controllers/interviewController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { getNextQuestion } from "../controllers/interviewController.js";
import {
  completeInterview,
  getInterviewHistory,
  getInterviewReport
} from "../controllers/interviewController.js";

const router = express.Router();

// Route to start a new interview session 
router.post("/start", authMiddleware, startInterview);
router.get("/:interviewId/question", authMiddleware, getNextQuestion);
 
router.post("/:interviewId/complete", authMiddleware, completeInterview);
router.get("/history", authMiddleware, getInterviewHistory);
router.get("/:interviewId/report", authMiddleware, getInterviewReport);

export default router;