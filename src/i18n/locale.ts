export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_META: Record<Locale, { label: string; native: string; dir: "ltr" | "rtl"; path: string }> = {
  en: { label: "English", native: "English", dir: "ltr", path: "/" },
  fr: { label: "French", native: "Français", dir: "ltr", path: "/fr/" },
  ar: { label: "Arabic", native: "العربية", dir: "rtl", path: "/ar/" },
};

/**
 * The locale is fixed per page: /, /fr/ and /ar/ are separate build entries,
 * each shipping its own <html lang>. Reading it from the document rather than
 * from React state means content modules can resolve their language at import
 * time, so no component needs to thread a locale prop through the tree.
 */
export function currentLocale(): Locale {
  if (typeof document === "undefined") return "en";
  const lang = document.documentElement.lang?.slice(0, 2).toLowerCase();
  return (LOCALES as readonly string[]).includes(lang) ? (lang as Locale) : "en";
}

export const locale = currentLocale();
export const dir = LOCALE_META[locale].dir;
export const isRtl = dir === "rtl";
