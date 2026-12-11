import { useEffect, useRef, useState } from "react";
import { ArrowLeft, LayoutGrid, Shuffle } from "lucide-react";
import AppWindow, { type WindowState } from "./Window";
import { allApps, appsFor, workspaces, type DesktopApp, type WorkspaceId } from "./apps";
import { identity } from "../data/localized";

const MOBILE_QUERY = "(max-width: 767px)";

/**
 * A desktop-metaphor browser for the case studies.
 *
 * This lives on its own page rather than as a section of the portfolio: the
 * landing page is already thirteen sections deep, and a windowing UI wants the
 * whole viewport to make sense. Keeping it separate also means the main page's
 * static, crawlable markup is untouched.
 */
export default function Desktop() {
  const [workspace, setWorkspace] = useState<WorkspaceId | null>(null);
  const [windows, setWindows] = useState<WindowState[]>([]);
  /**
   * Stacking counter held in a ref, not state.
   *
   * As state, two windows opened in the same tick both read the same stale
   * value and landed on an identical z-index, so the second did not stack above
   * the first. A ref increments synchronously and is correct regardless of how
   * many opens batch together.
   */
  const zRef = useRef(10);
  const nextZ = () => (zRef.current += 1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const apps = workspace ? appsFor(workspace) : [];

  const open = (app: DesktopApp) => {
    const existing = windows.find((w) => w.app.id === app.id);
    const z = nextZ();
    if (existing) {
      setWindows((ws) =>
        ws.map((w) => (w.app.id === app.id ? { ...w, z, minimised: false } : w)),
      );
      return;
    }
    // Cascade new windows so a second one never lands exactly on the first.
    const offset = windows.length % 6;
    setWindows((ws) => [
      ...ws,
      { app, x: 120 + offset * 34, y: 96 + offset * 30, z, minimised: false },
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

  const surprise = () => open(allApps[Math.floor(Math.random() * allApps.length)]);

  /* ---------------------------------------------------------------- picker */

  if (!workspace) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
        <p className="text-sm font-medium text-brand-ochre">{identity.name}</p>
        <h1 className="mt-3 text-center text-3xl font-bold text-white md:text-4xl">
          What are you here for?
        </h1>
        <p className="mt-4 max-w-md text-center leading-relaxed text-slate-400">
          Pick one and the desktop loads the work that's actually relevant to you.
          You can switch or see everything at any point.
        </p>

        <div className="mt-10 grid w-full max-w-3xl gap-3 sm:grid-cols-2">
          {workspaces.map((w) => {
            const Icon = w.icon;
            const count = appsFor(w.id).length;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => setWorkspace(w.id)}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-ochre/40 hover:bg-white/[0.06]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                    <Icon className="h-4 w-4 text-brand-ochre" aria-hidden />
                  </span>
                  <span className="text-base font-semibold text-white">{w.label}</span>
                  <span className="ml-auto text-xs text-slate-500">{count} apps</span>
                </span>
                <span className="mt-3 block text-sm leading-relaxed text-slate-400">
                  {w.blurb}
                </span>
              </button>
            );
          })}
        </div>

        <a
          href="/"
          className="mt-10 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to the portfolio
        </a>
      </main>
    );
  }

  /* --------------------------------------------------------------- desktop */

  const current = workspaces.find((w) => w.id === workspace)!;

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Menu bar */}
      <header className="absolute inset-x-0 top-0 z-[999] flex h-14 items-center gap-3 border-b border-white/10 bg-slate-950/80 px-4 backdrop-blur-xl">
        <a
          href="/"
          className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-brand-ochre"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {identity.name}
        </a>
        <span className="hidden text-sm text-slate-500 sm:inline">/ {current.label}</span>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={surprise}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-brand-ochre/40 hover:text-white"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden />
            Surprise me
          </button>
          <button
            type="button"
            onClick={() => {
              setWorkspace(null);
              setWindows([]);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-brand-ochre/40 hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden />
            Switch
          </button>
        </div>
      </header>

      {/* Icon grid */}
      <div className="absolute inset-x-0 bottom-14 top-14 overflow-y-auto p-5">
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {apps.map((app) => {
            const Icon = app.icon;
            return (
              <li key={app.id}>
                <button
                  type="button"
                  onDoubleClick={() => open(app)}
                  onClick={() => isMobile && open(app)}
                  onKeyDown={(e) => e.key === "Enter" && open(app)}
                  title={`${app.name} — ${isMobile ? "tap" : "double-click"} to open`}
                  className="group flex w-full flex-col items-center gap-2 rounded-xl p-3 text-center transition-colors hover:bg-white/[0.06] focus:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-ochre/50"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${app.gradient} shadow-lg transition-transform duration-200 group-hover:scale-105`}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </span>
                  <span className="line-clamp-2 text-xs font-medium leading-snug text-slate-300 group-hover:text-white">
                    {app.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {!isMobile && (
          <p className="mt-6 text-center text-xs text-slate-600">
            Double-click an icon to open it. Drag windows by their title bar; Escape closes.
          </p>
        )}
      </div>

      {windows.map((w) => (
        <AppWindow
          key={w.app.id}
          win={w}
          isMobile={isMobile}
          onFocus={() => focus(w.app.id)}
          onClose={() => close(w.app.id)}
          onMinimise={() => setMin(w.app.id, true)}
          onMove={(x, y) => move(w.app.id, x, y)}
        />
      ))}

      {/* Taskbar */}
      <footer className="absolute inset-x-0 bottom-0 z-[999] flex h-14 items-center gap-2 overflow-x-auto border-t border-white/10 bg-slate-950/80 px-4 backdrop-blur-xl">
        {windows.length === 0 ? (
          <span className="text-xs text-slate-600">No windows open</span>
        ) : (
          windows.map((w) => {
            const Icon = w.app.icon;
            return (
              <button
                key={w.app.id}
                type="button"
                onClick={() =>
                  w.minimised ? (setMin(w.app.id, false), focus(w.app.id)) : setMin(w.app.id, true)
                }
                className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  w.minimised
                    ? "border-white/10 text-slate-400 hover:text-white"
                    : "border-brand-ochre/40 bg-brand-ochre/10 text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
                <span className="max-w-[9rem] truncate">{w.app.name}</span>
              </button>
            );
          })
        )}
      </footer>
    </div>
  );
}
