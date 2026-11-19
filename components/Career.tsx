import { career } from "@/content/profile";
import { RowSection } from "./Section";
import Reveal from "./Reveal";
import { BentoGrid, BentoCard } from "./BentoGrid";

/**
 * Career trajectory in a bento grid: quick visual scan of trajectory,
 * with varied card sizes emphasizing tenure and impact.
 * Current role gets a larger card for visual prominence.
 */
export default function Career() {
  return (
    <RowSection id="career" label="Career" tone="surface">
      <Reveal>
        <BentoGrid className="sm:grid-cols-2 lg:grid-cols-4">
          {career.map((stop) => (
            <BentoCard
              key={stop.org}
              size={stop.current ? "medium" : "small"}
              className={stop.current ? "border-accent bg-accent-soft" : ""}
            >
              <p
                className={`font-mono text-[0.75rem] font-semibold ${
                  stop.current ? "text-accent" : "text-ink-faint"
                }`}
              >
                {stop.dates}
              </p>
              <h3 className="mt-3 font-display text-[1.1rem] leading-snug font-medium">
                {stop.org}
              </h3>
              <p className="label mt-2 text-ink-muted flex-1">{stop.title}</p>
              {stop.current && (
                <span className="label mt-3 inline-block rounded bg-accent px-2 py-1 text-paper">
                  Current
                </span>
              )}
            </BentoCard>
          ))}
        </BentoGrid>
      </Reveal>
    </RowSection>
  );
}
