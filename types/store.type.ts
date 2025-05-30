export interface finalVerdictResponseType {
  skill_breakdown: {
    inferred_roles: string[];
    tech_stack_and_responsibilities: [
      {
        skill_name: string;
        replaceability_score: number;
      }
    ];
    legacy_or_niche_skills: [];
  };
  ai_threat_assessment: {
    estimated_automation_percentage: string;
    specific_tools_and_apis: string[];
  };
  final_verdict: {
    replaceability_rating_text: string;
    summary_comment: string;
  };
}

export interface finalVerdictStoreType {
  finalVerdict: finalVerdictResponseType | null;
  setFinalVerdict: (val: finalVerdictResponseType) => void;
}
