"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import { prototypeParts } from "@/content/prototype-copy";
import headbandFront from "@/public/prototype/headband-front.png";

const DOT: Record<string, string> = {
  lavender: "bg-lavender",
  mint: "bg-mint",
  peach: "bg-peach",
  blue: "bg-blue",
};

// The v5 headband as worn, with numbered markers on each part. Selecting a marker or a list
// item shows what that part does.
export function PrototypeExplorer() {
  const [activeId, setActiveId] = useState(prototypeParts[0].id);
  const active = prototypeParts.find((p) => p.id === activeId) ?? prototypeParts[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div className="relative mx-auto w-full max-w-[520px] rounded-[32px] bg-white/60 p-6 sm:p-10">
        <div className="relative">
          <Image
            src={headbandFront}
            alt="The BioEar v5 headband worn on a head: a lavender band around the back of the head, a mint hook over the right ear, and a peach pod resting just in front of the ear."
            className="h-auto w-full"
            sizes="(min-width: 1024px) 460px, 90vw"
            preload
          />
          {prototypeParts.map((p) => {
            const isActive = p.id === activeId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                aria-pressed={isActive}
                aria-label={`${p.number}. ${p.name}`}
                className={cn(
                  "absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300",
                  isActive
                    ? "scale-110 border-ink bg-ink text-white shadow-[0_0_0_6px_rgba(32,35,42,0.08)]"
                    : "border-ink/20 bg-white text-ink hover:border-ink/50"
                )}
                style={{ left: `${p.spot.x}%`, top: `${p.spot.y}%` }}
              >
                {p.number}
              </button>
            );
          })}
        </div>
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
