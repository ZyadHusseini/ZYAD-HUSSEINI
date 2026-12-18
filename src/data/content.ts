import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Award,
  BarChart3,
  Braces,
  BrainCircuit,
  Briefcase,
  CandlestickChart,
  Cloud,
  Code2,
  Database,
  Facebook,
  FileCheck,
  FileSpreadsheet,
  FileText,
  FileType,
  Gamepad2,
  GraduationCap,
  Instagram,
  Languages,
  LayoutDashboard,
  Leaf,
  LineChart,
  Megaphone,
  Package,
  PenTool,
  Scale,
  Sheet,
  ShieldCheck,
  Sigma,
  Sparkles,
  Store,
  Terminal,
  Trophy,
  Truck,
  Wallet,
  Workflow,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Identity                                                            */
/* ------------------------------------------------------------------ */

export const identity = {
  name: "Zyad Husseini",
  firstName: "Zyad",
  lastName: "Husseini",
  monogram: "ZH",
  title: "Data Analyst & Economist",
  location: "France / Egypt",
  email: "zyadmhrhusseini@aucegypt.edu",
  /** Company-domain address published on the Linktree. */
  businessEmail: "zmr@pnmico.com",
  phones: ["+20 155 545 5607"],
  // www + trailing slash to match the sameAs value in index.html's JSON-LD
  // exactly and skip LinkedIn's redirect from the bare-domain form.
  linkedin: "https://www.linkedin.com/in/zyadmhr/",
  github: "https://github.com/ZyadHusseini",
  linktree: "https://linktr.ee/zyadmhrhusseini",
  /** Permanent researcher identifier. The strongest external anchor the site
   *  has: an authority record that confirms the identity rather than asserting
   *  it, and the hub every DOI below is attached to. */
  orcid: "https://orcid.org/0009-0006-5937-480X",
  orcidId: "0009-0006-5937-480X",
  /** Public Scholar profile. Verified against the aucegypt.edu address. */
  scholar: "https://scholar.google.com/citations?user=xJnNrJcAAAAJ",
  zenodo: "https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A%220009-0006-5937-480X%22",
  instagram: "https://www.instagram.com/Electro_zyad",
  /** Single published contact number. wa.me needs full international
   *  format with no plus sign or spaces. */
  whatsapp: "https://wa.me/201555455607",
  whatsappDisplay: "+20 155 545 5607",
  /** Swap this file for a square headshot >=1200x1200, then re-run
   *  `python3 scripts/make-og-image.py` to rebuild the social card. */
  photo: "/assets/zyad-husseini.jpg",
  openTo: "Full-time, Internships & Consulting",
  heroSub:
    "Transforming complex data into actionable insights. MSc Data Analytics student at Kedge Business School with a passion for economics and business intelligence.",
  cvEnglish: "/assets/Zyad_Husseini_CV_English.pdf",
  cvFrench: "/assets/Zyad_Husseini_CV_French.pdf",
} as const;

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export type Accent = "indigo" | "cyan" | "purple" | "emerald";

export interface TextSegment {
  text: string;
  accent?: Accent;
}

/** Paragraphs as segments so components can highlight key phrases. */
export const aboutParagraphs: TextSegment[][] = [
  [
    { text: "I'm Zyad Husseini, an aspiring " },
    { text: "data analyst and economist", accent: "indigo" },
    { text: " currently pursuing my " },
    { text: "Master of Science in Data Analytics", accent: "cyan" },
    { text: " at Kedge Business School in France." },
  ],
  [
    { text: "With a strong foundation in " },
    { text: "economics", accent: "purple" },
    { text: " from The American University in Cairo, complemented by minors in " },
    { text: "Business Administration and Computer Science", accent: "cyan" },
    { text: ", I bring a unique blend of analytical thinking and technical expertise." },
  ],
  [
    { text: "I'm passionate about leveraging data to " },
    { text: "drive business decisions", accent: "indigo" },
    { text: " and solve complex problems. My experience spans " },
    { text: "data analytics, business intelligence, investment analysis", accent: "cyan" },
    { text: ", and AI product development." },
  ],
  [
    { text: "Outside of work, I'm a former " },
    { text: "professional basketball player", accent: "emerald" },
    { text: " with 6 years of competitive experience — discipline, teamwork, and the drive to excel under pressure." },
  ],
  // Romanising an Arabic name has no single correct answer, so people who know
  // him genuinely do type it three different ways. Stated once, in his own
  // voice, as a fact about the name rather than a list of keywords — and every
  // form here is also in the Person schema's alternateName, which Google
  // requires to be visible on the page.
  [
    { text: "One practical note: my name gets written a few different ways — " },
    { text: "Ziad", accent: "cyan" },
    { text: ", " },
    { text: "Zeyad", accent: "cyan" },
    { text: " or " },
    { text: "Ziyad Husseini", accent: "cyan" },
    { text: ". They're all me." },
  ],
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Written so each answer stands alone: an assistant quoting any single one
 * should be correct without the surrounding page. Deliberately varied in
 * phrasing — ten answers all opening "Zyad Husseini is…" is the pattern
 * Google's spam guidance calls keyword stuffing.
 */
export const faqs: FaqItem[] = [
  {
    question: "Who is Zyad Husseini?",
    answer:
      "Zyad Husseini is an Egyptian data analyst, economist and entrepreneur working between France and Egypt. He is studying for an MSc in Data Analytics for Business at Kedge Business School, having graduated from The American University in Cairo in 2025 with a BA in Econometrics and Quantitative Economics and minors in Business Administration and Computer Science. His work spans business intelligence, econometrics, investment analysis and AI product development.",
  },
  {
    question: "What does Zyad Husseini do?",
    answer:
      "He turns business data into decisions — building Power BI dashboards and data models, running econometric analysis, and developing AI products. He is CEO of PNM Agency, a data analyst at Pack 'N' Move Logistics Egypt, and co-founder of Matgarak and founder of NAVI. Earlier roles covered AI automation at bub AI, AI product development at Brayn Solutions, investment analysis at Media Trade and business intelligence at EFG Holding.",
  },
  {
    question: "Where did he study?",
    answer:
      "He is studying for an MSc in Data Analytics for Business at Kedge Business School in France, expected 2027. Before that he read Econometrics and Quantitative Economics at The American University in Cairo (AUC), graduating in 2025 with minors in Business Administration and Computer Science and a place on the Dean's List. He completed an American and International Baccalaureate at MASE in Egypt in 2020.",
  },
  {
    question: "What is his research about?",
    answer:
      "His MSc thesis, \"Predicting In-Game Spending Behaviour Using Machine Learning: An Economic and Behavioural Analysis\", tests whether player behaviour predicts microtransaction spending in free-to-play games. Across five datasets covering 50,000+ players, thirteen classifiers performed no better than chance — while the same pipeline reached 0.95 AUC on genuine game-level data, showing the signal was missing from the data rather than from the phenomenon.",
  },
  {
    question: "What did his econometrics paper find?",
    answer:
      "Studying World Bank data across seven countries from 1990 to 2023, he found that a rising renewable share of energy consumption was associated with slower short-run growth — a one-unit rise in the renewable share corresponded to a 1.44 percentage point fall in GDP per capita growth under two-stage least squares. The reading is not to slow decarbonisation but to sequence it.",
  },
  {
    question: "What was the L'Oréal project?",
    answer:
      "A L'Oréal hackathon on classifying skin conditions from beauty product descriptions, judged on carbon cost and model size as well as accuracy. Working in a five-person team, the lightweight pipeline held roughly 93% of a fine-tuned Longformer's micro-F1 while emitting about 2,000 times less CO₂. The team presented the work at L'Oréal's Paris headquarters.",
  },
  {
    question: "What ventures is he involved in?",
    answer:
      "He builds several ventures alongside his analytics work: PNM Agency, a digital agency; PNM Group, a logistics and holding company; NAVI, a student operating system; Matgarak, which helps teams launch digital products; and Qemto, machine-learning forecasting for the Egyptian Exchange.",
  },
  {
    question: "What tools and languages does he work in?",
    answer:
      "Power BI and DAX, Python, SQL, STATA, R, C++ and the Microsoft Office suite, with econometrics and machine learning underpinning the analysis. He works in English and Arabic at native level and French at professional working level.",
  },
  {
    question: "Is Zyad Husseini available for hire?",
    answer:
      "Yes — he is open to full-time roles, internships and consulting in data analytics, business intelligence and economics, and is completing his MSc at Kedge Business School. Email is the fastest route: zyadmhrhusseini@aucegypt.edu, or zmr@pnmico.com for business enquiries.",
  },
  {
    question: "Where can I find his CV and portfolio?",
    answer:
      "This site is the portfolio — projects, research and roles in one place, kept current. The CV is downloadable in English and French from the CV section, and either version serves as a résumé for applications. Both research papers are hosted here in full too, so there is nothing extra to request by email.",
  },
  {
    question: "Does he compete in esports?",
    answer:
      "Yes — he plays Tekken under the tag ELECTRO_SMG, maining Victor in the Tekken Egyptian League on the Tekken World Tour's Middle East and Africa circuit. A 7th-place finish at a Tekken Dojo event qualified him for the next tournament in the series. It follows six years as a professional basketball player, and the site hosts a broadcast match with commentary alongside footage from the venue.",
  },
  {
    question: "Is his name spelled other ways?",
    answer:
      "It is. Romanising an Arabic name has no single standard, so Zyad Husseini is also written Ziad Husseini, Zeyad Husseini and Ziyad Husseini. Academic work is filed under his full name, Zyad Mohamed Mahmoud Reda Husseini. They all refer to the same person — the data analyst and economist behind zyadhusseini.com.",
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 10, suffix: "+", label: "Projects Completed" },
  { value: 5, suffix: "+", label: "Companies Worked" },
  { value: 3, suffix: "", label: "Languages Spoken" },
];

export interface SkillItem {
  name: string;
  category: string;
  icon: LucideIcon;
  /** tailwind gradient classes used on hover accents */
  gradient: string;
  /** 0–100, used by the skill constellation visualization */
  level: number;
}

export const skills: SkillItem[] = [
  { name: "Power BI", category: "Analytics", icon: BarChart3, gradient: "from-brand-ochre-soft to-brand-clay", level: 95 },
  { name: "DAX", category: "Analytics", icon: Sigma, gradient: "from-brand-ochre to-brand-clay", level: 88 },
  { name: "Python", category: "Programming", icon: Code2, gradient: "from-brand-indigo to-brand-ochre", level: 90 },
  { name: "STATA", category: "Statistics", icon: LineChart, gradient: "from-brand-gold to-brand-ochre", level: 85 },
  { name: "R", category: "Statistics", icon: Activity, gradient: "from-brand-indigo to-brand-gold", level: 78 },
  { name: "C++", category: "Programming", icon: Braces, gradient: "from-brand-garnet to-brand-garnet-soft", level: 75 },
  { name: "MS Office", category: "Tools", icon: FileSpreadsheet, gradient: "from-brand-gold to-brand-ochre", level: 96 },
  { name: "SQL", category: "Database", icon: Database, gradient: "from-brand-clay to-brand-garnet", level: 86 },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type JobType = "Full-time" | "Part-time" | "Internship";

export interface Job {
  role: string;
  company: string;
  period: string;
  type: JobType;
  description: string;
  tags: string[];
}

export const mainExperience: Job[] = [
  {
    role: "Chief Executive Officer",
    company: "PNM Agency",
    period: "Jun 2026 – Present",
    type: "Full-time",
    description: "Leading the agency across creative direction, content, media buying and full campaign management.",
    tags: ["Leadership", "Marketing Strategy", "Client Relations"],
  },
  {
    role: "Data Analyst",
    company: "Pack 'N' Move Logistics Egypt",
    period: "Apr 2026 – Present",
    type: "Full-time",
    description: "Analytics across air, sea and land freight operations for the logistics group.",
    tags: ["Data Analysis", "Logistics", "Power BI"],
  },
  {
    role: "Co-Founder",
    company: "Matgarak",
    period: "Jan 2026 – Present",
    type: "Full-time",
    description:
      "Co-founded an e-commerce platform letting businesses launch online stores, manage orders, connect shipping and take payments in one place. Launched publicly in 2026.",
    tags: ["E-commerce", "Product", "Startup"],
  },
  {
    role: "Founder",
    company: "NAVI",
    period: "Nov 2025 – Present",
    type: "Full-time",
    description: "Founded a student operating system bringing courses, notes, schedules and AI tools together.",
    tags: ["Ed-Tech", "Product", "AI"],
  },
  {
    role: "Interim Chief Marketing Officer",
    company: "RESET EGY",
    period: "Mar 2026 – May 2026",
    type: "Full-time",
    description: "Led marketing during an interim engagement.",
    tags: ["Marketing Strategy", "Leadership"],
  },
  {
    role: "Business Development Associate",
    company: "Pathway Commercial Finance Ltd",
    period: "Jan 2026 – Mar 2026",
    type: "Full-time",
    description: "Business development for a commercial finance firm in Scotland, United Kingdom.",
    tags: ["Business Development", "Commercial Finance", "Market Analysis"],
  },
  {
    role: "AI Product Development & Marketing",
    company: "Brayn Solutions",
    period: "Dec 2025 – Mar 2026",
    type: "Full-time",
    description:
      "Built AI-powered products and client websites, and worked as Marketing Specialist across the same period.",
    tags: ["AI/ML", "Web Development", "Marketing"],
  },
  {
    role: "AI Automation Specialist",
    company: "bub AI",
    period: "Oct 2025 – Mar 2026",
    type: "Full-time",
    description:
      "Ran customer outreach campaigns while optimising AI prompts and workflows for engagement and retention.",
    tags: ["AI Automation", "Workflow Design", "Prompt Engineering"],
  },
];

export interface PreviousJob {
  role: string;
  company: string;
  period: string;
  type: JobType;
  icon: LucideIcon;
}

export const previousExperience: PreviousJob[] = [
  { role: "Investment Analyst", company: "Media Trade for Import & Agencies", period: "Dec 2025 – Mar 2026", type: "Part-time", icon: CandlestickChart },
  { role: "Business Intelligence Analyst", company: "EFG Holding", period: "Aug 2025", type: "Internship", icon: BarChart3 },
  { role: "EPMO & Financial Analyst", company: "Arcorp", period: "Feb – Jun 2025", type: "Full-time", icon: Workflow },
  { role: "Business Intelligence Analyst", company: "London Cab Egypt", period: "Nov 2024 – Mar 2025", type: "Part-time", icon: LayoutDashboard },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectCategory = "analytics" | "development" | "research";

export interface CaseStudy {
  problem: string;
  approach: string;
  outcome: string;
}

export interface Project {
  title: string;
  category: ProjectCategory;
  year: string;
  description: string;
  tools: string[];
  icon: LucideIcon;
  gradient: string;
  caseStudy: CaseStudy;
}

export const projectFilters = [
  { id: "all", label: "All Projects" },
  { id: "analytics", label: "Analytics" },
  { id: "development", label: "Development" },
  { id: "research", label: "Research" },
  { id: "decisions", label: "Decisions" },
  { id: "esports", label: "Esports" },
] as const;

export const projects: Project[] = [
  {
    title: "L'Oréal Hackathon — Sustainable Skin-Condition Classification",
    category: "analytics",
    year: "2026",
    description:
      "Multi-label NLP model classifying skin conditions from beauty product descriptions, judged on carbon cost as well as accuracy. Presented at L'Oréal HQ in Paris.",
    tools: ["Python", "PyTorch", "Transformers", "LightGBM", "CodeCarbon"],
    icon: Sparkles,
    gradient: "from-brand-clay to-brand-garnet",
    caseStudy: {
      problem:
        "L'Oréal set a hackathon with an unusual scoring rule: classify skin conditions from beauty product descriptions, but be judged on model size and CO₂ emissions alongside F1. Chasing accuracy alone would lose. The data made it harder — 6,240 LLM-labelled products, dozens of binary labels at once, and severe class imbalance where some labels appeared only a handful of times.",
      approach:
        "Rather than treat every label the same, I split them by how much signal the text actually carried: 'strong' labels stated in the copy (acne, wrinkles, eye contour, SPF) versus 'weak' inferred ones (age bracket, gender, sensitivity). Each got its own model. Then I benchmarked a lightweight TF-IDF and LightGBM pipeline against sentence-transformer embeddings and a fine-tuned Longformer, tuning per-label decision thresholds and instrumenting every run with CodeCarbon so the carbon cost was measured, not estimated.",
      outcome:
        "The Longformer scored highest at 0.688 micro-F1, but took 3.5 hours on a Tesla T4 and emitted 113.8 g of CO₂. The lightweight pipeline reached 0.638 micro-F1 — about 93% of the performance — for 0.05 g, roughly 2,000× less carbon. On strong labels alone it hit 0.77 F1. That trade-off was the argument we took to L'Oréal's Paris headquarters: for production deployment, near-parity at a thousandth of the footprint is the better engineering decision. Built with a five-person team.",
    },
  },
  {
    title: "LSTM Product Classifier",
    category: "development",
    year: "2026",
    description:
      "PyTorch LSTM classifying e-commerce products from their page text — tokenisation and embeddings through to inference on unseen listings.",
    tools: ["PyTorch", "LSTM", "NLTK", "NLP"],
    icon: Braces,
    gradient: "from-brand-garnet to-brand-clay",
    caseStudy: {
      problem:
        "Product pages are messy free text — title and description mixing marketing language with specifications — and the task was to infer a product's category from that text alone, without any structured fields to lean on.",
      approach:
        "Built the pipeline end to end in PyTorch: cleaning and tokenising the corpus, constructing the vocabulary, padding sequences, and defining an LSTM classifier with an embedding layer and dropout. Trained with Adam, checkpointing on validation performance, then reloaded the best checkpoint for evaluation and wrote a prediction function to run it against product text it had never seen.",
      outcome:
        "A working text classifier and a concrete grasp of how recurrent architectures handle variable-length language — the sequence-modelling groundwork that fed directly into the transformer work on the L'Oréal hackathon.",
    },
  },
  {
    title: "Renewable Energy & Economic Growth",
    category: "research",
    year: "2025",
    description:
      "Econometrics research paper testing whether a rising renewable energy share accelerates GDP per capita growth.",
    tools: ["Econometrics", "STATA", "Panel Data", "2SLS"],
    icon: Leaf,
    gradient: "from-brand-gold to-brand-ochre",
    caseStudy: {
      problem:
        "Clean energy is widely assumed to be good for growth, but the empirical literature disagrees on whether that holds in the short run — and the answer shapes how aggressively a country should sequence its energy transition.",
      approach:
        "Built a World Bank WDI panel of 7 countries over 1990–2023 (238 observations) in Stata and worked through the full diagnostic chain: OLS, a White test for heteroskedasticity, robust OLS, maximum likelihood, fixed effects with year dummies, then 2SLS instrumenting renewable consumption with its own lag to address endogeneity, with Newey–West for autocorrelation and a Hausman test to choose between fixed and random effects.",
      outcome:
        "Renewable energy consumption was consistently associated with slower short-run growth — under 2SLS, a one-unit rise in the renewable share cut GDP per capita growth by 1.44 percentage points (p = 0.029). Gross capital formation stayed positive and highly significant. The paper, Stata do-file and dataset are all published on this site.",
    },
  },
  {
    title: "Nasdaq 100 Analysis",
    category: "analytics",
    year: "2025",
    description:
      "Sector-by-sector descriptive statistics across all 100 Nasdaq constituents. Three-person team project.",
    tools: ["Descriptive Statistics", "Financial Analysis", "Excel"],
    icon: CandlestickChart,
    gradient: "from-brand-ochre to-brand-clay",
    caseStudy: {
      problem:
        "The Nasdaq 100 is dominated by a handful of mega-caps, so index-level headlines say little about what is actually happening underneath. Comparing individual stocks against the index needs structured, like-for-like statistics.",
      approach:
        "Built a per-ticker dataset covering all 100 constituents and organised the analysis by sector — information technology, consumer services and discretionary, staples, health care, industrials, utilities, energy and financial services — so each sector's risk and return characteristics could be compared on the same basis.",
      outcome:
        "A sector-structured read on where the index's performance and volatility actually come from. Submitted for ECON 404101 at The American University in Cairo under Dr. Mohamed Bouaddi, co-authored with two classmates.",
    },
  },
  {
    title: "Job Application Tracker",
    category: "development",
    year: "2025",
    description: "System to manage and monitor job-search progress.",
    tools: ["Python", "Database", "Automation"],
    icon: Briefcase,
    gradient: "from-brand-indigo to-brand-ochre",
    caseStudy: {
      problem:
        "An active job search means dozens of applications across companies, stages, and deadlines — spreadsheets get stale and follow-ups slip through.",
      approach:
        "Built a Python application backed by a database to log every application, track its stage, and automate status updates and reminders.",
      outcome:
        "A single always-current view of the pipeline: no missed follow-ups, and useful stats on response rates by role and channel.",
    },
  },
  {
    title: "Python Financial Tracker",
    category: "development",
    year: "2025",
    description: "Personal finance app tracking expenses, income, and goals.",
    tools: ["Python", "Data Visualization", "Finance"],
    icon: Wallet,
    gradient: "from-brand-gold to-brand-ochre-soft",
    caseStudy: {
      problem:
        "Managing personal finances across two countries and currencies — without a clear picture of where money actually goes, budgeting is guesswork.",
      approach:
        "Developed a Python app that records income and expenses, categorizes transactions, tracks progress against savings goals, and renders the data as clear visualizations.",
      outcome:
        "A working personal-finance dashboard that turned raw transactions into monthly insights — and a practical exercise in building data products end to end.",
    },
  },
  {
    title: "Power BI Dashboards — EFG Hermes",
    category: "analytics",
    year: "2025",
    description: "Multiple dashboards for financial data visualization built during the internship.",
    tools: ["Power BI", "DAX", "Financial Analytics"],
    icon: BarChart3,
    gradient: "from-brand-ochre-soft to-brand-clay",
    caseStudy: {
      problem:
        "Financial teams at EFG Hermes needed complex datasets turned into visuals that analysts and decision-makers could actually read at a glance.",
      approach:
        "Designed and built multiple unique Power BI dashboards during my internship — modeling the data, writing DAX measures, and iterating layouts with the team's feedback.",
      outcome:
        "A set of production dashboards used for financial data visualization inside one of MENA's leading investment banks.",
    },
  },
  {
    title: "ERP Cash Flow Integration",
    category: "analytics",
    year: "2025",
    description: "Cash-flow statement connected to an ERP system in Power BI for AR CORP.",
    tools: ["Power BI", "ERP", "Business Intelligence"],
    icon: Workflow,
    gradient: "from-brand-garnet to-brand-ochre",
    caseStudy: {
      problem:
        "AR CORP's cash-flow reporting was manual and disconnected from the ERP system — slow to produce and out of date by the time it was read.",
      approach:
        "Connected Power BI directly to the ERP data source and rebuilt the cash-flow statement as a live report, mapping ERP fields to statement lines.",
      outcome:
        "An always-current cash-flow view that removed the manual reporting cycle and gave management a live handle on liquidity.",
    },
  },
  {
    title: "Elevate — Marketing Plan",
    category: "research",
    year: "2025",
    description:
      "Full marketing plan and progress report for the Elevate brand. Six-person team project.",
    tools: ["Market Research", "Segmentation", "Positioning", "Strategy"],
    icon: Megaphone,
    gradient: "from-brand-clay to-brand-garnet",
    caseStudy: {
      problem:
        "Elevate needed a marketing plan grounded in evidence rather than instinct — who the customer actually is, where the brand sits against competitors, and which moves deserve budget first.",
      approach:
        "Worked as part of a six-person team on structured market research covering competitors, segments and positioning, then synthesised it into a written plan with prioritised recommendations.",
      outcome:
        "A complete marketing plan and progress report submitted for MKTG 2101 at The American University in Cairo under Dr. Hend Abou Ghaly.",
    },
  },
  {
    title: "C++ Game Development",
    category: "development",
    year: "2022",
    description: "Fully functional game demonstrating OOP skills.",
    tools: ["C++", "Game Development", "OOP"],
    icon: Gamepad2,
    gradient: "from-brand-garnet-soft to-brand-garnet",
    caseStudy: {
      problem:
        "Object-oriented programming concepts only stick when you build something real with them — a game is the classic stress test.",
      approach:
        "Designed and coded a fully functional game in C++ from scratch, structuring it around classes, inheritance, and clean separation of game logic, state, and rendering.",
      outcome:
        "A playable, complete game — and a solid grasp of OOP fundamentals that carried into every later programming project.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Ventures                                                            */
/* ------------------------------------------------------------------ */

export interface VentureSocial {
  label: string;
  url: string;
  icon: LucideIcon;
}

export interface Venture {
  name: string;
  category: string;
  description: string;
  url: string;
  displayUrl: string;
  icon: LucideIcon;
  gradient: string;
  socials?: VentureSocial[];
}

export const venturesIntro =
  "Data analyst and entrepreneur building digital products, brands, and businesses across tech, marketing, and logistics. CEO of PNM Agency; co-founder of Matgarak and founder of NAVI.";

export const ventures: Venture[] = [
  {
    name: "PNM Agency",
    category: "Digital Agency",
    description: "Digital agency crafting brands, websites and marketing for clients across the region. Zyad is its CEO.",
    // Canonical host is www (the apex 301s here) — link straight to it.
    url: "https://www.pnmagency.com",
    displayUrl: "pnmagency.com",
    icon: PenTool,
    gradient: "from-brand-garnet to-brand-garnet",
    socials: [
      { label: "PNM Agency on Instagram", url: "https://www.instagram.com/pnmagency1/", icon: Instagram },
    ],
  },
  {
    name: "PNM Group",
    category: "Logistics & Holding",
    description: "Moving and logistics group serving Egypt and the Gulf — the family of Pack N Move brands.",
    // Canonical host is www (the apex 301s here) — link straight to it.
    url: "https://www.pnmholding.com",
    displayUrl: "pnmholding.com",
    icon: Truck,
    gradient: "from-brand-ochre-soft to-brand-clay",
    socials: [
      { label: "Pack N Move on Instagram", url: "https://www.instagram.com/packandmove", icon: Instagram },
      { label: "Pack N Move on Facebook", url: "https://www.facebook.com/packandmove", icon: Facebook },
    ],
  },
  {
    name: "NAVI",
    category: "Ed-Tech",
    description: "Your student operating system — courses, notes, schedules, study groups, and AI tools in one command center.",
    url: "https://navi.geo-ed.tech/landing",
    displayUrl: "navi.geo-ed.tech",
    icon: GraduationCap,
    gradient: "from-brand-indigo to-brand-ochre",
  },
  {
    name: "Matgarak",
    category: "Digital Products",
    description: "E-commerce platform he co-founded: launch a store, manage orders, connect shipping and take payments in one place.",
    url: "https://matgarak.com",
    displayUrl: "matgarak.com",
    icon: Store,
    gradient: "from-brand-gold to-brand-ochre",
  },
  {
    name: "Qemto",
    category: "AI & Markets",
    description: "Machine-learning market forecasting for the Egyptian Exchange — signals, forecasts, and live scores.",
    url: "https://kemto-egx.vercel.app",
    displayUrl: "kemto-egx.vercel.app",
    icon: BrainCircuit,
    gradient: "from-brand-indigo to-brand-ochre",
  },
];

/* ------------------------------------------------------------------ */
/* Esports                                                             */
/* ------------------------------------------------------------------ */

export interface EsportsClip {
  /** Used as the VideoObject name — keep it descriptive, it is what shows in video search. */
  title: string;
  description: string;
  src: string;
  poster: string;
  /** Intrinsic dimensions: the two handheld clips are portrait, the broadcast is landscape. */
  width: number;
  height: number;
  /** Seconds — converted to ISO 8601 for the VideoObject duration. */
  seconds: number;
  featured?: boolean;
}

/**
 * Everything here is either something Zyad stated directly or legible on screen
 * in his own footage (player tag, character, opponent, circuit branding). No
 * placement, entrant count or event title is asserted beyond that.
 */
export const esports: {
  tag: string;
  game: string;
  character: string;
  circuit: string;
  league: string;
  placement: string;
  outcome: string;
  summary: string;
  throughline: string;
  history: string;
  clips: EsportsClip[];
} = {
  tag: "ELECTRO_SMG",
  game: "Tekken 8",
  character: "Victor",
  circuit: "Tekken World Tour — MEA 2026",
  league: "Tekken Egyptian League",
  placement: "7th place",
  outcome: "Qualified for the next tournament in the series.",
  summary:
    "I compete in Tekken under the tag ELECTRO_SMG, playing Victor in the Tekken Egyptian League on the Tekken World Tour's Middle East and Africa circuit. A 7th-place finish at a Tekken Dojo event carried through to the next tournament in the series.",
  /** The same competitive thread as six years of professional basketball. */
  throughline:
    "Fighting games reward the same things basketball did: reading an opponent, adapting mid-set, and staying composed when a match is decided in single frames.",
  /** Competitive gaming predates the Tekken run by a decade. */
  history:
    "Tekken follows twelve years competing in FIFA and Call of Duty with Reading Ravens Esports, where top-three placements were routine.",
  clips: [
    {
      title: "Zyad Husseini (ELECTRO_SMG) vs T-VIRUS — Tekken Egyptian League broadcast",
      description:
        "Broadcast match with live commentary from the Tekken Egyptian League on the Tekken World Tour MEA circuit. ELECTRO_SMG on Victor against T-VIRUS on Dragunov, losers bracket, first to two.",
      src: "/esports/commentary.mp4",
      poster: "/esports/commentary-poster.jpg",
      width: 1280,
      height: 592,
      seconds: 19,
      featured: true,
    },
    {
      title: "Zyad Husseini — Tekken tournament match, first set",
      description:
        "Handheld footage from the venue during a Tekken Dojo tournament, played on PlayStation 5 at the competitor stations.",
      src: "/esports/match-1.mp4",
      poster: "/esports/match-1-poster.jpg",
      width: 406,
      height: 720,
      seconds: 62,
    },
    {
      title: "Zyad Husseini — Tekken tournament match, second set",
      description:
        "Further handheld footage from the same Tekken Dojo tournament run that finished 7th and qualified for the next event.",
      src: "/esports/match-2.mp4",
      poster: "/esports/match-2-poster.jpg",
      width: 406,
      height: 720,
      seconds: 75,
    },
  ] as EsportsClip[],
};

/* ------------------------------------------------------------------ */
/* Companies — slideshow                                               */
/* ------------------------------------------------------------------ */

export type CompanyRelation =
  | "Current role"
  | "Co-founded"
  | "Founded"
  | "Venture"
  | "Previous"
  | "Collaboration";

export interface Company {
  name: string;
  relation: CompanyRelation;
  role: string;
  period: string;
  /** One line on what the work actually was. */
  summary: string;
  highlights: string[];
  url?: string;
  /**
   * Path under /logos. Optional on purpose: only six of the twelve marks were
   * available to source, so the logo strip falls back to a wordmark rather than
   * shipping a gap or an invented asset. Drop a file in and add the path here.
   */
  logo?: string;
  /**
   * Intrinsic pixel dimensions of the file at `logo`. Passed to the <img>'s
   * width/height attributes in LogoMarquee so the browser can reserve the
   * right aspect ratio before the file loads — the rendered size is still
   * set by CSS (a fixed height, width auto), this only stops the layout
   * shift while each logo streams in.
   */
  logoWidth?: number;
  logoHeight?: number;
}

/** Newest and most significant first — this is the order the slideshow plays in. */
export const companies: Company[] = [
  {
    name: "PNM Agency",
    relation: "Current role",
    role: "Chief Executive Officer",
    period: "Jun 2026 — present",
    summary:
      "Leads the agency across creative direction, content, media buying and full campaign management.",
    highlights: ["Leadership", "Campaigns", "Brand strategy"],
    url: "https://www.pnmagency.com",
    logo: "/logos/pnm-agency.png",
  },
  {
    name: "Pack 'N' Move Logistics Egypt",
    relation: "Current role",
    role: "Data Analyst",
    period: "Apr 2026 — present",
    summary:
      "Analytics across air, sea and land freight for the logistics group he first joined in 2024.",
    highlights: ["Data analysis", "Logistics", "Power BI"],
    url: "https://www.pnmholding.com",
    logo: "/logos/pack-n-move.png",
  },
  {
    name: "Matgarak",
    relation: "Co-founded",
    role: "Co-Founder",
    period: "Jan 2026 — present",
    summary:
      "E-commerce platform letting businesses launch a store, manage orders, connect shipping and take payments in one place.",
    highlights: ["E-commerce", "Product", "Launched 2026"],
    url: "https://matgarak.com",
  },
  {
    name: "NAVI",
    relation: "Founded",
    role: "Founder",
    period: "Nov 2025 — present",
    summary:
      "A student operating system — courses, notes, schedules, study groups and AI tools in one command centre.",
    highlights: ["Ed-tech", "AI tools", "Product"],
    url: "https://navi.geo-ed.tech/landing",
    logo: "/logos/navi.png",
  },
  {
    name: "L'Oréal",
    relation: "Collaboration",
    role: "Hackathon — Sustainable ML",
    period: "Jan 2026",
    summary:
      "Built a multi-label model classifying skin conditions from product descriptions, judged on carbon cost as well as accuracy, and presented it at L'Oréal's Paris headquarters.",
    highlights: ["6,240 products", "~2,000× less CO₂", "Presented in Paris"],
  },
  {
    name: "RESET EGY",
    relation: "Previous",
    role: "Interim Chief Marketing Officer",
    period: "Mar — May 2026",
    summary: "Led marketing during an interim engagement.",
    highlights: ["Marketing strategy", "Leadership"],
  },
  {
    name: "Pathway Commercial Finance",
    relation: "Previous",
    role: "Business Development Associate",
    period: "Jan — Mar 2026",
    summary: "Business development for a commercial finance firm in Scotland, United Kingdom.",
    highlights: ["Business development", "Commercial finance", "UK"],
  },
  {
    name: "Brayn Solutions",
    relation: "Previous",
    role: "AI Product Development & Marketing",
    period: "Dec 2025 — Mar 2026",
    summary: "Built AI-powered products and client websites, alongside a marketing specialist role.",
    highlights: ["AI/ML", "Web development", "Marketing"],
  },
  {
    name: "bub AI",
    relation: "Previous",
    role: "AI Automation Specialist",
    period: "Oct 2025 — Mar 2026",
    summary:
      "Ran customer outreach campaigns while optimising AI prompts and workflows for engagement and retention.",
    highlights: ["AI automation", "Prompt design", "Outreach"],
  },
  {
    name: "Media Trade",
    relation: "Previous",
    role: "Investment Analyst",
    period: "Dec 2025 — Mar 2026",
    summary: "Analysing investment opportunities and producing the financial reads behind them.",
    highlights: ["Financial analysis", "Investment research", "Risk assessment"],
  },
  {
    name: "EFG Holding",
    relation: "Previous",
    role: "Business Intelligence Analyst",
    period: "Aug 2025",
    summary:
      "Built Power BI dashboards for financial data visualisation inside one of MENA's leading financial groups.",
    highlights: ["Power BI", "DAX", "Financial analytics"],
  },
  {
    name: "Arcorp",
    relation: "Previous",
    role: "EPMO & Financial Analyst",
    period: "Jan — Jun 2025",
    summary:
      "Consolidated subsidiary data into one database for group-wide analysis and connected a cash-flow statement to the ERP system in Power BI.",
    highlights: ["ERP integration", "Power BI", "Forecasting"],
  },
  {
    name: "London Cab Egypt",
    relation: "Previous",
    role: "Business Intelligence Analyst",
    period: "Nov 2024 — Mar 2025",
    summary:
      "Built an interactive Power BI dashboard analysing cab operations — trip patterns, revenue and performance metrics.",
    highlights: ["Power BI", "Freelance", "Operations analytics"],
  },
  {
    name: "Qemto",
    relation: "Venture",
    role: "AI & markets",
    period: "Ongoing",
    summary: "Machine-learning forecasting for the Egyptian Exchange — signals, forecasts and live scores.",
    highlights: ["Machine learning", "EGX", "Forecasting"],
    url: "https://kemto-egx.vercel.app",
  },
];

/* ------------------------------------------------------------------ */
/* Research                                                            */
/* ------------------------------------------------------------------ */

export interface ResearchAsset {
  label: string;
  detail: string;
  href: string;
  icon: LucideIcon;
}

export interface ResearchFinding {
  value: string;
  label: string;
}

export interface ResearchPaper {
  title: string;
  type: string;
  institution: string;
  department: string;
  course: string;
  supervisor: string;
  year: string;
  /** Plain-language summary — also used verbatim in the JSON-LD abstract. */
  abstract: string;
  question: string;
  data: string;
  findings: ResearchFinding[];
  methods: string[];
  conclusion: string;
  assets: ResearchAsset[];
}

export const researchPapers: ResearchPaper[] = [
  {
    title:
      "Predicting In-Game Spending Behaviour Using Machine Learning: An Economic and Behavioural Analysis",
    type: "MSc Thesis",
    institution: "Kedge Business School",
    department: "MSc Data Analytics for Business, Department of Data Analytics",
    course: "Academic year 2025/2026",
    supervisor: "Dr. Tianyuan Zhang",
    year: "2026",
    abstract:
      "Games now earn from microtransactions rather than boxed sales, and spending is extraordinarily concentrated — most players never pay, while a small minority generates almost all revenue. This thesis asks which behaviours predict in-game spending, and how those predictors read against economic and behavioural theories of consumer choice. It pairs an interpretable logistic baseline with a family of machine-learning models, unsupervised segmentation and NLP across five public datasets covering more than 50,000 players and 52,000 games.",
    question:
      "Which player behaviours and engagement patterns best predict in-game spending, and how can these predictors be interpreted using economic and behavioural theories of consumer choice?",
    data: "5 public datasets · 50,000+ players · 52,000+ games · mobile, Steam and Roblox catalogues",
    findings: [
      { value: "0.48–0.52", label: "ROC AUC — all 13 classifiers sat at chance on the public player data" },
      { value: "0.95", label: "ROC AUC — the same pipeline on genuine game-level data" },
      { value: "0.87", label: "Gini of revenue: the top 1% of payers generate 39% of it" },
    ],
    methods: [
      "Logistic regression",
      "13-model benchmark",
      "Random forest",
      "k-means segmentation",
      "NLP",
      "Deep learning",
      "Lorenz / Gini",
      "Cross-validation",
      "Class imbalance",
      "ROC AUC",
    ],
    conclusion:
      "The headline result is a null one, and the thesis treats it as a finding rather than a failure. Engagement and demographic features carried no reliable signal about who spends — yet the structural patterns theory predicts were plainly there: revenue and playtime were both extremely concentrated. A control analysis on two genuine game-level catalogues settles the ambiguity: the identical pipeline reaches 0.95 AUC and recovers the freemium signal from game descriptions alone. The divergence is the argument — the behavioural signal is absent from synthetic and coarse public data, not from the phenomenon, so credible prediction of individual spending requires real player-level telemetry. That conclusion carries directly into the ethics of behaviour-based monetisation.",
    assets: [
      {
        label: "Read the thesis",
        detail: "DOCX · ~18,000 words",
        href: "/research/Zyad-Husseini-MSc-Thesis-Predicting-In-Game-Spending.docx",
        icon: FileType,
      },
      {
        label: "Thesis proposal",
        detail: "PDF",
        href: "/research/Zyad-Husseini-MSc-Thesis-Proposal.pdf",
        icon: FileText,
      },
    ],
  },
  {
    title: "The Impact of Renewable Energy Adoption on Economic Growth",
    type: "Econometrics Research Paper",
    institution: "The American University in Cairo",
    department: "Department of Economics, School of Business",
    course: "ECON 408101",
    supervisor: "Dr. Mina Ayad",
    year: "2025",
    abstract:
      "A panel study of whether raising the renewable share of final energy consumption accelerates GDP per capita growth. Across OLS, robust OLS, maximum likelihood, fixed effects, and instrumental-variable estimation, renewable energy consumption is consistently associated with slower short-run growth — a result that runs against the common assumption that clean energy is straightforwardly growth-positive.",
    question: "Do increases in renewable energy consumption spur economic growth?",
    data: "World Bank World Development Indicators · 7 countries · 1990–2023 · 238 country-year observations",
    findings: [
      { value: "−1.44pp", label: "GDP per capita growth per unit rise in renewable share (2SLS)" },
      { value: "p = 0.029", label: "Significant after instrumenting for endogeneity" },
      { value: "7 × 34", label: "Countries × years of panel data" },
    ],
    methods: [
      "Panel OLS",
      "White test",
      "Robust OLS",
      "Maximum Likelihood",
      "Fixed effects",
      "2SLS / IV",
      "Cragg–Donald",
      "Newey–West",
      "Hausman test",
      "Random effects",
    ],
    conclusion:
      "Gross capital formation was positive and highly significant throughout, while tertiary enrolment, trade openness and population growth were not significant in any specification. Year dummies absorbed the 2008 financial crisis and the 2020 pandemic. The policy reading is not to slow decarbonisation but to sequence it — pairing renewable rollout with energy efficiency, grid integration, workforce training and capital-formation incentives so the transition's short-run costs are offset.",
    assets: [
      {
        label: "Read the paper",
        detail: "PDF · 71 pages",
        href: "/research/Zyad-Husseini-Renewable-Energy-Economic-Growth.pdf",
        icon: FileText,
      },
      {
        label: "Manuscript",
        detail: "DOCX",
        href: "/research/Zyad-Husseini-Renewable-Energy-Economic-Growth.docx",
        icon: FileType,
      },
      {
        label: "Stata code",
        detail: "Full replication do-file",
        href: "/research/renewable-energy-growth-stata.do",
        icon: Terminal,
      },
      {
        label: "Dataset",
        detail: "XLSX · World Bank WDI panel",
        href: "/research/renewable-energy-growth-dataset.xlsx",
        icon: Sheet,
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* CV Highlights                                                       */
/* ------------------------------------------------------------------ */

export interface EducationItem {
  degree: string;
  school: string;
  place: string;
  year: string;
  highlights: string[];
}

export const education: EducationItem[] = [
  {
    degree: "MSc Data Analytics",
    school: "Kedge Business School",
    place: "Bordeaux, France",
    year: "Sep 2025 – Apr 2027",
    highlights: ["Data Analytics Specialization", "Advanced Statistical Methods"],
  },
  {
    degree: "BA Econometrics & Quantitative Economics",
    school: "The American University in Cairo",
    place: "Cairo, Egypt",
    year: "Jan 2021 – May 2025",
    highlights: ["Minor: Business Administration", "Minor: Computer Science", "Dean's List"],
  },
  {
    degree: "American & International Baccalaureate (IB)",
    school: "MASE",
    place: "Egypt",
    year: "2020",
    highlights: ["Bilingual Diploma", "Extended Essay in Economics"],
  },
];

export interface Credential {
  title: string;
  issuer: string;
  year: string;
  kind: "certification" | "achievement";
  icon: LucideIcon;
  /** Public verification page — Credly, DataCamp, Udacity, the issuer's own
   *  transcript. A credential that links to the body that issued it is worth
   *  far more than a line of text, and each is an outbound link to an
   *  authority domain. */
  url?: string;
  /** Issuer-published badge image (Credly). Only the ones with a genuine
   *  public badge carry this; the rest render icon-only. */
  badge?: string;
}

export const credentials: Credential[] = [
  // Certifications, newest first. Verified entries carry a url.
  { title: "Associate Data Engineer in SQL", issuer: "DataCamp", year: "2026", kind: "certification", icon: Database, url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/9c2234c79b7dc3bd2885e53e8ee81ad7f85e84aa" },
  { title: "McKinsey Forward Program", issuer: "McKinsey & Company", year: "2026", kind: "certification", icon: GraduationCap, url: "https://www.credly.com/badges/92a158db-6b36-41fe-9d45-f69a6d312943/public_url", badge: "/assets/badges/mckinsey-forward.png" },
  { title: "Microsoft Certified: Azure AI Fundamentals", issuer: "Microsoft", year: "2026", kind: "certification", icon: Cloud, url: "https://www.credly.com/badges/8ff7e884-ec41-4ff7-af77-745e05a36bb5", badge: "/assets/badges/azure-ai-fundamentals.png" },
  { title: "Microsoft Azure Preparation Course", issuer: "Microsoft", year: "2026", kind: "certification", icon: Cloud, url: "https://learn.microsoft.com/en-us/users/zyadhusseini-8158/transcript" },
  { title: "AWS AI Practitioner Challenge", issuer: "Udacity", year: "2026", kind: "certification", icon: BrainCircuit, url: "https://www.udacity.com/certificate/e/a6f317b0-2ff8-11f1-a9da-6b72b0f1a3a6" },
  { title: "AWS Scholars Program — Build Your First AI Productivity App", issuer: "Amazon Web Services (AWS)", year: "2026", kind: "certification", icon: Cloud },
  { title: "AI Fundamentals Certification Exam", issuer: "DataCamp", year: "2026", kind: "certification", icon: BrainCircuit },
  { title: "KNIME Data Science Certification Exam", issuer: "KNIME", year: "2026", kind: "certification", icon: Workflow },
  { title: "Professional Scrum Master I (PSM I)", issuer: "Scrum.org", year: "2025", kind: "certification", icon: ShieldCheck, url: "https://www.credly.com/badges/1e6bcf3f-43aa-460f-978b-629b71db8011/public_url", badge: "/assets/badges/psm-i.png" },
  { title: "KNIME Fundamentals", issuer: "DataCamp", year: "2025", kind: "certification", icon: Workflow },
  { title: "Data Analyst in Power BI", issuer: "DataCamp", year: "2025", kind: "certification", icon: BarChart3 },
  { title: "PSM I Certification Preparation Course", issuer: "Scrum.org", year: "2025", kind: "certification", icon: Workflow, url: "https://kedge.digitalbadges.skillsoft.com/68644524-18c3-4838-b7df-a45965fa96a7" },
  { title: "Graduation Certificate — BA Econometrics & Quantitative Economics", issuer: "The American University in Cairo", year: "2025", kind: "certification", icon: GraduationCap },
  { title: "CopyrightX", issuer: "Harvard Law School", year: "2025", kind: "certification", icon: Scale, url: "https://hlscopyrightx.com/verify/131B" },
  { title: "Introduction to Programming Using Python", issuer: "DataCamp", year: "2025", kind: "certification", icon: Code2, url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/62d4b6df2f0136413737ef864d3c98c0a91f2a3b" },
  { title: "Generative AI for Business Leaders", issuer: "LinkedIn", year: "2025", kind: "certification", icon: Sparkles },
  { title: "Audit Simulation", issuer: "PwC", year: "2025", kind: "certification", icon: FileCheck },
  { title: "Future Leaders in the World of Work", issuer: "ITCILO (International Training Centre of the ILO)", year: "2024", kind: "certification", icon: Briefcase },
  { title: "The Assessment of Sustainability Knowledge", issuer: "Sulitest", year: "2024", kind: "certification", icon: Leaf },
  { title: "Certified Management Accountant (CMA) — Part One", issuer: "IMA", year: "2024", kind: "certification", icon: Award },
  { title: "IELTS", issuer: "IELTS Official", year: "2019", kind: "certification", icon: Languages },

  // Achievements.
  { title: "EFG Hermes Stock Market Competition — 3rd Place", issuer: "EFG Hermes", year: "2024", kind: "achievement", icon: Trophy },
  { title: "Finomics Stock Market Competition", issuer: "Finomics · AUC", year: "2024", kind: "achievement", icon: CandlestickChart },
  { title: "Venture Capital Competition", issuer: "AUC", year: "2023", kind: "achievement", icon: Package },
  { title: "Professional Basketball Player", issuer: "El Haras El Gomhory", year: "2018 – 2024", kind: "achievement", icon: Trophy },
];

export type LanguageLevel = "Native" | "Professional";

export interface Language {
  name: string;
  level: string;
  badge: LanguageLevel;
}

export const languages: Language[] = [
  { name: "English", level: "Native / Bilingual", badge: "Native" },
  { name: "Arabic", level: "Native / Bilingual", badge: "Native" },
  { name: "French", level: "Professional Working", badge: "Professional" },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export interface Publication {
  title: string;
  /** Bare DOI; the resolver URL is derived, never stored twice. */
  doi: string;
  year: string;
  venue: string;
  /** Every author in submission order. Zyad is marked rather than assumed. */
  authors: string[];
  solo: boolean;
}

/**
 * Work published on Zenodo, each with a DOI.
 *
 * A DOI is what turns a file on this site into a citable object: it is
 * registered with DataCite, harvested by OpenAIRE and picked up by Google
 * Scholar, and it resolves independently of whether this domain exists. Listing
 * them here keeps the site, ORCID and Zenodo pointing at one another instead of
 * each making a claim in isolation.
 *
 * Co-authors are named in full. A paper written by six people that lists one is
 * not a credential, it is a misrepresentation.
 */
export const publications: Publication[] = [
  {
    title: "The Impact of Renewable Energy Adoption on Economic Growth",
    doi: "10.5281/zenodo.25108753",
    year: "2025",
    venue: "Econometrics research paper · The American University in Cairo",
    authors: ["Zyad Husseini"],
    solo: true,
  },
  {
    title:
      "What Is the Real Meaning of Development? Do the Millennium Development Goals Fit With These Meanings?",
    doi: "10.5281/zenodo.25108857",
    year: "2024",
    venue: "Development economics · The American University in Cairo",
    authors: ["Zyad Husseini"],
    solo: true,
  },
  {
    title: "Economic Development in Argentina: An Analysis of Development Trends",
    doi: "10.5281/zenodo.25108899",
    year: "2024",
    venue: "Development economics term paper · The American University in Cairo",
    authors: ["Zyad Husseini"],
    solo: true,
  },
  {
    title:
      "Kadrey v. Meta Platforms: Copyright, Generative AI and the Use of Protected Works in Training Data",
    doi: "10.5281/zenodo.25108920",
    year: "2024",
    venue: "ECON 405001 · The American University in Cairo",
    authors: ["Hager Hamdan", "Mahmoud Nasr", "Zyad Husseini"],
    solo: false,
  },
  {
    title: "Applying Marx's Communist Manifesto: What Happened on the Ground",
    doi: "10.5281/zenodo.25108916",
    year: "2024",
    venue: "ECON 409102, History of Economic Thought · The American University in Cairo",
    authors: ["Ahmad Askar", "Ahmad Hisham", "Farida Tammam", "Zeina El-Beih", "Zyad Husseini"],
    solo: false,
  },
  {
    title:
      "Descriptive Statistics of the Nasdaq 100: Sector Performance, Volatility and Risk Behaviour",
    doi: "10.5281/zenodo.25108923",
    year: "2025",
    venue: "Financial Economics · The American University in Cairo",
    authors: ["Omnia Mohamed", "Hussein Shabana", "Zyad Husseini"],
    solo: false,
  },
  {
    title: "Elevate: Marketing Plan and Progress Report",
    doi: "10.5281/zenodo.25108926",
    year: "2025",
    venue: "MKTG 2101 · The American University in Cairo",
    authors: [
      "Mahmoud Maged Nasr", "Malak Abbas", "Mohamed Elsaid",
      "Salma Ezzeldin", "Zeina Sherif Fawzy", "Zyad Husseini",
    ],
    solo: false,
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "companies", label: "Companies" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "constellation", label: "Skills" },
  { id: "research", label: "Research" },
  { id: "decisions", label: "Decisions" },
  { id: "ventures", label: "Ventures" },
  { id: "cv", label: "CV" },
  { id: "workspace", label: "Workspace" },
  { id: "terminal", label: "Terminal" },
  { id: "esports", label: "Esports" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Ids that stay visible in the top bar. Everything else in navLinks moves into
 * the "More" dropdown.
 *
 * Thirteen top-level links did not fit: the Hire Me button wrapped onto two
 * lines and the monogram collided with the first link. These six are the ones a
 * recruiter or client is most likely to want; the rest are still one click away
 * and all of them stay in the mobile menu, which is a flat scrolling list.
 */
export const navPrimaryIds = [
  "about",
  "experience",
  "projects",
  "research",
  "ventures",
  "contact",
] as const;
