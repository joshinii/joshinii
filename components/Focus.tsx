import { focusAreas, intro } from "@/content/profile";
import { Section } from "./Section";
import Reveal from "./Reveal";
import { BentoGrid, BentoCard } from "./BentoGrid";

/**
 * Answers "what kind of engineer is this" with intro text and bento cards.
 * Each card's proof anchors into the work item that backs it.
 */
export default function Focus() {
  return (
    <Section id="focus" label="Focus">
      <Reveal>
        <p className="max-w-[56ch] font-display text-[1.2rem] leading-[1.6] text-ink sm:text-[1.3rem]">
          {intro}
        </p>

        <BentoGrid className="mt-11 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, idx) => (
            <BentoCard
              key={area.title}
              size={idx === 0 ? "medium" : "small"}
              className="hover:border-accent transition-colors"
            >
              <h3 className="font-display text-[1.15rem] leading-tight font-medium">
                {area.title}
              </h3>
              <p className="mt-3 font-display text-[0.98rem] leading-[1.6] text-ink-muted flex-1">
                {area.body}
              </p>
              <a
                href={area.proof.href}
                className="label mt-5 inline-block self-start border-b border-rule-strong pb-1 text-accent transition-colors hover:border-accent hover:text-accent"
              >
                {area.proof.label} →
              </a>
            </BentoCard>
          ))}
        </BentoGrid>
      </Reveal>
    </Section>
  );
}
