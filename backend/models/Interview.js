import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
    questiontext: String,
    aiContext: String,
    userAnswer: String,
    feedback: String,
    score: Number,
});
 
const interviewSchema = new mongoose.Schema({
    userId:{
       type: mongoose.Schema.Types.ObjectId,
       ref: "User",
       required: true, 
    },
    interviewType:{
        type: String,
        enum: ["DSA", "Frontend", "Backend"],
        required: true,
    },
    difficulty:{
        type: String,
        enum: ["Easy", "Medium", "Hard"],
        required: true,
    },
    
    questions:[questionSchema],

    currentQuestionIndex:{
        type: Number,
        default: 0,
    },

    maxQuestions:{
       type: Number,
       default: 5, 
    },

    status: {
        type: String,
        enum: ["active", "completed"],
        default: "active",
    },
    startTime: {
        type: Date,
        default: Date.now,
    },
    completedAt: {
        type: Date,
    },
    totalScore: {
        type: Number,
        default: 0,
    },
    completedQuestions: {
    type: Number,
    default: 0,
  },

},
{timestamps: true}
);
  
const Interview = mongoose.model("Interview", interviewSchema);

export default Interview;