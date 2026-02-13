import Interview from '../models/Interview.js';
import { getNextQuestionFromAI } from '../services/aiService.js';
import Question from '../models/Question.js';

// Start a new interview session
// rout: POST /api/interview/start
// access: Private

export const startInterview = async (req, res) => {
    try {

       const {interviewType, difficulty} = req.body;

       // Validate input
       if(!interviewType || !difficulty){
        return res.status(400).json({
            message: "Interview type and difficulty are required",
        });
       }

       // Create interview session
        const interview = await Interview.create({
            userId: req.user.id, // from authMiddleware
            interviewType,
            difficulty,
            status: "active",
            startTime: new Date(),
        });
        
        res.status(201).json({
            message: "Interview session started successfully",
            interviewId: interview._id,
            interview,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error while starting interview session",
        });
    }
};

// Get next interview question 
export const getNextQuestion = async (req, res) => {
    try {
       const { interviewId } = req.params;

        const interview  = await Interview.findById(interviewId);
        // Validate interview session
        if(!interview){
            return res.status(404).json({
                message: "Interview session not found",
            });
        }
        // Check if interview is already completed
        if(interview.status === "completed"){
            return res.status(400).json({
                message: "Interview session already completed",
            });
        }
 
        if(interview.currentQuestionIndex >= interview.maxQuestions){
            interview.status = "completed";
            await interview.save();
            return res.status(200).json({message: "Interview completed"});
        }

        // Get next question from AI
        const aiQuestion = await getNextQuestionFromAI({
            interviewType: interview.interviewType,
            difficulty: interview.difficulty,
            questions: interview.questions,
        });

         // ✅ SAVE QUESTION IN QUESTIONS COLLECTION
      const question = await Question.create({
      interviewId: interview._id,
      questionText: aiQuestion,
       });

        // Add question to interview session
        interview.questions.push(question._id);
        // Increment question index
        interview.currentQuestionIndex += 1;
        await interview.save();
      

        res.json({
            questionId: question._id,
            question:  question.questionText,
            questionNumber: interview.currentQuestionIndex,
        })
    } catch (error) {
         res.status(500).json({ message: "Failed to generate question" });
    }
}

// function to complete inteview
export const completeInterview = async (req, res) => {
    const {interviewId} = req.params;

    const interview  = await Interview.findById(interviewId).populate("evaluations");
    // Validate interview session
    if(!interview){
        return res.status(404).json({message: "Interview not found"});
    }
    // Check if interview is already completed
    if(interview.status === "completed"){
        return res.status(400).json({message: "Interview already completed"});
    }

    let totalScore = 0;
    // Calculate total score from evaluations
    interview.evaluations.forEach(evaluation => {
        totalScore += evaluation.score;
    });
    interview.totalScore = totalScore;
    interview.status = "completed";
    interview.completedAt = new Date();
    await interview.save();

    res.json({
        message: "Interview completed successfully",
        totalScore
    });
};

// function to get interview history
export const getInterviewHistory = async (req,res) => {
    const interviews  = await Interview.find({
        userId: req.user.id,
        status: "completed",
    })
    .select("interviewType difficulty totalScore completedAt") // select relevant fields
    .sort({completedAt: -1}); // most recent first
 
    res.json({interviews});
}

// function to get interview report
export const getInterviewReport = async (req,res) => {
    const {interviewId} = req.params;

    const interview = await Interview.findOne({
        _id: interviewId,
        userId: req.user.id,
    })
    .populate("answers")
    .populate("evaluations"); 

    // Validate interview session
    if(!interview){
        return res.status(404).json({message: "Interview not found"});
    }
    res.json({interview});
}
 