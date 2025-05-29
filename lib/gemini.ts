import { GoogleGenAI } from "@google/genai";
import { systemPrompt } from "./constant";

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API });

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: `${systemPrompt}`,
  });
  console.log(response.text);
}

main();
