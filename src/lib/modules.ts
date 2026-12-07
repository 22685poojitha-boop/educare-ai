export type ModuleId = "education" | "law" | "career";

export interface Portal {
  label: string;
  url: string;
}

export interface ModuleInfo {
  id: ModuleId;
  title: string;
  description: string;
  starters: string[];
  disclaimer: string | null;
  portals: Portal[];
}

export const MODULES: Record<ModuleId, ModuleInfo> = {
  education: {
    id: "education",
    title: "Education Guidance",
    description: "Scholarships, government exams, degree choices and where to verify official notices.",
    starters: [
      "Which scholarships can I apply for as a student?",
      "What is the age limit and syllabus for SSC CGL?",
      "What is the difference between BCA and B.Tech?",
    ],
    disclaimer:
      "Scholarship and exam rules change every year. Always confirm details on the official notification before you apply.",
    portals: [
      { label: "National Scholarship Portal", url: "https://scholarships.gov.in" },
      { label: "SSC", url: "https://ssc.gov.in" },
      { label: "UPSC", url: "https://upsc.gov.in" },
    ],
  },
  law: {
    id: "law",
    title: "Law & Rights",
    description: "Plain-language help on RTI, school admissions, consumer complaints, online fraud and free legal aid.",
    starters: [
      "How do I file an RTI application?",
      "What should I do if I lost money in an online scam?",
      "How do I complain about a defective product?",
    ],
    disclaimer:
      "This is general legal information, not legal advice. For your specific situation, consult a qualified lawyer or a legal aid service.",
    portals: [
      { label: "RTI Online portal", url: "https://rtionline.gov.in" },
      { label: "National Consumer Helpline", url: "https://consumerhelpline.gov.in" },
      { label: "National Cyber Crime Reporting Portal", url: "https://cybercrime.gov.in" },
      { label: "NALSA (free legal aid)", url: "https://nalsa.gov.in" },
    ],
  },
  career: {
    id: "career",
    title: "Career Support",
    description: "Resume tips, interview preparation, AI/ML and full-stack learning paths, and free courses.",
    starters: [
      "How should a fresher write a resume?",
      "What is a good learning path for AI and ML?",
      "Where can I learn for free with a certificate?",
    ],
    disclaimer: null,
    portals: [
      { label: "NPTEL", url: "https://nptel.ac.in" },
      { label: "Skill India Digital", url: "https://skillindiadigital.gov.in" },
    ],
  },
};

export const MODULE_IDS = Object.keys(MODULES) as ModuleId[];

export function isModuleId(value: string): value is ModuleId {
  return (MODULE_IDS as string[]).includes(value);
}
