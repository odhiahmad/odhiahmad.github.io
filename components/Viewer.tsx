"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Shot } from "@/lib/content";
import { UI } from "@/lib/dict";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./icons/src";
import { useLang } from "./lang";

type Open = (shots: Shot[], index: number) => void;
const ViewerContext = createContext<Open>(() => {});

/** Full-screen image viewer. A native modal dialog keeps focus inside, closes on Esc, and returns focus. */
export function ViewerProvider({ children }: { children: ReactNode }) {
  const { t, lang } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<{ shots: Shot[]; i: number } | null>(null);

  const open = useCallback<Open>((shots, i) => setState({ shots, i }), []);
  const step = useCallback(
    (d: number) => setState((s) => s && { ...s, i: (s.i + d + s.shots.length) % s.shots.length }),
    []
  );

  useEffect(() => {
    if (!state) return;
    if (!dialog.current?.open) dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [state]);

  const shot = state?.shots[state.i];
  const many = (state?.shots.length ?? 0) > 1;

  return (
    <ViewerContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="viewer on-dark"
        aria-label={t(UI.viewer)}
        onClose={() => setState(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {shot && state && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shot.src.replace("{lang}", lang)}
              alt={t(shot.alt)}
              width={shot.w}
              height={shot.h}
              className="pointer-events-auto min-h-0 w-auto max-w-full flex-initial rounded-xl object-contain"
              style={{ maxHeight: "calc(100% - 72px)", height: "auto" }}
            />
            <div className="pointer-events-auto flex w-full max-w-xl items-center gap-3">
              {many && (
                <button type="button" className="viewer-btn" onClick={() => step(-1)} aria-label={t(UI.prev)}>
                  <ChevronLeftIcon size={22} />
                </button>
              )}
              <p className="flex-1 text-center text-sm" aria-live="polite">
                {t(shot.alt)}
                {many && (
                  <span className="ml-2 tabular-nums text-white/70">
                    {state.i + 1}/{state.shots.length}
                  </span>
                )}
              </p>
              {many && (
                <button type="button" className="viewer-btn" onClick={() => step(1)} aria-label={t(UI.next)}>
                  <ChevronRightIcon size={22} />
                </button>
              )}
              <button type="button" className="viewer-btn" onClick={() => dialog.current?.close()} aria-label={t(UI.close)}>
                <CloseIcon size={22} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </ViewerContext.Provider>
  );
}

/** A screenshot that opens in the viewer. */
export function ShotButton({ shots, index, className = "", sizes }: { shots: Shot[]; index: number; className?: string; sizes?: string }) {
  const { t, lang } = useLang();
  const open = useContext(ViewerContext);
  const s = shots[index];
  return (
    <button
      type="button"
      className={`shot ${s.w > s.h ? "landscape" : "portrait"} ${className}`}
      onClick={() => open(shots, index)}
      aria-label={`${t(UI.zoom)}: ${t(s.alt)}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s.src.replace("{lang}", lang)} alt="" width={s.w} height={s.h} loading="lazy" decoding="async" sizes={sizes} />
    </button>
  );
}
