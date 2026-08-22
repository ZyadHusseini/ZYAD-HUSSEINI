import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { scenarios } from "../data/scenarios";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * "Make the Call" — a three-scenario decision game.
 *
 * Each scenario is a real situation from published work: the visitor picks an
 * action, sees what that choice would have produced, then sees what was
 * actually done and what it returned.
 *
 * Two deliberate design choices:
 *
 * 1. Every option carries a real consequence, not just right/wrong. The wrong
 *    answers here are the ones analysts genuinely reach for, so explaining why
 *    each is tempting is the part that carries information.
 *
 * 2. The reveal is always shown in full regardless of which option was picked,
 *    and the outcome text stays mounted in the DOM. Hiding the substance behind
 *    a correct guess would gate the most interesting content on this page from
 *    both impatient readers and crawlers.
 */
export default function DecisionGame() {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>(() => scenarios.map(() => null));

  const scenario = scenarios[step];
  const pick = picks[step];
  const answered = pick !== null;
  const isLast = step === scenarios.length - 1;
  const correct = picks.filter((p, i) => p !== null && scenarios[i].options[p].chosen).length;
  const finished = picks.every((p) => p !== null);

  const choose = (i: number) => {
    if (answered) return;
    setPicks((prev) => prev.map((p, idx) => (idx === step ? i : p)));
  };

  const reset = () => {
    setPicks(scenarios.map(() => null));
    setStep(0);
  };

  return (
    <section id="decisions" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
      <div
        className="ambient animate-drift-b absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="Try It Yourself" title="Make The Call" />

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-slate-400"
        >
          Three real decisions from published work. Pick what you would have done, then
          see what actually happened — every outcome links to the paper it came from.
        </motion.p>

        {/* Progress */}
        <div className="mt-10 flex items-center justify-center gap-2" aria-hidden>
          {scenarios.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Scenario ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step
                  ? "w-10 bg-cyan-400"
                  : picks[i] !== null
                    ? "w-6 bg-slate-500 hover:bg-slate-400"
                    : "w-6 bg-white/15 hover:bg-white/30"
              }`}
            />
          ))}
        </div>

        {/* Keyed re-mount rather than AnimatePresence.
            An exit transition here left the outgoing card mounted and never
            mounted the incoming one under React 19 — the step state advanced
            while the card kept showing the previous scenario. Re-mounting on
            the key gives the same fade-in with no exit phase to get stuck. */}
        <motion.div
            key={scenario.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="glass mt-6 p-6 md:p-8"
          >
            <p className="text-sm font-medium text-cyan-300">{scenario.context}</p>
            <p className="mt-4 leading-relaxed text-slate-300">{scenario.situation}</p>
            <p className="mt-5 text-lg font-semibold text-white">{scenario.question}</p>

            <div className="mt-5 flex flex-col gap-3">
              {scenario.options.map((opt, i) => {
                const picked = pick === i;
                const reveal = answered;
                const right = opt.chosen;

                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => choose(i)}
                    disabled={answered}
                    aria-pressed={picked}
                    className={`rounded-xl border p-4 text-left transition-all duration-300 ${
                      !reveal
                        ? "border-white/10 bg-white/[0.03] hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.06]"
                        : right
                          ? "border-emerald-400/40 bg-emerald-400/[0.07]"
                          : picked
                            ? "border-amber-400/40 bg-amber-400/[0.06]"
                            : "border-white/5 bg-white/[0.01] opacity-50"
                    } ${answered ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <span className="flex items-start gap-3">
                      {reveal && (
                        <span className="mt-0.5 shrink-0" aria-hidden>
                          {right ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                          ) : picked ? (
                            <X className="h-4 w-4 text-amber-400" />
                          ) : (
                            <span className="block h-4 w-4" />
                          )}
                        </span>
                      )}
                      <span>
                        <span
                          className={`block text-sm font-medium ${
                            reveal && !right && !picked ? "text-slate-400" : "text-white"
                          }`}
                        >
                          {opt.label}
                        </span>
                        {reveal && (picked || right) && (
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="mt-2 block text-sm leading-relaxed text-slate-400"
                          >
                            {opt.consequence}
                          </motion.span>
                        )}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {answered && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
                className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-5"
              >
                <p className="text-sm font-semibold text-white">What I actually did</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{scenario.outcome}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{scenario.lesson}</p>
                <a
                  href={scenario.source.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  {scenario.source.label}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </motion.div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                {step + 1} of {scenarios.length}
              </p>
              {answered && !isLast && (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="glass inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-cyan-400/50"
                >
                  Next decision
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              )}
            </div>
        </motion.div>

        {finished && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="glass mt-6 p-6 text-center md:p-8"
          >
            <p className="text-lg font-semibold text-white">
              {correct} of {scenarios.length} matched what I did
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              {correct === scenarios.length
                ? "All three. You reached for the control condition, split the labels, and published the result you did not like — which is the same set of instincts the work was built on."
                : correct === 0
                  ? "None of them — and the options you picked are the ones most people pick, which is rather the point. The tempting answer and the defensible one are rarely the same."
                  : "The gap is the interesting part. Every wrong option here is something a competent analyst does under deadline pressure; what separates them is whether the result survives someone checking."}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="glass inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                Play again
              </button>
              <a
                href="#contact"
                className="glass inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-cyan-400/50"
              >
                Get in touch
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
