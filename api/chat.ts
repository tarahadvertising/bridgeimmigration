import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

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

    const ai = getAIClient();
    const contents: { role: string; parts: { text: string }[] }[] = [];

    if (history && Array.isArray(history)) {
      for (const turn of history) {
        contents.push({ role: turn.role, parts: [{ text: turn.text }] });
      }
    }

    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents,
      config: { systemInstruction, temperature: 0.7 },
    });

    const reply =
      response.text ||
      "I apologize, I am currently unable to draft a response. Please schedule a direct call with our human consultancy team.";

    res.json({ text: reply });
  } catch (error: any) {
    console.error("Gemini API Error in /api/chat:", error);
    res.status(500).json({
      error:
        "We encountered an issue connecting to our AI Consultant engine. Please try again or book a direct consultation call.",
      details: error.message,
    });
  }
}
