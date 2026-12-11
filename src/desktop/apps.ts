import {
  Braces, Building2, Database, LineChart, Mail, PenTool, Rocket, User,
  type LucideIcon,
} from "lucide-react";
import { projects, ventures, researchPapers, identity, aboutParagraphs } from "../data/localized";

/**
 * The workspace chooser doubles as the "build my profile" step: picking a
 * workspace decides which apps land on the desktop, so a recruiter looking for
 * analytics work is not wading through logistics ventures.
 *
 * "everything" is kept as an explicit choice rather than a default, because the
 * whole point of asking is that the visitor self-selects.
 */
export type WorkspaceId = "business" | "data" | "development" | "marketing" | "everything";

export interface Workspace {
  id: WorkspaceId;
  label: string;
  blurb: string;
  icon: LucideIcon;
}

export const workspaces: Workspace[] = [
  { id: "business", label: "Business", blurb: "Ventures, operations and the companies behind them.", icon: Building2 },
  { id: "data", label: "Data", blurb: "Analytics, dashboards, econometrics and research.", icon: LineChart },
  { id: "development", label: "Development", blurb: "Code — models, tools and things that had to run.", icon: Braces },
  { id: "marketing", label: "Marketing", blurb: "Brand, positioning and going to market.", icon: PenTool },
  { id: "everything", label: "Everything", blurb: "No filter. Show me all of it.", icon: Rocket },
];

export interface DesktopApp {
  id: string;
  name: string;
  kind: "project" | "venture" | "research" | "profile";
  icon: LucideIcon;
  gradient: string;
  /** Workspaces this app belongs to. "everything" is implicit. */
  tags: WorkspaceId[];
  meta: string;
  /** Rendered as sequential sections inside the window. */
  /** Heading is optional: continuation paragraphs read better unlabelled. */
  sections: { heading?: string; body: string }[];
  link?: { label: string; href: string };
}

/**
 * Which workspaces each venture belongs to. Kept here rather than pushed into
 * content.ts, so the shared content model is not reshaped to serve one page.
 */
const VENTURE_TAGS: Record<string, WorkspaceId[]> = {
  "PNM Agency": ["business", "marketing"],
  "PNM Group": ["business"],
  NAVI: ["business", "development"],
  Matgarak: ["business", "marketing"],
  Qemto: ["data", "development"],
};

/** Project category maps onto workspace directly, with marketing called out. */
const CATEGORY_TAGS: Record<string, WorkspaceId[]> = {
  analytics: ["data"],
  development: ["development"],
  research: ["data"],
};

const projectApps: DesktopApp[] = projects.map((p) => ({
  id: `project-${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
  name: p.title,
  kind: "project",
  icon: p.icon,
  gradient: p.gradient,
  tags: p.title.toLowerCase().includes("marketing")
    ? [...(CATEGORY_TAGS[p.category] ?? []), "marketing"]
    : (CATEGORY_TAGS[p.category] ?? []),
  meta: `${p.year} · ${p.tools.slice(0, 4).join(" · ")}`,
  sections: [
    { heading: "Overview", body: p.description },
    { heading: "The problem", body: p.caseStudy.problem },
    { heading: "What I did", body: p.caseStudy.approach },
    { heading: "Outcome", body: p.caseStudy.outcome },
  ],
}));

const ventureApps: DesktopApp[] = ventures.map((v) => ({
  id: `venture-${v.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  name: v.name,
  kind: "venture",
  icon: v.icon,
  gradient: v.gradient,
  tags: VENTURE_TAGS[v.name] ?? ["business"],
  meta: v.category,
  sections: [{ heading: "What it is", body: v.description }],
  link: { label: v.displayUrl, href: v.url },
}));

const researchApps: DesktopApp[] = researchPapers.map((r) => ({
  id: `research-${r.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}`,
  name: r.title,
  kind: "research",
  icon: Database,
  gradient: "from-brand-ochre to-brand-garnet",
  tags: ["data"],
  meta: `${r.institution} · ${r.year}`,
  sections: [
    { heading: "Abstract", body: r.abstract },
    { heading: "Question", body: r.question },
    { heading: "Data", body: r.data },
    { heading: "Methods", body: r.methods.join(" · ") },
    {
      heading: "Headline numbers",
      body: r.findings.map((f) => `${f.value} — ${f.label}`).join("  |  "),
    },
    { heading: "Conclusion", body: r.conclusion },
  ],
  link: { label: r.assets[0]?.label ?? "Open the paper", href: r.assets[0]?.href ?? "/" },
}));

const profileApp: DesktopApp = {
  id: "about-zyad",
  name: "About Zyad",
  kind: "profile",
  icon: User,
  gradient: "from-brand-garnet to-brand-ochre",
  tags: ["business", "data", "development", "marketing"],
  meta: identity.title,
  // aboutParagraphs are segment arrays so the main page can accent phrases;
  // the window renders plain prose, so they are flattened back to strings.
  // Only the first paragraph is labelled — there are five of them, and
  // inventing a heading per paragraph produced three sections all called
  // "Background".
  sections: aboutParagraphs.map((segments, i) => ({
    heading: i === 0 ? "Who I am" : undefined,
    body: segments.map((seg) => seg.text).join(""),
  })),
  link: { label: "Full portfolio", href: "/" },
};

const contactApp: DesktopApp = {
  id: "contact",
  name: "Contact",
  kind: "profile",
  icon: Mail,
  gradient: "from-brand-gold to-brand-ochre",
  tags: ["business", "data", "development", "marketing"],
  meta: "Open to roles, projects and collaboration",
  sections: [
    {
      heading: "Get in touch",
      body: `Email ${identity.email} for anything, or ${identity.businessEmail} for business enquiries. I'm open to full-time roles, internships and consulting in data analytics, business intelligence and economics.`,
    },
  ],
  link: { label: "Back to the portfolio", href: "/#contact" },
};

export const allApps: DesktopApp[] = [
  profileApp,
  ...ventureApps,
  ...projectApps,
  ...researchApps,
  contactApp,
];

export function appsFor(workspace: WorkspaceId): DesktopApp[] {
  if (workspace === "everything") return allApps;
  // Profile and contact carry every workspace tag, so they always survive the
  // filter and the desktop is never a wall of case studies with no way in.
  return allApps.filter((a) => a.tags.includes(workspace));
}
