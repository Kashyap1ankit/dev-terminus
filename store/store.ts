import {
  finalVerdictResponseType,
  finalVerdictStoreType,
} from "@/types/store.type";
import { create } from "zustand";

export const useFinalVerdict = create<finalVerdictStoreType>((set) => ({
  finalVerdict: null,
  setFinalVerdict: (val: finalVerdictResponseType) =>
    set({ finalVerdict: val }),
}));
