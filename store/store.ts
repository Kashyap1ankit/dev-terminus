import {
  finalVerdictResponseType,
  finalVerdictStoreType,
  pdfLinkStoreType,
  resumeContextType,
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

export const useresumeContext = create<resumeContextType>((set) => ({
  resumeContext: null,
  setResumeContext: (val: string) => set({ resumeContext: val }),
}));
