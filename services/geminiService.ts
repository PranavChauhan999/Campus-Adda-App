import { GoogleGenAI } from "@google/genai";
// FIX: Add file extension to import to resolve module error.
import { BOOK_PLACEHOLDER } from "../constants.ts";

// FIX: Adhere to the guideline of exclusively using environment variables for the API key.
// The application will now fail fast if the API key is not provided.
if (!process.env.API_KEY) {
  throw new Error("The API_KEY environment variable is not set. Please provide a valid API key.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBookDescription = async (title: string, condition: string): Promise<string> => {
  try {
    const prompt = `Generate a short, appealing marketplace description for a second-hand textbook titled "${title}" in "${condition}" condition. The description should be 2-3 sentences long and aimed at a student buyer. Highlight its value. Do not use markdown.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
       config: {
          thinkingConfig: { thinkingBudget: 0 }
       }
    });

    // FIX: Directly access the `text` property as per the guidelines for extracting text output.
    return response.text.trim();
  } catch (error) {
    console.error("Error generating description:", error);
    return "There was an error generating a description. Please write one manually.";
  }
};

export const generateBookCover = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '3:4', // Ideal for book covers
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    console.error("Image generation returned no images.");
    return BOOK_PLACEHOLDER; // Fallback to placeholder
  } catch (error) {
    console.error("Error generating book cover:", error);
    return BOOK_PLACEHOLDER; // Fallback to placeholder
  }
};