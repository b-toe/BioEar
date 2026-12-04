import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/layout/FadeIn";
import { AccessibilityArt } from "@/components/art/AccessibilityArt";

export const metadata: Metadata = { title: "Our Story — BioEar" };

const beats = [
  {
    title: "The problem",
    body: "Hearing technology can be expensive and specialized. For a lot of people, the right help is out of reach, or it means surgery they would rather avoid.",
  },
  {
    title: "The question",
    body: "Bone conduction sends sound through the bones of the skull, skipping the outer and middle ear. Could that idea be rebuilt simply, from inexpensive parts, without surgery?",
  },
  {
    title: "The experiment",
    body: "We built the sound path first: a microphone, a small processor, an amplifier, and a bone-conduction transducer. Then we designed and 3D-printed a headband to show what the finished device should look like on a person.",
  },
  {
    title: "The challenge",
    body: "Getting cheap hardware to produce a clear, useful signal is hard. So is designing something people would actually want to wear. Both take round after round of iteration, and we're still going.",
  },
  {
    title: "The goal",
    body: "We aren't trying to replace clinical hearing devices. We want to learn what careful engineering can do to make hearing technology more accessible, and share what we find.",
  },
];

export default function StoryPage() {
  return (
    <PageContainer>
      <SectionHeading eyebrow="Our story" title="Why we're building BioEar" />

      <div className="mt-12 flex justify-center">
        <AccessibilityArt className="w-full max-w-sm" />
      </div>

      <FadeIn className="mx-auto mt-14 max-w-2xl">
        <div className="rounded-[24px] border border-ink/8 bg-lavender/20 p-8">
          <p className="text-xs font-medium uppercase tracking-wide text-gray">Where it started</p>
          <blockquote className="mt-4 space-y-4 text-lg leading-relaxed text-ink">
            <p>
              &ldquo;II&rsquo;m hard of hearing, and I&rsquo;ve worn hearing aids for a long time.rsquo;m hard of hearing, and I wear hearing aids. I know what it&rsquo;s
              like to miss part of a conversation, to ask someone to repeat themselves, and to depend on a device
              just to keep up.
            </p>
            <p>
              My hearing loss is sensorineural, which means it comes from the inner ear, so BioEar isn&rsquo;t
              designed for someone like me. Bone conduction helps most when sound has trouble getting through the
              outer or middle ear. But I know how much the right technology matters, and how frustrating it is when
              it&rsquo;s expensive or hard to get. That&rsquo;s why I wanted to work on this: to help build something
              for people whose hearing loss bone conduction can actually help.&rdquo;
            </p>
          </blockquote>
          <p className="mt-4 text-sm font-medium text-gray">Trevor, BioEar team</p>
        </div>
      </FadeIn>

      <div className="mx-auto mt-16 max-w-2xl space-y-10">
        {beats.map((b, i) => (
          <FadeIn key={b.title} delay={i * 80}>
            <p className="text-xs font-medium uppercase tracking-wide text-gray">0{i + 1}</p>
            <h3 className="mt-1 text-xl font-semibold text-ink">{b.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-gray">{b.body}</p>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mx-auto mt-16 max-w-xl text-center">
        <p className="text-2xl font-semibold leading-snug text-ink">
          BioEar started with a question and a personal reason to care. The prototype is our attempt at an answer.
        </p>
      </FadeIn>
    </PageContainer>
  );
}
