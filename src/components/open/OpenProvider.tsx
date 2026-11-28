"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";

/**
 * Core interaction state for OPEN IT UP:
 * Every featured section has a closed Surface and an opened Structure.
 * Synchronizes the hero full-stop switch, desktop rail / mobile dock switches,
 * and per-project Open / Close controls.
 */
export const OPENABLE_IDS = [
  "hero",
  "scamstage",
  "wifi-sentinel",
  "honebill",
  "digima",
  "tomorrows-you",
  "daily-echo",
  "cloudchain",
] as const;

export type OpenableId = (typeof OPENABLE_IDS)[number];

type Origin = { x: number; y: number } | null;

interface OpenCtx {
  isOpen: (id: OpenableId) => boolean;
  toggle: (id: OpenableId, origin?: Origin) => void;
  setAll: (open: boolean, origin?: Origin) => void;
  openCount: number;
  allOpen: boolean;
}

const Ctx = createContext<OpenCtx | null>(null);

/** Read the viewport centre of an activated control for circular reveal origin. */
export function originFrom(el: Element | null): Origin {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/**
 * Circular reveal using the View Transitions API with instant fallback when
 * unsupported (e.g. Firefox / reduced motion). Never blocks state updates.
 */
function reveal(update: () => void, origin: Origin, opening: boolean) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!doc.startViewTransition || reduce || !origin) {
    update();
    return;
  }
  const { x, y } = origin;
  const r = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  document.documentElement.dataset.reveal = opening ? "open" : "close";
  const t = doc.startViewTransition(() => flushSync(update));
  t.ready
    .then(() => {
      const frames = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${r}px at ${x}px ${y}px)`,
      ];
      document.documentElement.animate(
        { clipPath: opening ? frames : [...frames].reverse() },
        {
          duration: opening ? 720 : 560,
          easing: "cubic-bezier(.76,0,.24,1)",
          pseudoElement: opening
            ? "::view-transition-new(root)"
            : "::view-transition-old(root)",
        },
      );
    })
    .catch(() => undefined);
}

export function OpenProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<ReadonlySet<OpenableId>>(() => new Set());

  const isOpen = useCallback((id: OpenableId) => open.has(id), [open]);

  const toggle = useCallback(
    (id: OpenableId, origin: Origin = null) => {
      const opening = !open.has(id);
      reveal(
        () =>
          setOpen((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
          }),
        origin,
        opening,
      );
    },
    [open],
  );

  const setAll = useCallback((value: boolean, origin: Origin = null) => {
    reveal(
      () => setOpen(value ? new Set(OPENABLE_IDS) : new Set()),
      origin,
      value,
    );
  }, []);

  const value = useMemo<OpenCtx>(
    () => ({
      isOpen,
      toggle,
      setAll,
      openCount: open.size,
      allOpen: open.size === OPENABLE_IDS.length,
    }),
    [isOpen, toggle, setAll, open],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useOpen() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useOpen must be used inside <OpenProvider>");
  return v;
}
