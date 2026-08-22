import type * as en from "../data/content";
import type { DeepPartial } from "./merge";

/**
 * Shape of a translation overlay.
 *
 * Every field is optional and deeply partial, so a pack translates as much or
 * as little as it has, and untranslated keys fall back to English.
 *
 * aboutParagraphsText is the one field that is not simply a DeepPartial of its
 * English counterpart. aboutParagraphs is an array of styled segments so the
 * English page can accent individual phrases; splitting a translated sentence
 * along the same segment boundaries would be meaningless, and an index-wise
 * merge would leave half a paragraph in English. Packs therefore supply whole
 * paragraphs as plain strings and localized.ts rebuilds them as single
 * unaccented segments.
 */
export interface Pack {
  identity?: DeepPartial<typeof en.identity>;
  aboutParagraphsText?: string[];
  stats?: DeepPartial<typeof en.stats>;
  faqs?: DeepPartial<typeof en.faqs>;
  skills?: DeepPartial<typeof en.skills>;
  mainExperience?: DeepPartial<typeof en.mainExperience>;
  previousExperience?: DeepPartial<typeof en.previousExperience>;
  projects?: DeepPartial<typeof en.projects>;
  projectFilters?: DeepPartial<typeof en.projectFilters>;
  venturesIntro?: string;
  ventures?: DeepPartial<typeof en.ventures>;
  esports?: DeepPartial<typeof en.esports>;
  companies?: DeepPartial<typeof en.companies>;
  researchPapers?: DeepPartial<typeof en.researchPapers>;
  education?: DeepPartial<typeof en.education>;
  credentials?: DeepPartial<typeof en.credentials>;
  languages?: DeepPartial<typeof en.languages>;
  navLinks?: DeepPartial<typeof en.navLinks>;
}
