import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

// ✅ Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// 🎯 Generate a question
export const startInterview = async (req, res) => {
  try {
    const { role } = req.body;

    const prompt = `Generate one interview question for a ${role} developer.
    Return JSON only, no extra text.
    If MCQ, include "options" as an array.
    Example:
    {
      "question": "What is React?",
      "type": "open" 
    }
    or
    {
      "question": "Which is NOT a JavaScript framework?",
      "type": "mcq",
      "options": ["React", "Angular", "Vue", "Python"]
    }`;

    const result = await model.generateContent(prompt);
    let responseText = result.response.text();

    // Try parsing JSON safely
    let questionData;
    try {
        responseText = responseText.replace(/```json|```/g, "").trim();
      questionData = JSON.parse(responseText);
    } catch {
      questionData = { question: responseText, type: "open" };
    }

    res.json({
      success: true,
      question: questionData
    });
  } catch (err) {
    console.error("Gemini startInterview error:", err);
    res.status(500).json({ success: false, message: "Error generating question" });
  }
};

// 🎯 Evaluate an answer
export const submitAnswer = async (req, res) => {
  try {
    const { question, answer } = req.body;

   const prompt = `Generate one MCQ interview question for a ${role} developer.
Return JSON only, no extra text.
The question type must be "mcq".
Include "options" as an array of 4 choices.
Example:
{
  "question": "Which is NOT a JavaScript framework?",
  "type": "mcq",
  "options": ["React", "Angular", "Vue", "Python"]
}`;



    const result = await model.generateContent(prompt);
    let responseText = result.response.text();
 responseText = responseText.replace(/```json|```/g, "").trim();
    let evaluationData;
    try {
      evaluationData = JSON.parse(responseText);
    } catch {
      evaluationData = { correctness: "Unknown", feedback: responseText };
    }

    res.json({
      success: true,
      evaluation: evaluationData
    });
  } catch (err) {
    console.error("Gemini submitAnswer error:", err);
    res.status(500).json({ success: false, message: "Error evaluating answer" });
  }
};
