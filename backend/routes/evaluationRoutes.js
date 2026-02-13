import express from "express";
import { evaluateAnswer } from "../controllers/evaluationController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/*
 * POST /api/evaluation/:interviewId/:answerId/answer
 */
router.post(
  "/:interviewId/:answerId/evaluate",
  authMiddleware,
  evaluateAnswer
); 
 
export default router;
