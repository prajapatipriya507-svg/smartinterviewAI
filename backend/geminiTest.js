import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const test = async () => {
  try {
    const res = await ai.models.generateContent({
      model:'models/gemini-2.0-flash-lite',
      contents: "Hello"
    });
    console.log("Success:", res.text);
  } catch (err) {
    console.error("Error:", err);
  }
};

test();







