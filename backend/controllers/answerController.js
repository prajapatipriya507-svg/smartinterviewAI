import Answer from "../models/Answer.js";
import Question from "../models/Question.js";

export const submitAnswer = async (req, res) => {
  
  console.log("PARAMS:", req.params);
  try {
    const { interviewId, questionId } = req.params;
    const userId = req.user.id;
   

    const {
      userAnswer, 
      answerType,
    } = req.body;

     const questionDoc = await Question.findById(questionId);
      if (!questionDoc) {
      return res.status(404).json({ message: "Question not found" });
    }

    let finalAnswer = userAnswer;
    let transcript = null;
    let audioUrl = null;

    // 🎙 If voice answer
    if (answerType === "voice") {
      if (!req.file) {
        return res.status(400).json({
          message: "Audio file is required for voice answers",
        });
      }

      audioUrl = req.file.path;

      // 🔹 TEMP speech-to-text (real AI later)
      transcript = "Converted speech text (placeholder)";
      finalAnswer = transcript;
    }

    const answer = await Answer.create({
      interviewId,
      questionId,
      question: questionDoc.questionText,
      userAnswer: finalAnswer,
      answerType,
      audioUrl,
      transcript,
      userId,
    });

    res.status(201).json({
      success: true,
      message: "Answer submitted successfully",
      feedback: "Good answer! Let's move to the next question.",
      data: answer,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to submit answer",
      error: error.message,
    });
  }
};



