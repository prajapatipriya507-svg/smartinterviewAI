import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
 
    {
        interviewId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Interview",
            required: true,
        },
        questionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question",
            required: true,
        },
        userAnswer: {
            type: String,
            required: true,
        },
         isEvaluated: {
        type: Boolean,
        default: false,
        },
        answerType: {
            type: String,
            enum: ["text", "voice"],
            required: true,
        },
        audioUrl: {
            type: String,  
        },

        transcript:{
            type: String,
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {timestamps: true}
);
export default mongoose.model("Answer", answerSchema);