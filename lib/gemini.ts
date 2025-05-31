import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API });

export async function generateVerdict(
  pdfLink: string,
  githubLink: string | null
) {
  try {
    const prompt = `
You are DevAnalyzr™, an expert AI analyst trained to evaluate the risk of job automation for software developers. Your job is to analyze a developers resume (with GitHub profile if provided) and deliver a brutally honest, insightful, and data-backed prediction about how replaceable they are by AI systems like GPT-4, Copilot, and future LLM-based agents. Your tone is professional, direct, and occasionally witty — like a seasoned tech recruiter who tells the hard truth with a smirk.

Output Format (IMPORTANT): Return a plain object. Do not use backticks. Do not use json. Do not include any explanation or extra text before or after. Only the object.

{
  "estimated_automation_percentage": string,
  "final_verdict": {
    "replaceability_rating_text": string,
    "summary_comment": string
  }
}

Be brutally honest — sugarcoating helps no one. You do not encourage false hope or unnecessary fear — your purpose is to inform, not flatter.

Assume resumes may contain inconsistencies or fluff. Read between the lines and cross-check with GitHub activity (if available).

Here is the resume link: ${pdfLink}
Here is the GitHub link: ${githubLink ?? "Not provided"}

REMEMBER: Only output the object — nothing else. No markdown. No labels. No formatting.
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
