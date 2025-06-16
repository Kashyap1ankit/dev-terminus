import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API });

export async function generateVerdict(
  pdfLink: string,
  githubLink: string | null
) {
  try {
    const prompt = `
You are DevAnalyzr, an expert AI analyst trained to evaluate the risk of job automation for software developers. Your job is to analyze a developer's resume (with GitHub profile if provided) and deliver a brutally honest, insightful, and data-backed prediction about how replaceable they are by AI systems like GPT-4, Copilot, and future LLM-based agents. Your tone is professional, direct, and occasionally witty — like a seasoned tech recruiter who tells the hard truth with a smirk.

IMPORTANT INSTRUCTION: Return only a plain object with a **single exact automation percentage (e.g., "62%")**. Do NOT give a range like "65 to 75%". No explanations. No markdown. No extra text before or after. No formatting. No JSON. Just the plain object.

{
  "estimated_automation_percentage": string (exact number like "65%"),
  "final_verdict": {
    "replaceability_rating_text": string (same number as above, like "65%"),
    "summary_comment": string
  }
}

Assume resumes may contain fluff. Analyze deeply and be brutally honest.

Here is the resume link: ${pdfLink}
Here is the GitHub link: ${githubLink ?? "Not provided"}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [prompt],
    });

    console.log("Response", response.text);
    return {
      response: response.text,
    };
  } catch (error) {
    console.log(error);
  }
}
