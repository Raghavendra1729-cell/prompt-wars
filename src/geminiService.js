import { GoogleGenAI } from "@google/genai";

function createClient() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "Missing GEMINI_API_KEY. Add it to your .env file before running the CLI.",
    );
  }

  return new GoogleGenAI({ apiKey });
}

export async function optimizeMessage({ systemPrompt, userPrompt }) {
  const modelName = process.env.GEMINI_MODEL || "gemini-2.5-flash-lite";

  try {
    const client = createClient();
    const response = await client.models.generateContent({
      model: modelName,
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.6,
        maxOutputTokens: 220,
      },
    });

    return response.text?.trim() || "No optimized content was returned by Gemini.";
  } catch (error) {
    const message =
      error?.message || "Unknown error while calling the Gemini API.";

    throw new Error(`Gemini request failed for model "${modelName}": ${message}`);
  }
}
