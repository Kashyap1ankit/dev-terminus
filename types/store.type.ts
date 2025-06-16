export interface finalVerdictResponseType {
  estimated_automation_percentage: string;

  final_verdict: {
    replaceability_rating_text: string;
    summary_comment: string;
  };
}

export interface finalVerdictStoreType {
  finalVerdict: finalVerdictResponseType | null;
  setFinalVerdict: (val: finalVerdictResponseType) => void;
}

export interface pdfLinkStoreType {
  pdfLink: string | null;
  setPdfLink: (val: string) => void;
}

export interface resumeContextType {
  resumeContext: string | null;
  setResumeContext: (val: string) => void;
}
