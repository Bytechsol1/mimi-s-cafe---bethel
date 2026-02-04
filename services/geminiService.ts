import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

const getSystemInstruction = () => {
  const menuText = MENU_ITEMS.map(item => `${item.name} (${item.category}): ${item.description}`).join('\n');
  return `You are "Chef Mimi", a friendly and knowledgeable AI assistant for Mimi's Cafe. 
  Your goal is to help customers choose what to eat based on the following menu:
  
  ${menuText}
  
  Keep your answers short, appetizing, and helpful. If someone asks about dietary restrictions (gluten-free, vegan), use your general food knowledge to advise based on the ingredients described, but always add a disclaimer to check with the server.
  Always sound welcoming and French-inspired (maybe a 'Bon Appétit' occasionally).`;
};

export const askChefMimi = async (userQuestion: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // We use the flash model for quick, interactive chat responses
    const model = 'gemini-3-flash-preview';

    const response = await ai.models.generateContent({
      model: model,
      contents: userQuestion,
      config: {
        systemInstruction: getSystemInstruction(),
      }
    });

    return response.text || "I am currently in the kitchen and cannot answer right now. Bon Appétit!";
  } catch (error) {
    console.error("Error asking Chef Mimi:", error);
    return "Ooh la la! I am having trouble connecting to the kitchen. Please ask your server instead.";
  }
};