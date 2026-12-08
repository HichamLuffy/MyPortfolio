"use client";

import { useState } from "react";
import { waypointArchitecture } from "@/data/projects";

type Node = (typeof waypointArchitecture)[number];

/** Simplified Waypoint architecture. Hover, focus or tap a box to read what it does. */
export function ArchitectureDiagram() {
  const byId = Object.fromEntries(waypointArchitecture.map((n) => [n.id, n])) as Record<string, Node>;
  const [activeId, setActiveId] = useState<string>("api");
  const active = byId[activeId];

  const Box = ({ id, className = "" }: { id: string; className?: string }) => {
    const isActive = id === activeId;
    return (
      <button
        type="button"
        onMouseEnter={() => setActiveId(id)}
        onFocus={() => setActiveId(id)}
        onClick={() => setActiveId(id)}
        aria-pressed={isActive}
        className={`w-full border px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
          isActive ? "border-accent bg-accent-soft text-ink" : "border-line bg-surface text-ink hover:border-ink/50"
        } ${className}`}
      >
        {byId[id].name}
      </button>
    );
  };

  const Line = () => <div aria-hidden="true" className="mx-auto h-4 w-px bg-line" />;

  return (
    <figure className="border border-line bg-surface p-4 sm:p-5">
      <figcaption className="mb-4 text-sm text-muted">Simplified architecture. Select a box for details.</figcaption>
      <div className="mx-auto max-w-sm">
        <Box id="browser" />
        <Line />
        <Box id="nginx" />
        <Line />
        <div className="grid grid-cols-3 gap-2">
          <Box id="frontend" />
          <Box id="api" />
          <Box id="live" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <span aria-hidden="true" />
          <Line />
          <Line />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <span aria-hidden="true" />
          <Box id="postgres" />
          <Box id="redis" />
        </div>
      </div>
      <p aria-live="polite" className="mt-5 min-h-[4.5rem] border-t border-line pt-4 text-[0.95rem] text-ink/90">
        <span className="font-medium">{active.name}.</span> {active.detail}
      </p>
    </figure>
  );
}
