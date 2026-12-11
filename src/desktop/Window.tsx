import { useEffect, useRef, useState } from "react";
import { ExternalLink, Minus, X } from "lucide-react";
import type { DesktopApp } from "./apps";

export interface WindowState {
  app: DesktopApp;
  x: number;
  y: number;
  z: number;
  minimised: boolean;
}

interface Props {
  win: WindowState;
  isMobile: boolean;
  /**
   * "viewport" positions against the window (the standalone /desktop/ page);
   * "contained" positions against the nearest positioned ancestor, so the same
   * component works inside a bounded panel on the home page without windows
   * escaping the section or fighting page scroll.
   */
  mode?: "viewport" | "contained";
  /** Drag clamp, in the coordinate space implied by `mode`. */
  bounds?: { width: number; height: number };
  onFocus: () => void;
  onClose: () => void;
  onMinimise: () => void;
  onMove: (x: number, y: number) => void;
}

/**
 * A draggable case-study window.
 *
 * Dragging uses pointer events with capture rather than mouse events on
 * document: pointer capture keeps the drag attached to the title bar even when
 * the cursor outruns it, and the same code path covers touch and stylus.
 *
 * Below the mobile breakpoint the window is not draggable at all — it renders
 * as a full-screen sheet. Dragging a 320px-wide window around a 375px viewport
 * is a worse experience than a sheet, and pointer-drag on touch fights the
 * browser's own scrolling.
 */
export default function AppWindow({
  win, isMobile, mode = "viewport", bounds, onFocus, onClose, onMinimise, onMove,
}: Props) {
  const contained = mode === "contained";
  const { app } = win;
  const dragging = useRef<{ dx: number; dy: number } | null>(null);
  const [closing, setClosing] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Escape closes the focused window, which is the one with the highest z.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    const node = ref.current;
    node?.addEventListener("keydown", onKey as EventListener);
    return () => node?.removeEventListener("keydown", onKey as EventListener);
  });

  const handleClose = () => {
    setClosing(true);
    // Let the scale-out finish before unmounting, so windows do not vanish.
    window.setTimeout(onClose, 140);
  };

  const startDrag = (e: React.PointerEvent) => {
    if (isMobile) return;
    onFocus();
    dragging.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onDrag = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const w = bounds?.width ?? window.innerWidth;
    const h = bounds?.height ?? window.innerHeight;
    // Leave part of the title bar reachable rather than clamping to the full
    // frame, so a window dragged to an edge can always be dragged back.
    const maxX = w - 180;
    const maxY = h - 120;
    onMove(
      Math.max(-140, Math.min(maxX, e.clientX - dragging.current.dx)),
      Math.max(0, Math.min(maxY, e.clientY - dragging.current.dy)),
    );
  };

  const endDrag = (e: React.PointerEvent) => {
    dragging.current = null;
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  if (win.minimised) return null;

  const Icon = app.icon;

  const style = isMobile
    ? { zIndex: win.z }
    : {
        left: win.x,
        top: win.y,
        zIndex: win.z,
        width: contained ? "min(30rem, 88%)" : "min(38rem, 92vw)",
      };

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={app.name}
      tabIndex={-1}
      onPointerDown={onFocus}
      style={style}
      className={`${
        isMobile
          ? contained
            ? "absolute inset-0"
            : "fixed inset-x-0 bottom-0 top-14"
          : contained
            ? "absolute max-h-[85%]"
            : "absolute max-h-[78vh]"
      } flex flex-col overflow-hidden rounded-xl border border-white/15 bg-slate-950/95 shadow-2xl shadow-black/60 backdrop-blur-xl transition-transform duration-150 ${
        closing ? "scale-95 opacity-0" : "scale-100 opacity-100"
      }`}
    >
      <div
        onPointerDown={startDrag}
        onPointerMove={onDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`flex shrink-0 items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3 ${
          isMobile ? "" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${app.gradient}`}
          aria-hidden
        >
          <Icon className="h-3.5 w-3.5 text-white" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-white">{app.name}</span>
          <span className="block truncate text-xs text-slate-400">{app.meta}</span>
        </span>
        <button
          type="button"
          onClick={onMinimise}
          aria-label={`Minimise ${app.name}`}
          className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Minus className="h-4 w-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={handleClose}
          aria-label={`Close ${app.name}`}
          className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-rose-500/20 hover:text-rose-300"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
        {app.sections.map((s, i) => (
          <section key={s.heading ?? i} className="mb-5 last:mb-0">
            {s.heading && (
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-ochre">
                {s.heading}
              </h3>
            )}
            <p className="text-sm leading-relaxed text-slate-300">{s.body}</p>
          </section>
        ))}

        {app.link && (
          <a
            href={app.link.href}
            target={app.link.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-brand-ochre transition-colors hover:text-brand-ochre-soft"
          >
            {app.link.label}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        )}
      </div>
    </div>
  );
}
