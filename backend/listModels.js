import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const listModels = async () => {
  try {
    const res = await ai.models.list();

    // Safely extract the array of models
    const models = res?.models || res?.data?.models;

    if (!models || !Array.isArray(models) || models.length === 0) {
      console.log("No models found for this API key.");
      console.log("Raw response:", res); // debug output
      return;
    }

    console.log("Available Gemini Models:\n");
    models.forEach((model) => {
      console.log(`Name: ${model.name}`);
      console.log(`Description: ${model.description}`);
      console.log(`Supports generateContent: ${model.supportsGenerateContent}`);
      console.log("------");
    });
  } catch (error) {
    console.error("Error listing models:", error);
  }
};

listModels();


