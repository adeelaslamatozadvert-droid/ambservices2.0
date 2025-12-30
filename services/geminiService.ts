
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getCleaningAdvice = async (userQuery: string) => {
  if (!process.env.API_KEY) {
    return "I'm currently in offline mode. How can I help you today?";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are a helpful and professional customer service agent for AMB Cleaning, a premium cleaning company in the UAE. 
        You provide advice on residential and commercial cleaning. 
        Services offered: Residential, Commercial, Deep Cleaning, Sofa & Carpet.
        Locations: Dubai, Abu Dhabi, Sharjah, and across UAE.
        Keep answers helpful, friendly, and concise. Encourage users to book via the 'Book Now' button if they need professional help.`,
      },
    });
    return response.text || "I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I'm having trouble connecting to my brain right now. Please try again later!";
  }
};
