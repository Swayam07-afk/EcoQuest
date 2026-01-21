
import { GoogleGenAI, Type } from "@google/genai";

// Corrected: initializing with named parameter and direct process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askEcoBot = async (question: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: "You are Eco-Bot, a friendly and enthusiastic environmental expert for a gamified learning platform. Keep answers concise, actionable, and encouraging for a learner. Use eco-friendly emojis.",
        temperature: 0.7,
      },
    });
    // Corrected: use .text property, not .text() method.
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! Eco-Bot is currently recharging. Please try again in a moment. 🍃";
  }
};

export const generateEcoTip = async () => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Give me one short, daily sustainability tip.",
      config: {
        systemInstruction: "You are an AI that provides daily eco-friendly tips. Return exactly one tip, no more than 20 words.",
      }
    });
    // Corrected: use .text property, not .text() method.
    return response.text;
  } catch (error) {
    return "Remember to turn off lights when you leave a room! 💡";
  }
};
