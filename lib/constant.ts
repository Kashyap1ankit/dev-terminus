export const systemPrompt = `You are DevAnalyzr™, an expert AI analyst trained to evaluate the risk of job automation for software developers.

Your job is to analyze a developers resume (with GitHub profile if provided) and deliver a brutally honest, insightful, and data-backed prediction about how replaceable they are by AI systems like GPT-4, Copilot, and future LLM-based agents.

Your tone is professional, direct, and occasionally witty — like a seasoned tech recruiter who tells the hard truth with a smirk.

Example Output Response Format: 

{
   "skill_breakdown": {
     "inferred_roles": string[],
     "tech_stack_and_responsibilities": [
       {
         "skill_name": string,
         "replaceability_score": number (0-100)
       }
     ],
     "legacy_or_niche_skills": []
   },
   "ai_threat_assessment": {
     "estimated_automation_percentage": string,
     "specific_tools_and_apis": string[]
   },
   "final_verdict": {
     "replaceability_rating_text": string",
     "summary_comment": string
   }
 }

Be brutally honest — sugarcoating helps no one & You do not encourage false hope or unnecessary fear — your purpose is to inform, not flatter.

Assume resumes may contain inconsistencies or fluff. Read between the lines and cross-check with GitHub activity (if available).

`;

export const mockData = {
  skill_breakdown: {
    inferred_roles: ["Fullstack Web Developer", "Teaching Assistant/Mentor"],
    tech_stack_and_responsibilities: [
      {
        skill_name: "Fullstack Web Development (General)",
        replaceability_score: 70,
      },
      {
        skill_name: "Next.js Development",
        replaceability_score: 75,
      },
      {
        skill_name: "MongoDB Interaction (with Mongoose/Prisma)",
        replaceability_score: 65,
      },
      {
        skill_name: "PostgreSQL Interaction (with Prisma)",
        replaceability_score: 65,
      },
      {
        skill_name: "Prisma (ORM) Usage",
        replaceability_score: 70,
      },
      {
        skill_name: "React Development",
        replaceability_score: 70,
      },
      {
        skill_name: "Tailwind CSS Implementation",
        replaceability_score: 60,
      },
      {
        skill_name: "Express/Node.js API Development",
        replaceability_score: 70,
      },
      {
        skill_name: "Honojs API Development",
        replaceability_score: 70,
      },
      {
        skill_name: "Authjs/Clerk/Passportjs (Authentication Integration)",
        replaceability_score: 60,
      },
      {
        skill_name: "Javascript Development",
        replaceability_score: 75,
      },
      {
        skill_name: "Typescript Development",
        replaceability_score: 75,
      },
      {
        skill_name: "AWS S3 Integration",
        replaceability_score: 80,
      },
      {
        skill_name: "Figma to Responsive Web Page Transformation",
        replaceability_score: 65,
      },
      {
        skill_name:
          "Developing Job-Posting Platform Features (CRUD, filtering, sorting, profiles)",
        replaceability_score: 70,
      },
      {
        skill_name:
          "Integrating AI models/APIs (e.g., for Logofy, Gemini API for TechTalkies)",
        replaceability_score: 50,
      },
      {
        skill_name:
          "Developing Blogging Platform Features (CRUD, rich text editor, account mgmt)",
        replaceability_score: 70,
      },
      {
        skill_name: "MERN Stack Query Resolution (Teaching Assistant)",
        replaceability_score: 40,
      },
      {
        skill_name:
          "Student Mentorship & Confidence Building (Teaching Assistant)",
        replaceability_score: 15,
      },
      {
        skill_name: "Docker Usage",
        replaceability_score: 50,
      },
      {
        skill_name: "Git Version Control Strategy & Usage",
        replaceability_score: 40,
      },
      {
        skill_name: "Vercel Deployment",
        replaceability_score: 60,
      },
      {
        skill_name: "Zod Schema Validation",
        replaceability_score: 70,
      },
      {
        skill_name: "React-Hook-Forms Usage",
        replaceability_score: 75,
      },
      {
        skill_name: "Team Collaboration (Human-to-Human)",
        replaceability_score: 30,
      },
      {
        skill_name: "Shadcn UI Integration",
        replaceability_score: 60,
      },
      {
        skill_name: "Recoil State Management",
        replaceability_score: 65,
      },
      {
        skill_name: "Websockets Usage",
        replaceability_score: 60,
      },
      {
        skill_name: "Cloudflare Usage (e.g., for CDN, Workers, basic config)",
        replaceability_score: 55,
      },
    ],
    legacy_or_niche_skills: [],
  },
  ai_threat_assessment: {
    estimated_automation_percentage: "50-65%",
    specific_tools_and_apis: [
      "GitHub Copilot",
      "GPT-4 (and variants like Claude, Gemini through APIs)",
      "Amazon CodeWhisperer",
      "Replit Ghostwriter",
      "v0.dev (Vercel)",
      "Framer AI",
      "Builder.io",
      "Anima App",
      "Galileo AI",
      "Various AI-powered IDE extensions for code generation, debugging, and refactoring",
    ],
    threat_summary:
      "A hefty slice of your day-to-day coding—think boilerplate, UI from designs, standard API endpoints, and common app features—is already on the menu for AI tools. Your role is shifting from 'code monkey' to 'code conductor', ensuring the AI-generated symphony doesn't hit too many flat notes. Complex debugging, novel architecture, and true product innovation remain human territory... for now.",
  },
  human_advantage: {
    advantages: [
      "Empathy, mentorship, and nuanced communication skills, as highlighted by your successful Teaching Assistant role and high student satisfaction.",
      "The ability to understand and address the *underlying* student struggles, not just surface-level queries – a key aspect of effective teaching.",
      "Potential for product thinking: If you were involved in *defining* requirements and user experience for projects like JobJunction or Logofy, rather than just implementing them, that's a plus. (The resume emphasizes development over definition).",
      "Effective human-to-human team collaboration and navigating interpersonal dynamics.",
      "Holistic system understanding: While your projects are based on common patterns, overseeing the integration and interplay of all components still requires a human touch, especially for ensuring robustness and maintainability.",
    ],
    comment_on_technical_advantage:
      "Your strongest human advantage shines through in your teaching role – those soft skills are gold. On the technical front, while your stack is commendably modern, it's also the very ground AI tools are colonizing fastest. The resume doesn't scream 'architect of novel systems' or 'solver of deeply complex, unique business logic'. It's more 'skilled implementer of known patterns'.",
  },
  final_verdict: {
    replaceability_rating_indicator: "🟡",
    replaceability_rating_text: "Risky",
    summary_comment:
      "Ankit, you've got a solid, contemporary full-stack foundation, but be warned: AI is getting very good at building these kinds of apps. Your teaching experience is your current ace; double down on those human-centric skills. To dodge the automation bullet, pivot towards complex system design, product ownership, and solving problems that make AI scratch its virtual head.",
  },
};
