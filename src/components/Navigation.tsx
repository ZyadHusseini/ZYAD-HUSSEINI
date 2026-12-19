import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown, Command, Menu, X } from "lucide-react";
import { identity, navLinks, navPrimaryIds } from "../data/localized";
import LanguageSwitcher from "./LanguageSwitcher";
import { t } from "../i18n/ui";

export default function Navigation({ visible }: { visible: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLLIElement>(null);

  const primaryLinks = navLinks.filter((l) => (navPrimaryIds as readonly string[]).includes(l.id));
  const moreLinks = navLinks.filter((l) => !(navPrimaryIds as readonly string[]).includes(l.id));
  // Highlight the More button when the section you are looking at lives inside it.
  const moreActive = moreLinks.some((l) => l.id === active);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close the dropdown on an outside click or Escape, the way a menu should.
  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const openPalette = () => window.dispatchEvent(new CustomEvent("zh-open-palette"));

  return (
    <>
      {/* scroll progress bar */}
      <motion.div
        aria-hidden
        className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-brand-ochre via-brand-garnet to-brand-garnet"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={visible ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-0 right-0 top-0 z-[60] transition-colors duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
        >
          <a
            href="/"
            aria-label={t("backToTop")}
            className="text-xl font-extrabold tracking-tight gradient-text"
          >
            {identity.monogram}
          </a>

          {/* desktop links */}
          {/*
            Full nav appears at lg, not md — at 768px the links collided with
            the logo and the CTA and pushed the document into horizontal scroll.
            Tablets and phones get the overlay menu instead.

            Only six links sit in the bar. Rendering all thirteen made the CTA
            wrap onto two lines and the monogram overlap the first link, so the
            rest live behind "More". The mobile menu stays flat: it is a
            scrolling list, so it has room for everything.
          */}
          <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
            {primaryLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`group relative py-2 text-sm font-medium transition-colors ${
                    active === link.id ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gradient-to-r from-brand-ochre to-brand-garnet transition-transform duration-300 ${
                      active === link.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              </li>
            ))}
            {/* Everything that does not fit in the bar. Workspace is both a
                section here and a standalone page; this points at the section,
                which links out to the full page. */}
            <li ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((o) => !o)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                className={`group relative flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                  moreActive || moreOpen ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {t("more")}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden
                />
                <span
                  aria-hidden
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gradient-to-r from-brand-ochre to-brand-garnet transition-transform duration-300 ${
                    moreActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </button>

              {moreOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-full z-[80] mt-2 w-52 overflow-hidden rounded-xl border border-white/10 bg-[#0d0f16]/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl"
                >
                  {moreLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={() => setMoreOpen(false)}
                        aria-current={active === link.id ? "true" : undefined}
                        className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                          active === link.id
                            ? "bg-white/10 text-white"
                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                  {/* A standalone page, not a section anchor, so it lives here
                      rather than in navLinks. */}
                  <li>
                    <a
                      href="/who-is-zyad-husseini/"
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      Who Is Zyad?
                    </a>
                  </li>
                </motion.ul>
              )}
            </li>
          </ul>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={openPalette}
              className="hidden items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1.5 font-mono text-xs text-slate-400 transition-colors hover:border-white/25 hover:text-white lg:flex"
              aria-label="Open command palette"
            >
              <Command className="h-3 w-3" aria-hidden />K
            </button>
            <a
              href="#contact"
              className="hidden rounded-full bg-gradient-to-r from-brand-ochre to-brand-garnet px-5 py-2 text-sm font-semibold text-white transition-shadow hover:shadow-[0_0_24px_rgba(217,154,78,0.45)] lg:inline-block"
            >
              {t("hireMe")}
            </a>
            <button
              type="button"
              className="glass p-2 text-white lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label={t("openMenu")}
              aria-expanded={menuOpen}
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[75] flex flex-col bg-[#0a0a0f]/95 backdrop-blur-xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-16 items-center justify-between px-6">
              <span className="text-xl font-extrabold gradient-text">{identity.monogram}</span>
              <button
                type="button"
                className="glass p-2 text-white"
                onClick={() => setMenuOpen(false)}
                aria-label={t("closeMenu")}
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            {/*
              The menu must scroll. With thirteen sections plus Workspace and
              the CTA, the list is taller than a phone viewport — at 375x812 it
              measured 1012px, leaving the last five items rendered below the
              fold and unreachable, because the container was overflow:visible.

              justify-center is deliberately not used: centring a flex column
              that overflows clips the top as well, so the first items would be
              unreachable too. An auto-margin wrapper centres the list when
              there is room and simply scrolls when there is not.
            */}
            <nav
              aria-label="Mobile"
              className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-8 py-4"
            >
              <div className="my-auto flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="py-1.5 text-2xl font-bold text-white/90 transition-colors hover:text-brand-ochre"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="/who-is-zyad-husseini/"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + navLinks.length * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="py-1.5 text-2xl font-bold text-white/90 transition-colors hover:text-brand-ochre"
              >
                Who Is Zyad?
              </motion.a>
              <motion.a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + (navLinks.length + 1) * 0.07, duration: 0.4 }}
                className="mt-4 w-fit rounded-full bg-gradient-to-r from-brand-ochre to-brand-garnet px-6 py-2.5 text-base font-semibold text-white"
              >
                {t("hireMe")}
              </motion.a>
              </div>
            </nav>
            <p className="px-8 pb-10 font-mono text-xs text-slate-500">
              {identity.location} · {identity.email}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
