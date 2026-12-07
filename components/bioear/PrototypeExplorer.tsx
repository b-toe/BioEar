"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import { prototypeParts } from "@/content/prototype-copy";
import { PrototypeViewer } from "@/components/bioear/PrototypeViewer";

const DOT: Record<string, string> = {
  lavender: "bg-lavender",
  mint: "bg-mint",
  peach: "bg-peach",
  blue: "bg-blue",
};

// The v5 headband as an interactive 3D model, with numbered markers on each part. Selecting a
// marker or a list item turns the model to that part and shows what it does.
export function PrototypeExplorer() {
  const [activeId, setActiveId] = useState(prototypeParts[0].id);
  const active = prototypeParts.find((p) => p.id === activeId) ?? prototypeParts[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div className="mx-auto w-full max-w-[560px]">
        <PrototypeViewer parts={prototypeParts} activeId={activeId} onSelect={setActiveId} />
      </div>

      <div>
        <ul className="flex flex-wrap gap-2" aria-label="Prototype parts">
          {prototypeParts.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setActiveId(p.id)}
                aria-pressed={p.id === activeId}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                  p.id === activeId ? "border-ink/40 bg-white text-ink" : "border-ink/10 text-gray hover:text-ink"
                )}
              >
                <span aria-hidden className={cn("h-2.5 w-2.5 rounded-full", DOT[p.color])} />
                {p.name}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-[28px] border border-ink/8 bg-white/70 p-8" aria-live="polite">
          <p className="text-xs font-medium uppercase tracking-wide text-gray">Part {active.number}</p>
          <h3 className="mt-2 text-2xl font-semibold text-ink">{active.name}</h3>
          <p className="mt-3 text-base leading-relaxed text-gray">{active.summary}</p>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-ink/80">
            {active.details.map((d) => (
              <li key={d} className="flex gap-2">
                <span aria-hidden className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full", DOT[active.color])} />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
