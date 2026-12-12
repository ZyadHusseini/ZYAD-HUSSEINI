/**
 * Locale-resolved content.
 *
 * Components import from here instead of ./content. The English module stays
 * the single source of structure — icons, gradients, URLs, ordering — and a
 * translation pack overlays only the words. Anything a pack has not translated
 * falls through to English rather than rendering empty.
 *
 * The locale is read from <html lang> at import time, which works because /,
 * /fr/ and /ar/ are separate build entries. That keeps the whole thing out of
 * React state: no provider, no prop drilling, no re-render on language change,
 * because changing language is a navigation.
 */
import * as en from "./content";
import { locale } from "../i18n/locale";
import { overlay } from "../i18n/merge";
import type { Pack } from "../i18n/pack";
import { fr } from "../i18n/fr";
import { ar } from "../i18n/ar";

const packs: Record<string, Pack | undefined> = { en: undefined, fr, ar };
const pack = packs[locale];

export const identity = overlay(en.identity, pack?.identity);
export const aboutParagraphs: en.TextSegment[][] = pack?.aboutParagraphsText
  ? pack.aboutParagraphsText.map((text) => [{ text }])
  : en.aboutParagraphs;
export const stats = overlay(en.stats, pack?.stats);
export const faqs = overlay(en.faqs, pack?.faqs);
export const skills = overlay(en.skills, pack?.skills);
export const mainExperience = overlay(en.mainExperience, pack?.mainExperience);
export const previousExperience = overlay(en.previousExperience, pack?.previousExperience);
export const projects = overlay(en.projects, pack?.projects);
export const projectFilters = overlay(en.projectFilters, pack?.projectFilters);
export const venturesIntro = pack?.venturesIntro ?? en.venturesIntro;
export const ventures = overlay(en.ventures, pack?.ventures);
export const esports = overlay(en.esports, pack?.esports);
export const companies = overlay(en.companies, pack?.companies);
export const researchPapers = overlay(en.researchPapers, pack?.researchPapers);
export const education = overlay(en.education, pack?.education);
export const credentials = overlay(en.credentials, pack?.credentials);
export const languages = overlay(en.languages, pack?.languages);
export const navLinks = overlay(en.navLinks, pack?.navLinks);

// Not translated: titles, author names and DOIs are identical in every locale.
export const publications = en.publications;

// Not translated: structural or already language-neutral.
export { navPrimaryIds } from "./content";
export type {
  Accent, TextSegment, FaqItem, Stat, SkillItem, JobType, Job, PreviousJob,
  ProjectCategory, CaseStudy, Project, VentureSocial, Venture, EsportsClip,
  CompanyRelation, Company, ResearchAsset, ResearchFinding, ResearchPaper,
  EducationItem, Credential, LanguageLevel, Language, Publication,
} from "./content";
