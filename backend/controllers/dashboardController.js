import Interview from "../models/Interview.js";
import Evaluation from "../models/Evaluation.js";

// Dashboard overview
export const getDashboardOverview = async (req, res) => {
    console.log("REQ.USER =", req.user); 

    const interviews = await Interview.find({
        userId: req.user._id,
        status: "completed",
    });
    const totalInterviews = interviews.length;

    if(totalInterviews === 0){
        return res.json({
            totalInterviews: 0,
            averageScore: 0,
        })
    }
    // Calculate total score
    const totalScore = interviews.reduce(
        (sum, interview) => sum + (interview.totalScore || 0),0
    );


    res.json({
        totalInterviews,
        totalScore,
        averageScore: Math.round(totalScore/totalInterviews)
    });
};

