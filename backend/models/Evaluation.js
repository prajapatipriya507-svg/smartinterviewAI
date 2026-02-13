import mongoose from "mongoose";
import { Stream } from "openai/core/streaming.js";

const evaluationSchema = new mongoose.Schema({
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
    answerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Answer",
        required: true,
    },
    score: {
        type: Number,
        min: 0,
        max: 10,
    }, 

    strengths: [String],
    weaknesses: [String],
    suggestions: [String],
    summary: String,

},{timestamps: true}
);

export default mongoose.model("Evaluation", evaluationSchema);