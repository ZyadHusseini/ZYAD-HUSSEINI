import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import {
  identity, projects, skills, mainExperience, previousExperience,
  researchPapers, ventures, education, esports,
} from "../data/content";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Line {
  kind: "input" | "output" | "error" | "note";
  text: string;
}

const BANNER = [
  `${identity.name} — ${identity.title}`,
  `${identity.location} · type "help" for commands`,
];

/**
 * A command-line browser over the same content the page already shows.
 *
 * Everything here reads from content.ts, so the terminal cannot claim anything
 * the rest of the site does not. It is an alternative interface, not a second
 * source of truth.
 *
 * Output is plain text lines rather than markup — the moment this renders rich
 * components it stops being a terminal and becomes an accordion with a prompt.
 */
export default function TerminalSection() {
  const [lines, setLines] = useState<Line[]>(() =>
    BANNER.map((text) => ({ kind: "note" as const, text })),
  );
  const [value, setValue] = useState("");
  /** Command history, newest last; -1 means "not browsing history". */
  const history = useRef<string[]>([]);
  const historyIndex = useRef(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo(() => {
    const out: Record<string, { help: string; run: () => string[]; hidden?: boolean }> = {
      help: {
        help: "list the commands",
        run: () => [
          "Commands:",
          ...Object.entries(out)
            .filter(([, c]) => !c.hidden)
            .map(([name, c]) => `  ${name.padEnd(14)} ${c.help}`),
          "",
          "There are a few undocumented ones too.",
        ],
      },
      whoami: {
        help: "who you're talking to",
        run: () => [
          `${identity.name} — ${identity.title}`,
          `Based in ${identity.location}.`,
          "Also written Ziad, Zeyad or Ziyad Husseini.",
        ],
      },
      projects: {
        help: "list the projects",
        run: () => projects.map((p) => `${p.year}  ${p.title}\n        ${p.tools.join(" · ")}`),
      },
      skills: {
        help: "list skills and levels",
        run: () => skills.map((s) => `  ${s.name.padEnd(12)} ${"█".repeat(Math.round(s.level / 10)).padEnd(10)} ${s.level}%  (${s.category})`),
      },
      experience: {
        help: "work history",
        run: () => [
          "Current:",
          ...mainExperience.map((j) => `  ${j.role} — ${j.company} (${j.period})`),
          "",
          "Previous:",
          ...previousExperience.map((j) => `  ${j.role} — ${j.company} (${j.period})`),
        ],
      },
      education: {
        help: "degrees",
        run: () => education.map((e) => `  ${e.degree} — ${e.school}, ${e.place} (${e.year})`),
      },
      research: {
        help: "published research",
        run: () =>
          researchPapers.flatMap((r) => [
            `${r.title}`,
            `  ${r.institution}, ${r.year}`,
            `  ${r.abstract}`,
            "",
          ]),
      },
      ventures: {
        help: "companies built",
        run: () => ventures.map((v) => `  ${v.name.padEnd(14)} ${v.category.padEnd(22)} ${v.displayUrl}`),
      },
      contact: {
        help: "how to reach me",
        run: () => [
          `email     ${identity.email}`,
          `business  ${identity.businessEmail}`,
          `linkedin  ${identity.linkedin}`,
          `github    ${identity.github}`,
        ],
      },
      "why-hire-zyad": {
        help: "the honest pitch",
        run: () => [
          "Three things, and I'd rather they be checkable than impressive:",
          "",
          "1. I publish results I don't like. My econometrics paper found renewable",
          "   energy associated with SLOWER short-run growth. It survived every",
          "   robustness check, so it went in the paper — with a clear statement of",
          "   what it does not license. Paper, do-file and dataset are all public.",
          "",
          "2. I build the control condition. Thirteen models failed to predict in-game",
          "   spending. Instead of tuning until something stuck, I ran the same",
          "   pipeline on data with a known signal: 0.95 ROC AUC. That turned a",
          "   failure into evidence about the data.",
          "",
          "3. I optimise for the actual constraint. Given a brief scoring CO2 as well",
          "   as F1, we shipped 93% of the accuracy for 1/2000th of the carbon.",
          "",
          "Run 'dont-hire-me' for the other side of it.",
        ],
      },
      "dont-hire-me": {
        help: "reasons not to",
        run: () => [
          "Don't hire me if:",
          "  - you need someone who waits for perfectly specified instructions",
          "  - you want the number to say what the plan already assumed",
          "  - 'we've always done it this way' is the end of a conversation",
          "  - you need a specialist who only does one of analytics, econ or building",
        ],
      },
      esports: {
        help: "the Tekken thing",
        run: () => [
          `tag        ${esports.tag}`,
          `character  ${esports.character}`,
          `circuit    ${esports.circuit}`,
          `result     ${esports.placement}`,
        ],
      },
      open: {
        help: "open a page (writing, desktop, cv)",
        run: () => ["usage: open <writing|desktop|cv|github|linkedin>"],
      },
      clear: { help: "clear the screen", run: () => [] },
      // ---- undocumented ----
      ls: { hidden: true, help: "", run: () => ["projects/  research/  ventures/  esports/  cv.pdf  README.md"] },
      pwd: { hidden: true, help: "", run: () => ["/home/zyad/portfolio"] },
      date: { hidden: true, help: "", run: () => ["Somewhere between Bordeaux and Cairo."] },
      sudo: { hidden: true, help: "", run: () => ["Nice try. You already have every permission that matters here."] },
      exit: { hidden: true, help: "", run: () => ["There's no exit. Scroll instead."] },
      coffee: { hidden: true, help: "", run: () => ["Turkish, no sugar. Ask again after 2am."] },
      tekken: { hidden: true, help: "", run: () => ["Victor. Losers bracket. First to two. Let's go."] },
      hello: { hidden: true, help: "", run: () => ["Hello. Try 'help', or 'why-hire-zyad' if you're in a hurry."] },
    };
    return out;
  }, []);

  // Keep the newest output in view without yanking the whole page around.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (raw: string) => {
    const input = raw.trim();
    const next: Line[] = [...lines, { kind: "input", text: input }];
    if (!input) {
      setLines(next);
      return;
    }
    history.current.push(input);
    historyIndex.current = -1;

    const [name, ...args] = input.split(/\s+/);
    const key = name.toLowerCase();

    if (key === "clear") {
      setLines(BANNER.map((text) => ({ kind: "note" as const, text })));
      setValue("");
      return;
    }

    if (key === "open") {
      const targets: Record<string, string> = {
        writing: "/writing/",
        desktop: "/desktop/",
        cv: identity.cvEnglish,
        github: identity.github,
        linkedin: identity.linkedin,
      };
      const href = targets[(args[0] ?? "").toLowerCase()];
      if (href) {
        setLines([...next, { kind: "output", text: `opening ${href} …` }]);
        setValue("");
        window.open(href, href.startsWith("http") ? "_blank" : "_self");
        return;
      }
      setLines([...next, { kind: "error", text: "usage: open <writing|desktop|cv|github|linkedin>" }]);
      setValue("");
      return;
    }

    const cmd = commands[key];
    setLines(
      cmd
        ? [...next, ...cmd.run().map((text) => ({ kind: "output" as const, text }))]
        : [...next, { kind: "error", text: `command not found: ${name}. Try "help".` }],
    );
    setValue("");
  };

  /** Up/down walk the history the way a real shell does. */
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const h = history.current;
      if (!h.length) return;
      historyIndex.current = historyIndex.current < 0 ? h.length - 1 : Math.max(0, historyIndex.current - 1);
      setValue(h[historyIndex.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const h = history.current;
      if (historyIndex.current < 0) return;
      historyIndex.current += 1;
      if (historyIndex.current >= h.length) {
        historyIndex.current = -1;
        setValue("");
      } else setValue(h[historyIndex.current]);
    } else if (e.key === "Tab") {
      // Complete against the visible commands only; hidden ones stay hidden.
      e.preventDefault();
      const partial = value.trim().toLowerCase();
      if (!partial) return;
      const match = Object.keys(commands).find(
        (c) => !commands[c].hidden && c.startsWith(partial),
      );
      if (match) setValue(match);
    }
  };

  const colour = (k: Line["kind"]) =>
    k === "input" ? "text-cyan-300" : k === "error" ? "text-rose-300" : k === "note" ? "text-slate-500" : "text-slate-300";

  return (
    <section id="terminal" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
      <div
        className="ambient animate-drift-a absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="For The Curious" title="The Terminal" />

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-slate-400"
        >
          Everything on this page, reachable by typing. Start with{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-cyan-300">help</code>{" "}
          — or go straight to{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-cyan-300">why-hire-zyad</code>.
          A few commands aren't listed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-[#05070d] shadow-2xl shadow-black/40"
        >
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </span>
            <span className="font-mono text-xs text-slate-500">zyad@portfolio — bash</span>
          </div>

          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="h-80 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed md:h-96"
          >
            <div aria-live="polite">
              {lines.map((l, i) => (
                <p key={i} className={`whitespace-pre-wrap ${colour(l.kind)}`}>
                  {l.kind === "input" ? `➜ ${l.text}` : l.text}
                </p>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(value);
              }}
              className="mt-1 flex items-center gap-2"
            >
              <span className="text-emerald-400" aria-hidden>➜</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKeyDown}
                aria-label="Terminal input — type a command such as help"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                // iOS Safari zooms the page whenever a focused input has a font-size
                // below 16px, and never zooms back out. The terminal body is 13px,
                // so the input alone is bumped to 16px on small screens and returns
                // to matching the output above sm.
                className="flex-1 bg-transparent text-base text-slate-200 caret-cyan-300 outline-none placeholder:text-slate-600 sm:text-[13px]"
                placeholder="type a command…"
              />
            </form>
          </div>
        </motion.div>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {["help", "why-hire-zyad", "projects", "skills", "research", "contact"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                submit(c);
                inputRef.current?.focus();
              }}
              className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
