import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import authroutes from "./routes/authroutes.js";
import userRoutes from "./routes/userRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import answerRoutes from "./routes/answerRoutes.js";
import evaluationRoutes from "./routes/evaluationRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";


dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
 

app.use("/api/auth", authroutes); //route for authentication
app.use("/api/user", userRoutes); //route for user profile
app.use("/api/interview", interviewRoutes); //route for interview sessions
app.use("/api/interview", answerRoutes); //route for submitting answers
app.use("/api/interview", evaluationRoutes); //route for evaluations
app.use("/api/dashboard", dashboardRoutes); //route for dashboard

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`);
})