
import { GoogleGenAI, Type } from "@google/genai";

export const generateTravelPlan = async (destination: string, days: number = 3) => {
  // Fix: Initialize GoogleGenAI using process.env.API_KEY directly as a named parameter
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Create a ${days}-day travel itinerary for ${destination}. 
  Include top attractions, best times to visit, local cuisine recommendations, and a brief travel tip. 
  Focus on high-quality and verified locations. Use a friendly tone.`;

  try {
    const response = await ai.models.generateContent({
      // Fix: Use gemini-2.5-flash-lite-latest as Maps grounding is only supported in Gemini 2.5 series models
      model: 'gemini-2.5-flash-lite-latest',
      contents: prompt,
      config: {
        // Fix: Combined Search and Maps grounding is permitted; googleMaps may be used with googleSearch
        tools: [{ googleSearch: {} }, { googleMaps: {} }]
      }
    });

    const groundingLinks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    // Fix: Accessed .text as a property as per GenerateContentResponse definition
    return {
      text: response.text,
      sources: groundingLinks
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
