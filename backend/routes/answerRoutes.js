import express from "express";
import { submitAnswer } from "../controllers/answerController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { uploadAudio } from "../middleware/uploadAudio.js";

const router = express.Router();

router.post(
  "/:interviewId/:questionId/answer",
  authMiddleware,
  submitAnswer
);
 
export default router;
