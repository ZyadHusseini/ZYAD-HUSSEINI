import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, LayoutGrid, Maximize2, Shuffle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AppWindow, { type WindowState } from "../desktop/Window";
import { allApps, appsFor, workspaces, type DesktopApp, type WorkspaceId } from "../desktop/apps";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The /desktop/ workspace, embedded as a section.
 *
 * It runs inside a bounded panel rather than taking the viewport: windows are
 * positioned against the panel and clamped to it, so nothing escapes the
 * section or interferes with page scroll. The full-page version is still linked
 * for anyone who wants the whole screen.
 *
 * Windows are laid out relative to the panel's measured size, so the same code
 * behaves on a 1440px desktop and a 375px phone without hard-coded offsets.
 */
export default function WorkspaceSection() {
  const [workspace, setWorkspace] = useState<WorkspaceId | null>(null);
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [narrow, setNarrow] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState({ width: 0, height: 0 });
  // Stacking counter as a ref, not state: two windows opened in the same tick
  // would otherwise read the same stale value and land on one z-index.
  const zRef = useRef(10);
  const nextZ = () => (zRef.current += 1);

  // The panel, not the viewport, decides whether windows are draggable — an
  // embedded panel can be phone-width on a wide screen.
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBounds({ width, height });
      setNarrow(width < 640);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const apps = workspace ? appsFor(workspace) : [];

  const open = (app: DesktopApp) => {
    const z = nextZ();
    const existing = windows.find((w) => w.app.id === app.id);
    if (existing) {
      setWindows((ws) => ws.map((w) => (w.app.id === app.id ? { ...w, z, minimised: false } : w)));
      return;
    }
    const offset = windows.length % 5;
    setWindows((ws) => [
      ...ws,
      {
        app,
        // Percentage-derived so the cascade sits sensibly in any panel width.
        x: Math.max(12, bounds.width * 0.08) + offset * 26,
        y: 20 + offset * 22,
        z,
        minimised: false,
      },
    ]);
  };

  const focus = (id: string) => {
    const z = nextZ();
    setWindows((ws) => ws.map((w) => (w.app.id === id ? { ...w, z } : w)));
  };
  const close = (id: string) => setWindows((ws) => ws.filter((w) => w.app.id !== id));
  const setMin = (id: string, minimised: boolean) =>
    setWindows((ws) => ws.map((w) => (w.app.id === id ? { ...w, minimised } : w)));
  const move = (id: string, x: number, y: number) =>
    setWindows((ws) => ws.map((w) => (w.app.id === id ? { ...w, x, y } : w)));

  const current = workspaces.find((w) => w.id === workspace);

  return (
    <section id="workspace" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
      <div
        className="ambient animate-drift-a absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Explore It Your Way" title="The Workspace" />

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-slate-400"
        >
          Pick what you care about and the desktop loads only the relevant work. Open the
          case studies as windows — drag them, stack them, close them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 shadow-2xl shadow-black/40"
        >
          {/* Title bar */}
          <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </span>
            <span className="text-sm font-medium text-slate-300">
              {current ? current.label : "Workspace"}
            </span>
            <div className="ml-auto flex items-center gap-2">
              {workspace && (
                <>
                  <button
                    type="button"
                    onClick={() => open(allApps[Math.floor(Math.random() * allApps.length)])}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
                  >
                    <Shuffle className="h-3 w-3" aria-hidden />
                    <span className="hidden sm:inline">Surprise me</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setWorkspace(null);
                      setWindows([]);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
                  >
                    <LayoutGrid className="h-3 w-3" aria-hidden />
                    <span className="hidden sm:inline">Switch</span>
                  </button>
                </>
              )}
              <a
                href="/desktop/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                <Maximize2 className="h-3 w-3" aria-hidden />
                <span className="hidden sm:inline">Full page</span>
              </a>
            </div>
          </div>

          {/* Panel */}
          <div
            ref={panelRef}
            className="relative h-[30rem] overflow-hidden bg-[#070910] md:h-[34rem]"
          >
            {!workspace ? (
              <div className="flex h-full flex-col items-center justify-center px-6 py-8">
                <p className="text-center text-base font-semibold text-white">
                  What are you here for?
                </p>
                <p className="mt-2 max-w-sm text-center text-sm text-slate-400">
                  Your answer decides which of the {allApps.length} apps show up.
                </p>
                <div className="mt-6 grid w-full max-w-2xl gap-2.5 sm:grid-cols-2">
                  {workspaces.map((w) => {
                    const Icon = w.icon;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setWorkspace(w.id)}
                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.06]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                          <Icon className="h-4 w-4 text-cyan-300" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-white">{w.label}</span>
                          <span className="block truncate text-xs text-slate-500">
                            {appsFor(w.id).length} apps
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <>
                <div className="absolute inset-x-0 bottom-11 top-0 overflow-y-auto p-4">
                  <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
                    {apps.map((app) => {
                      const Icon = app.icon;
                      return (
                        <li key={app.id}>
                          <button
                            type="button"
                            onClick={() => open(app)}
                            title={`Open ${app.name}`}
                            className="group flex w-full flex-col items-center gap-1.5 rounded-lg p-2 text-center transition-colors hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
                          >
                            <span
                              className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${app.gradient} shadow-lg transition-transform duration-200 group-hover:scale-105`}
                              aria-hidden
                            >
                              <Icon className="h-4 w-4 text-white" />
                            </span>
                            <span className="line-clamp-2 text-[11px] font-medium leading-tight text-slate-400 group-hover:text-white">
                              {app.name}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {windows.map((w) => (
                  <AppWindow
                    key={w.app.id}
                    win={w}
                    isMobile={narrow}
                    mode="contained"
                    bounds={bounds}
                    onFocus={() => focus(w.app.id)}
                    onClose={() => close(w.app.id)}
                    onMinimise={() => setMin(w.app.id, true)}
                    onMove={(x, y) => move(w.app.id, x, y)}
                  />
                ))}

                {/* Taskbar */}
                <div className="absolute inset-x-0 bottom-0 z-[900] flex h-11 items-center gap-2 overflow-x-auto border-t border-white/10 bg-slate-950/90 px-3 backdrop-blur-md">
                  {windows.length === 0 ? (
                    <span className="text-[11px] text-slate-600">
                      {narrow ? "Tap an app to open it" : "Click an app to open it"}
                    </span>
                  ) : (
                    windows.map((w) => {
                      const Icon = w.app.icon;
                      return (
                        <button
                          key={w.app.id}
                          type="button"
                          onClick={() =>
                            w.minimised
                              ? (setMin(w.app.id, false), focus(w.app.id))
                              : setMin(w.app.id, true)
                          }
                          className={`flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                            w.minimised
                              ? "border-white/10 text-slate-400 hover:text-white"
                              : "border-cyan-400/40 bg-cyan-400/10 text-white"
                          }`}
                        >
                          <Icon className="h-3 w-3" aria-hidden />
                          <span className="max-w-[7rem] truncate">{w.app.name}</span>
                        </button>
                      );
                    })
                  )}
                </div>
              </>
            )}
          </div>
        </motion.div>

        <p className="mt-5 text-center text-sm text-slate-500">
          <a
            href="/desktop/"
            className="inline-flex items-center gap-1.5 font-medium text-cyan-300 transition-colors hover:text-cyan-200"
          >
            Open the full-screen workspace
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </p>
      </div>
    </section>
  );
}
