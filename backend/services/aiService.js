import axios from "axios";
import { generatePrompt } from "../utils/aiPrompts.js";
import { generateEvaluationPrompt } from "../utils/aiPrompts.js";
import dotenv from "dotenv";

dotenv.config();

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

//  Free + reliable model
const MODEL = "meta-llama/llama-3-8b-instruct";

// Function to get AI-generated interview questions
export const getNextQuestionFromAI = async ({
  interviewType,
  difficulty,
  questions,
}) => {
  try {
    // Extract previous questions and answers
    const previousQuestions = questions.map(q => q.questionText);
    const previousAnswers = questions.map(q => q.userAnswer || "");

    // Generate prompt
    const prompt = generatePrompt({
      interviewType,
      difficulty,
      previousQuestions,
      previousAnswers,
    });

    // OPENROUTER API CALL
    const response = await axios.post(
      OPENROUTER_URL,
      {
        model: MODEL,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 700,
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content.trim();

  } catch (error) {
    console.error(
      "OpenRouter AI Error:",
      error.response?.data || error.message
    );
    throw new Error("AI question generation failed");
  }
};

// Function to get AI evaluation of an answer
export const evaluateAnswerFromAI = async ({
  interviewType,
  difficulty,
  question,
  answer
}) => {
  try {
    const prompt = generateEvaluationPrompt({
      interviewType,
      difficulty,
      question,
      answer
    });

    const response = await axios.post(
      OPENROUTER_URL,
      {
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (error) {
    console.error("AI Evaluation Error:", error.response?.data || error.message);
    throw new Error("AI evaluation failed");
  }
};




  