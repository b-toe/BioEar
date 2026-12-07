import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/layout/FadeIn";
import { PrototypeExplorer } from "@/components/bioear/PrototypeExplorer";
import { prototypeIntro, insideComponents, insideNote, printedParts } from "@/content/prototype-copy";
import { PROTOTYPE_VERSION } from "@/lib/constants";

export const metadata: Metadata = { title: "Prototype — BioEar" };

export default function PrototypePage() {
  return (
    <PageContainer>
      <SectionHeading eyebrow={`Prototype v${PROTOTYPE_VERSION}`} title="What BioEar looks like" description={prototypeIntro} />

      <div className="mt-14">
        <PrototypeExplorer />
      </div>

      <div className="mt-24">
        <SectionHeading
          title="What goes inside"
          description="The electronics follow one path: sound in, cleaned up, made stronger, and passed into bone. Here is each part and where it sits in the headband."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {insideComponents.map((c, i) => (
            <FadeIn key={c.name} delay={i * 60}>
              <div className="h-full rounded-[24px] border border-ink/8 bg-white/70 p-6">
                <p className="text-xs font-medium uppercase tracking-wide text-gray">Step {i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray">{c.role}</p>
                <p className="mt-4 flex items-start gap-2 text-sm text-ink/80">
                  <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lavender" />
                  <span>{c.location}</span>
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-gray">
          <Badge tone="in-progress">In progress</Badge>
          <span>{insideNote}</span>
        </div>
      </div>

      <div className="mt-24">
        <h2 className="mb-2 text-xl font-semibold text-ink">Printed parts</h2>
        <p className="mb-6 max-w-2xl text-sm text-gray">
          The whole headband is four printed parts. Every one prints flat with no supports.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {printedParts.map((p) => (
            <div key={p.name} className="rounded-[24px] border border-ink/8 bg-white/70 p-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-ink">{p.name}</h3>
                <span className="text-sm text-gray">{p.count}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gray">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
