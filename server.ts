import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const DEFAULT_PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Middleware for JSON parsing
app.use(express.json());

// Lazy-initialize Google GenAI client to prevent startup crashes if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "Bridge Immigration Server" });
});

// secure API Route for AI Visa Consultant Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Prepare system instructions for our premium Schengen visa consultant
    const systemInstruction = 
      "You are the official Bridge Immigration AI Visa Consultant. You represent a highly prestigious, " +
      "award-winning European immigration consultancy called 'Bridge Immigration'. " +
      "You are professional, supportive, elegant, and extremely knowledgeable about Schengen work permits, " +
      "residency permits, student visas, business relocation, and corporate sponsorship across all 27 Schengen countries. " +
      "Your tone is polite, formal, trustworthy, and informative. " +
      "Provide detailed, structured responses with clear paragraphs, bullet points, or numbered lists where appropriate. " +
      "Always suggest that the user book a 'Free Consultation' or look at our 'Jobs' section on the website to see active sponsorships. " +
      "Do not make up fake government policies; present official rules and processing times as estimates, " +
      "pointing out that Bridge Immigration coordinates directly with certified European immigration lawyers to handle the official legal files.";

    // Assemble content parts including the history for conversational context
    const ai = getAIClient();
    
    // Map history to the structure required
    const contents = [];
    
    if (history && Array.isArray(history)) {
      for (const turn of history) {
        contents.push({
          role: turn.role,
          parts: [{ text: turn.text }]
        });
      }
    }
    
    // Append user's current message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I apologize, I am currently unable to draft a response. Please schedule a direct call with our human consultancy team.";
    res.json({ text: reply });
  } catch (error: any) {
    console.error("Gemini API Error in /api/chat:", error);
    res.status(500).json({ 
      error: "We encountered an issue connecting to our AI Consultant engine. Please try again or book a direct consultation call.",
      details: error.message 
    });
  }
});

// Setup Vite Dev Server Middleware or Static Production File Server
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite development middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static files from /dist in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const startListening = (port: number) => {
    const server = app.listen(port, "0.0.0.0");

    server.on("listening", () => {
      console.log(`Bridge Immigration server running on http://localhost:${port}`);
    });

    server.on("error", (err: any) => {
      if (err.code === "EADDRINUSE") {
        console.warn(`Port ${port} is already in use. Retrying on port ${port + 1}...`);
        startListening(port + 1);
      } else {
        console.error("Failed to start server:", err);
      }
    });
  };

  startListening(DEFAULT_PORT);
}

setupServer().catch((err) => {
  console.error("Failed to start Express server:", err);
});
