import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getDishImage(dishName: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Find a high-quality, direct public image URL for the Malaysian dish: ${dishName}. 
      If you cannot find a direct URL, provide a very descriptive 3-word keyword for this dish that I can use for a high-quality placeholder.
      Return ONLY the URL or the keywords.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    if (text.startsWith("http")) {
      return text.trim();
    }
    
    // Fallback to picsum with dish name as seed
    const seed = dishName.toLowerCase().replace(/\s+/g, '-');
    return `https://picsum.photos/seed/${seed}/800/600`;
  } catch (error) {
    console.error("Error fetching image for", dishName, error);
    const seed = dishName.toLowerCase().replace(/\s+/g, '-');
    return `https://picsum.photos/seed/${seed}/800/600`;
  }
}

export async function getDishDescription(dishName: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a short, appetizing 1-sentence description in English for the Malaysian dish: ${dishName}.`,
    });
    return response.text || "A delicious traditional Malaysian dish.";
  } catch (error) {
    return "A delicious traditional Malaysian dish.";
  }
}
