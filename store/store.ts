import {
  finalVerdictResponseType,
  finalVerdictStoreType,
  pdfLinkStoreType,
} from "@/types/store.type";
import { create } from "zustand";

export const useFinalVerdict = create<finalVerdictStoreType>((set) => ({
  finalVerdict: null,
  setFinalVerdict: (val: finalVerdictResponseType) =>
    set({ finalVerdict: val }),
}));

export const usePdfLink = create<pdfLinkStoreType>((set) => ({
  pdfLink: null,
  setPdfLink: (val: string) => set({ pdfLink: val }),
}));

// export const mockData = {
//   estimated_automation_percentage: "65-75%",
//   final_verdict: {
//     replaceability_rating_text: "Moderately High",
//     summary_comment:
//       "Kashyap's GitHub shows a history of fairly standard web development projects, with a focus on React and Node.js. While proficient, the projects lack demonstrable uniqueness or deep architectural thinking. The code quality is acceptable, but not exceptional. This profile suggests a developer who can implement features and follow instructions, but might struggle with truly novel problem-solving or designing complex systems. AI tools can readily automate a significant portion of their current tasks, particularly the front-end and API development aspects. Upskilling into more specialized areas like AI/ML or DevOps, or contributing to complex open-source projects, would significantly improve their long-term prospects. Currently, they are at risk of becoming a 'code translator' – a role increasingly vulnerable to automation.",
//   },
// };
