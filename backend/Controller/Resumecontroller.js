import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import PdfParse from "pdf-parse";

import path from "path";



import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const Resumeanalyze = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded. Please attach a PDF." });
    }

    const pdfPath = path.join(process.cwd(), req.file.path);
    const pdfBuffer = fs.readFileSync(pdfPath);
    const data = await PdfParse(pdfBuffer);
    console.log(data.text);

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
      You are an ATS (Applicant Tracking System).
      Analyze the following resume text and provide:
      1. Pros
      2. Cons
      3. ATS Score (0–100)

      Resume Text:
      ${data.text}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

   // Try to extract sections with regex
const prosMatch = text.match(/Pros:\s*([\s\S]*?)Cons:/i);
const consMatch = text.match(/Cons:\s*([\s\S]*?)ATS Score/i);
const scoreMatch = text.match(/ATS Score.*?:\s*(\d{1,3})/i);


res.json({
  pros: prosMatch ? prosMatch[1].trim() : "",
  cons: consMatch ? consMatch[1].trim() : "",
  score: scoreMatch ? scoreMatch[1] : "",
  raw: text  // keep raw text as fallback
});

/*
const prosMatch = text.match(/Pros:\s*([\s\S]*?)Cons:/i);
const consMatch = text.match(/Cons:\s*([\s\S]*?)ATS Score/i);
const scoreMatch = text.match(/ATS Score.*?:\s*(\d{1,3})/i);

res.json({
  pros: prosMatch ? prosMatch[1].replace(/\*\*//*g, "").trim() : "",
  cons: consMatch ? consMatch[1].replace(/\*\*//*g, "").trim() : "",
  score: scoreMatch ? parseInt(scoreMatch[1], 10) : 0,
  raw: text
});
*/


  } catch (error) {
    console.error("Resume analysis error:", error);
    res.status(500).json({ error: error.message });
  }
};
