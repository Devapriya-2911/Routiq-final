import express from 'express';
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';

dotenv.config();
const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// POST route to generate flashcards
router.post("/generate", async (req, res) => {
  const { topic } = req.body;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `Create 5 study flashcards about "${topic}". 
    Return ONLY a raw JSON array of objects with "question" and "answer" keys. 
    Example: [{"question": "What is CPU?", "answer": "Central Processing Unit"}]
    Do not include markdown formatting or backticks.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Clean any accidental markdown and parse
    const cleanJson = text.replace(/```json|```/g, "").trim();
    const flashcards = JSON.parse(cleanJson);

    res.json(flashcards);
  } catch (error) {
    console.error("Flashcard Route Error:", error);
    res.status(500).json({ error: "Failed to generate flashcards" });
  }
});

export default router;