import type { Metadata } from "next";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/layout/FadeIn";
import { PrototypeExplorer } from "@/components/bioear/PrototypeExplorer";
import { prototypeIntro, insideComponents, insideNote, printedParts } from "@/content/prototype-copy";
import { PROTOTYPE_VERSION } from "@/lib/constants";
import headbandSide from "@/public/prototype/headband-side.png";
import headbandBack from "@/public/prototype/headband-back.png";

export const metadata: Metadata = { title: "Prototype — BioEar" };

const VIEWS = [
  {
    src: headbandSide,
    title: "From the side",
    caption: "The band sits behind and above the ear. The hook arcs over the ear and the pod rests just in front of it.",
    alt: "Side view of the BioEar headband on a head: the band behind and above the ear, the hook curving over the ear, and the pod in front of the ear.",
  },
  {
    src: headbandBack,
    title: "From behind",
    caption: "Most of BioEar lives at the back of the head, where the band has room for the battery and electronics.",
    alt: "View of the BioEar headband from behind: a wide lavender band wrapping around the back of the head.",
  },
];

export default function PrototypePage() {
  return (
    <PageContainer>
      <SectionHeading eyebrow={`Prototype v${PROTOTYPE_VERSION}`} title="What BioEar looks like" description={prototypeIntro} />

      <div className="mt-14">
        <PrototypeExplorer />
      </div>

      <div className="mt-24">
        <h2 className="mb-6 text-xl font-semibold text-ink">Two more angles</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {VIEWS.map((v, i) => (
            <FadeIn key={v.title} delay={i * 80}>
              <Card className="h-full">
                <div className="flex items-center justify-center rounded-[18px] bg-cream/80 p-6">
                  <Image src={v.src} alt={v.alt} className="h-56 w-auto" sizes="(min-width: 640px) 320px, 80vw" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray">{v.caption}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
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
