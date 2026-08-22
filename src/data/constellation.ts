import { projects, type Project } from "./localized";

/**
 * Skill nodes for the constellation.
 *
 * Projects list concrete tools ("PyTorch", "LightGBM", "2SLS"), which are too
 * granular to make a readable graph — most would connect to exactly one
 * project. Each node therefore declares the tool strings it absorbs, so
 * "Machine Learning" lights up every project that used any of its libraries.
 *
 * Matching is on the tool list only. A project is never attached to a skill by
 * hand, so the graph cannot drift from what the case studies actually claim.
 */
export interface SkillNode {
  id: string;
  label: string;
  /** Tool strings, matched case-insensitively against Project.tools. */
  matches: string[];
}

export const skillNodes: SkillNode[] = [
  { id: "python", label: "Python", matches: ["Python", "PyTorch", "LSTM", "NLTK", "Transformers", "LightGBM", "CodeCarbon"] },
  { id: "ml", label: "Machine Learning", matches: ["PyTorch", "Transformers", "LightGBM", "LSTM", "NLP"] },
  { id: "nlp", label: "NLP", matches: ["NLP", "NLTK", "Transformers"] },
  { id: "powerbi", label: "Power BI", matches: ["Power BI", "DAX"] },
  { id: "bi", label: "Business Intelligence", matches: ["Business Intelligence", "Power BI", "DAX", "ERP"] },
  { id: "dataviz", label: "Data Visualisation", matches: ["Data Visualization", "Power BI"] },
  { id: "sql", label: "SQL & Databases", matches: ["SQL", "Database"] },
  { id: "econometrics", label: "Econometrics", matches: ["Econometrics", "Panel Data", "2SLS", "Descriptive Statistics"] },
  { id: "stata", label: "STATA", matches: ["STATA"] },
  { id: "finance", label: "Finance", matches: ["Financial Analysis", "Finance", "Financial Analytics", "ERP"] },
  { id: "marketing", label: "Marketing", matches: ["Market Research", "Segmentation", "Positioning", "Strategy"] },
  { id: "cpp", label: "C++", matches: ["C++", "OOP", "Game Development"] },
];

const norm = (s: string) => s.toLowerCase().trim();

/** Projects whose tool list intersects the node's match list. */
export function projectsForSkill(node: SkillNode): Project[] {
  const wanted = new Set(node.matches.map(norm));
  return projects.filter((p) => p.tools.some((t) => wanted.has(norm(t))));
}

/** Skill nodes attached to a given project. */
export function skillsForProject(project: Project): SkillNode[] {
  const have = new Set(project.tools.map(norm));
  return skillNodes.filter((n) => n.matches.some((m) => have.has(norm(m))));
}

/** Nodes with no project attached would render as dead stars — drop them. */
export const liveSkillNodes = skillNodes.filter((n) => projectsForSkill(n).length > 0);
