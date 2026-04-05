import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
import flashcardRoutes from './routes/flashcards.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/flashcards", flashcardRoutes);
// Initialize the SDK
// Add this line to specify the API version explicitly
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  try {
  // Use the 2026 stable model name
  const model = genAI.getGenerativeModel(
    { model: "gemini-2.5-flash" } 
  );
  
  const result = await model.generateContent(message);
  // ... rest of the code
    const response = await result.response;
    const text = response.text();

    console.log("✅ AI Success!");
    res.json({ reply: text });

  } catch (error) {
    console.error("❌ Chat Error:", error.message);
    // If it still fails, let's see exactly what the SDK is trying to do
    res.status(500).json({ reply: "Connection failed. Please check the terminal." });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
