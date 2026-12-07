import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ResearchTimeline } from "@/components/research/ResearchTimeline";
import { ExperimentCard } from "@/components/research/ExperimentCard";
import { ResearchChart } from "@/components/research/ResearchChart";
import { experiments } from "@/lib/data/research";
import { researchQuestion, researchIntro, prototypePieces, methodology, futureExperiments, limitations } from "@/content/research-copy";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/layout/FadeIn";
import { PROTOTYPE_VERSION } from "@/lib/constants";

export const metadata: Metadata = { title: "Prototype Research — BioEar" };

export default function ResearchPage() {
  return (
    <PageContainer>
      <SectionHeading eyebrow="Prototype research" title="The question we're testing" description={researchQuestion} />

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray">{researchIntro}</p>

      <div className="mt-12">
        <h2 className="mb-6 text-xl font-semibold text-ink">Where the prototype stands</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {prototypePieces.map((p, i) => (
            <FadeIn key={p.title} delay={i * 80}>
              <Card className="h-full">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                  <Badge tone="complete">{p.label}</Badge>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray">{p.body}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/80">
                  {p.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        <div className="rounded-[24px] border border-ink/8 bg-white/70 p-6">
          <p className="text-xs uppercase tracking-wide text-gray">Current prototype</p>
          <p className="mt-2 text-2xl font-semibold text-ink">v{PROTOTYPE_VERSION}</p>
        </div>
        <div className="rounded-[24px] border border-ink/8 bg-white/70 p-6">
          <p className="text-xs uppercase tracking-wide text-gray">Methodology</p>
          <p className="mt-2 text-sm leading-relaxed text-gray">{methodology}</p>
        </div>
        <div className="rounded-[24px] border border-ink/8 bg-white/70 p-6">
          <p className="text-xs uppercase tracking-wide text-gray">Honest limits</p>
          <ul className="mt-2 space-y-1 text-sm leading-relaxed text-gray">
            {limitations.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="mb-6 text-xl font-semibold text-ink">Experiments</h2>
        <p className="-mt-3 mb-6 max-w-2xl text-sm text-gray">What we have shown, what we are working on, and what is still ahead.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {experiments.map((e) => <ExperimentCard key={e.id} experiment={e} />)}
        </div>
      </div>

      <div className="mt-16">
        <h2 className="mb-6 text-xl font-semibold text-ink">Measurements</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <ResearchChart title="Frequency response" data={null} unitX="Hz" unitY="dB" />
          <ResearchChart title="Speech-recognition accuracy" data={null} unitX="trial" unitY="%" />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="mb-6 text-xl font-semibold text-ink">Timeline</h2>
        <p className="-mt-3 mb-6 max-w-2xl text-sm text-gray">Tap a month to see what happened, or what we have planned.</p>
        <ResearchTimeline />
      </div>

      <div className="mt-16 border-t border-ink/8 pt-8">
        <h2 className="mb-4 text-lg font-semibold text-ink">What comes next</h2>
        <ul className="space-y-2 text-sm leading-relaxed text-gray">
          {futureExperiments.map((f, i) => (
            <li key={f} className="flex gap-3">
              <span className="text-xs font-medium text-gray">0{i + 1}</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </PageContainer>
  );
}
