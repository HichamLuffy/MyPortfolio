"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Loader2, Play, X } from "lucide-react";
import { toFigmaEmbedUrl } from "@/lib/figma";
import { FigmaIcon } from "@/components/ui/icons";

type Props = {
  title: string;
  figmaUrl: string;
  /** Label of the load button, e.g. "Load Figma Prototype". */
  loadLabel: string;
  /** Shown before the visitor loads the embed. Rendered on the server. */
  preview: ReactNode;
  /** Tailwind height classes for the frame. Same box before and after loading, so nothing jumps. */
  heightClass?: string;
};

type State = "idle" | "loading" | "loaded" | "slow";

/**
 * The iframe does not exist in the DOM until the visitor clicks. No Figma requests are made
 * before that, and "Unload" removes the iframe again.
 */
export function FigmaEmbed({
  title,
  figmaUrl,
  loadLabel,
  preview,
  heightClass = "h-[28rem] sm:h-[34rem] lg:h-[40rem]",
}: Props) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  useEffect(() => clear, []);

  const load = () => {
    clear();
    setState("loading");
    timer.current = setTimeout(() => setState((s) => (s === "loading" ? "slow" : s)), 15000);
  };

  const unload = () => {
    clear();
    setState("idle");
  };

  const embedded = state !== "idle";

  return (
    <div>
      <div className={`relative w-full overflow-hidden border border-line bg-surface ${heightClass}`}>
        {!embedded && (
          <div className="absolute inset-0">
            <div className="absolute inset-0" aria-hidden="true">
              {preview}
            </div>
            <div className="absolute inset-0 flex items-end justify-start bg-gradient-to-t from-ink/55 via-ink/5 to-transparent p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={load}
                  className="inline-flex items-center gap-2 rounded-md bg-surface px-4 py-2.5 text-[0.95rem] font-medium text-ink transition-colors hover:bg-accent hover:text-white"
                >
                  <Play size={16} aria-hidden="true" />
                  {loadLabel}
                </button>
                <p className="text-sm text-white">Loads from figma.com only when you click.</p>
              </div>
            </div>
          </div>
        )}

        {embedded && (
          <>
            <iframe
              title={`${title} (Figma)`}
              src={toFigmaEmbedUrl(figmaUrl)}
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => {
                clear();
                setState("loaded");
              }}
            />
            {state !== "loaded" && (
              <div
                role="status"
                className="absolute inset-0 grid place-items-center bg-surface/95 text-center"
              >
                <div className="flex flex-col items-center gap-3 px-6">
                  <Loader2 className="animate-spin text-accent" size={26} aria-hidden="true" />
                  <p className="text-[0.95rem] text-ink">
                    {state === "slow" ? "Figma is taking longer than usual." : "Loading Figma design…"}
                  </p>
                  {state === "slow" && (
                    <a
                      href={figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-accent underline underline-offset-4"
                    >
                      Open it directly in Figma
                    </a>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {embedded && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-sm text-muted">
            <FigmaIcon size={14} /> Interactive Figma file. Use the controls inside the frame to pan and zoom.
          </p>
          <button
            type="button"
            onClick={unload}
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-2 text-sm font-medium transition-colors hover:border-ink"
          >
            <X size={15} aria-hidden="true" />
            Unload design
          </button>
        </div>
      )}
    </div>
  );
}
