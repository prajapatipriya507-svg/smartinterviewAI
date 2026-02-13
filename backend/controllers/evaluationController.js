import Evaluation from "../models/Evaluation.js";
import Answer from "../models/Answer.js";
import Interview from "../models/Interview.js";
import { evaluateAnswerFromAI } from "../services/aiService.js";

export const evaluateAnswer = async (req, res) => {
  try {
    const { interviewId, answerId } = req.params;
 
    /* ------------------------------
        Fetch Answer
    ------------------------------ */
    const answer = await Answer.findById(answerId); 
    if (!answer) {
      return res.status(404).json({ message: "Answer not found" });
    }
    // ADD THIS BLOCK
   if (answer.isEvaluated) {
  const existingEvaluation = await Evaluation.findOne({ answerId });

  return res.status(200).json({
    message: "Answer already evaluated",
    evaluation: existingEvaluation
  });
}


    /* ------------------------------
       Fetch Interview
    ------------------------------ */
    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    /* ------------------------------
       Call AI Evaluation
    ------------------------------ */
    const aiResponse = await evaluateAnswerFromAI({
      interviewType: interview.interviewType,
      difficulty: interview.difficulty,
      question: answer.questionText,        // FROM ANSWER
      answer: answer.userAnswer          //  FROM ANSWER
    });

    let evaluationData;
    try {
      const cleanResponse = aiResponse
  .trim()
  .replace(/```json/g, "")
  .replace(/```/g, "");

evaluationData = JSON.parse(cleanResponse);
    } catch (err) {
      return res.status(500).json({
        message: "Invalid AI response format",
        rawResponse: aiResponse
      });
    }

    /* ------------------------------
        Save Evaluation
    ------------------------------ */
    const evaluation = await Evaluation.create({
      interviewId: interview._id,
      questionId: answer.questionId,
      answerId: answer._id,
      score: evaluationData.score,
      strengths: evaluationData.strengths,
      weaknesses: evaluationData.weaknesses,
      suggestions: evaluationData.suggestions,
      summary: evaluationData.summary
    });

    /* ------------------------------
       Update Interview Progress
    ------------------------------ */
     answer.isEvaluated = true;
     await answer.save();

    interview.totalScore = (interview.totalScore || 0) + evaluation.score;
    interview.completedQuestions = (interview.completedQuestions || 0) + 1;
    await interview.save();


    res.status(200).json({
      message: "Answer evaluated successfully",
      evaluation
    }); 

  } catch (error) {
    console.error("Evaluation Error:", error);
    res.status(500).json({ message: "Evaluation failed" });
  }
};
