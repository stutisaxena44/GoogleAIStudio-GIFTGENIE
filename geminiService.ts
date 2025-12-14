import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, GiftSuggestion } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing. Please check your environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

export const generateGiftSuggestions = async (
  prefs: UserPreferences,
  isEmergency: boolean = false
): Promise<GiftSuggestion[]> => {
  if (!apiKey) {
      // Return mock data if no key to prevent app crash during preview without key
      return [
          {
              name: "Error: No API Key",
              description: "Please provide a valid Gemini API Key to get real suggestions.",
              priceRange: "₹0",
              reason: "System requirement.",
              searchQuery: "api key",
              category: "System"
          }
      ];
  }

  const modelId = "gemini-2.5-flash"; // Fast and capable for this task

  let prompt = "";
  if (isEmergency) {
    prompt = `EMERGENCY GIFT MODE ACTIVATED.
    I need 5 generic but thoughtful gift ideas immediately for a ${prefs.gender || 'person'} 
    who is a ${prefs.recipientRelation || 'friend'}. 
    Budget is ${prefs.budget || 'flexible'}.
    Focus on items that are easy to buy quickly (Amazon India, local stores, digital gifts).
    ALL PRICES MUST BE IN INDIAN RUPEES (₹).`;
  } else {
    prompt = `Act as a world-class shopping assistant. Suggest 6 personalized gift ideas based on the following profile:
    - Recipient: ${prefs.recipientRelation} (${prefs.gender})
    - Age: ${prefs.age}
    - Occasion: ${prefs.occasion}
    - Interests/Hobbies: ${prefs.interests?.join(', ') || 'General'}
    - Budget: ${prefs.budget} (IN INDIAN RUPEES ₹)
    - Mood/Vibe: ${prefs.mood || 'Any'}
    - Eco-Friendly: ${prefs.ecoFriendly ? 'Yes, strictly eco-friendly or handmade' : 'No preference'}
    
    The gifts should be unique, thoughtful, and match the persona accurately.
    Provide a mix of practical and fun items.
    ALL PRICES MUST BE IN INDIAN RUPEES (₹).
    Ensure the 'name' is descriptive enough to generate a good product image from text-to-image AI.`;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: "You are GiftGenie, a helpful AI shopping assistant for Indian users. Always return valid JSON. Prices in ₹.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Name of the product or experience (e.g. 'Sony WH-1000XM5 Headphones')" },
                  description: { type: Type.STRING, description: "Short, punchy description (max 20 words)" },
                  priceRange: { type: Type.STRING, description: "Estimated price in INR e.g. ₹2,500 - ₹5,000" },
                  reason: { type: Type.STRING, description: "One sentence explaining why it fits this specific person" },
                  searchQuery: { type: Type.STRING, description: "Keywords to search for this product" },
                  category: { type: Type.STRING, description: "Category e.g. Tech, Home, Fashion" }
                },
                required: ["name", "description", "priceRange", "reason", "searchQuery", "category"]
              }
            }
          }
        }
      }
    });

    if (response.text) {
      const parsed = JSON.parse(response.text);
      return parsed.suggestions || [];
    }
    return [];

  } catch (error) {
    console.error("Gemini API Error:", error);
    return [
        {
            name: "Oops!",
            description: "We couldn't generate suggestions right now.",
            priceRange: "-",
            reason: "Please try again later.",
            searchQuery: "",
            category: "Error"
        }
    ];
  }
};