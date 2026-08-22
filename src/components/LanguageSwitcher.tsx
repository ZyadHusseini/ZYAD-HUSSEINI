import { useEffect, useRef, useState } from "react";
import { Check, Globe } from "lucide-react";
import { LOCALE_META, LOCALES, locale } from "../i18n/locale";
import { t } from "../i18n/ui";

/**
 * Language switcher.
 *
 * Each language is a separate URL, so switching is a navigation rather than a
 * state change — that is what makes the translations indexable. The current
 * hash is carried across so someone reading the research section stays there.
 */
export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const hrefFor = (code: (typeof LOCALES)[number]) =>
    LOCALE_META[code].path + (typeof window !== "undefined" ? window.location.hash : "");

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={t("language")}
        className={`flex items-center gap-1.5 rounded-md border border-white/10 text-slate-400 transition-colors hover:border-white/25 hover:text-white ${
          compact ? "px-2 py-1.5" : "px-2.5 py-1.5"
        }`}
      >
        <Globe className="h-3.5 w-3.5" aria-hidden />
        <span className="text-xs font-medium uppercase">{locale}</span>
      </button>

      {open && (
        <ul className="absolute end-0 top-full z-[90] mt-2 w-36 overflow-hidden rounded-xl border border-white/10 bg-[#0d0f16]/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl">
          {LOCALES.map((code) => (
            <li key={code}>
              <a
                href={hrefFor(code)}
                hrefLang={code}
                lang={code}
                dir={LOCALE_META[code].dir}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  code === locale
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {LOCALE_META[code].native}
                {code === locale && <Check className="h-3.5 w-3.5" aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
