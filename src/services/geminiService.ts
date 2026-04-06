import { GoogleGenAI } from "@google/genai";

// Use the simplest, most reliable model for this specific task
const MODEL_NAME = "gemini-3-flash-preview";

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }
  return new GoogleGenAI({ apiKey });
}

export async function getReactionExplanation(substances: string[]) {
  const prompt = `Balance the chemical reaction for: ${substances.join(" + ")}.
  If no reaction occurs, output "No reaction".
  Output ONLY the balanced chemical equation.`;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: "You are a chemistry assistant. Output ONLY the balanced equation or 'No reaction'.",
        temperature: 0.1, // Low temperature for deterministic results
      },
    });
    
    return response.text?.trim() || "No reaction";
  } catch (error) {
    console.error("Reaction Calculation Error:", error);
    return "Error: Could not calculate reaction.";
  }
}
