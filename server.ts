import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize GoogleGenAI client lazily & safely
let aiClient: GoogleGenAI | null = null;

function getAi(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

app.use(express.json());

// API: AI Concept Explainer
app.post("/api/study/explain", async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic || typeof topic !== "string") {
      return res.status(400).json({ error: "topic is required" });
    }

    const ai = getAi();
    const systemPrompt = "You are a master, highly encouraging educator. Your job is to explain complex technical or academic topics clearly, keeping it highly engaging, accurate, and easy to understand with vivid analogies.";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Explain progress/concepts for: "${topic}". Provide a elegant explanation with summary, bullet points, a custom analogy, and real-world usefulness.`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A high-level summary of the concept." },
            keyPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-5 bite-sized key lessons or mechanisms."
            },
            analogy: { type: Type.STRING, description: "An elegant, highly intuitive analogy explaining the topic." },
            realWorldApp: { type: Type.STRING, description: "How this concept is used in modern daily life, science, history, or engineering." }
          },
          required: ["summary", "keyPoints", "analogy", "realWorldApp"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty model response");
    }

    res.json(JSON.parse(text.trim()));
  } catch (error: any) {
    console.error("Explain API error:", error);
    res.status(500).json({ error: error.message || "Failed to generate explanation" });
  }
});

// API: AI Flashcards Generator
app.post("/api/study/flashcards", async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic || typeof topic !== "string") {
      return res.status(400).json({ error: "topic is required" });
    }

    const ai = getAi();
    const systemPrompt = "You are a learning science expert. Your job is to create high-quality, practical flashcards that help students learn concepts using active recall. Keep the cards clear, concise, and highly effective.";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate a list of 5 high-yield study flashcards for: "${topic}".`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              front: { type: Type.STRING, description: "An engaging active recall question, clue, or term." },
              back: { type: Type.STRING, description: "A precise, clear, easily memorable answer or explanation." }
            },
            required: ["id", "front", "back"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty model response");
    }

    res.json(JSON.parse(text.trim()));
  } catch (error: any) {
    console.error("Flashcards API error:", error);
    res.status(500).json({ error: error.message || "Failed to generate study flashcards" });
  }
});

// API: AI Quiz Generator
app.post("/api/study/quiz", async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic || typeof topic !== "string") {
      return res.status(400).json({ error: "topic is required" });
    }

    const ai = getAi();
    const systemPrompt = "You are an expert curriculum builder. Create conceptual evaluation quizzes. Questions must challenge misconception, test application, and offer friendly, highly feedback-rich explanations for answers.";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Create an interactive quiz with exactly 3 multiple choice questions for analyzing topic: "${topic}".`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "The multiple choice question testing deep comprehension." },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Exactly 4 educational choices or answers."
              },
              correctIndex: { type: Type.INTEGER, description: "The correct option's 0-based index (0, 1, 2, or 3)." },
              explanation: { type: Type.STRING, description: "An encouraging, detailed explanation of why this answer is correct and the context behind it." }
            },
            required: ["question", "options", "correctIndex", "explanation"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty model response");
    }

    res.json(JSON.parse(text.trim()));
  } catch (error: any) {
    console.error("Quiz API error:", error);
    res.status(500).json({ error: error.message || "Failed to generate study quiz" });
  }
});

// Vite Integration Middleware & Production Hosting
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Study Hub Application running on port ${PORT}`);
  });
}

startServer();
