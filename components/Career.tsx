import { career, openSource } from "@/content/profile";
import { RowSection } from "./Section";
import Reveal from "./Reveal";
import { BentoGrid, BentoCard } from "./BentoGrid";

/**
 * Career trajectory with clickable cards. Each card links to detailed work items.
 * Includes open source contributions.
 */
export default function Career() {
  return (
    <RowSection id="career" label="Career" tone="surface">
      <Reveal>
        <BentoGrid className="sm:grid-cols-2 lg:grid-cols-4">
          {career.map((stop) => (
            <a
              key={stop.org}
              href={stop.workId ? `#work-${stop.workId}` : undefined}
              className="group cursor-pointer transition-transform hover:scale-105"
            >
              <BentoCard
                size={stop.current ? "medium" : "small"}
                className={`${
                  stop.current ? "border-accent bg-accent-soft" : "group-hover:border-accent"
                } transition-colors`}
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
            </a>
          ))}
        </BentoGrid>
      </Reveal>

      {/* Open source contributions */}
      {openSource.length > 0 && (
        <div className="mt-10 border-t border-rule pt-6">
          <h3 className="mb-4 font-display text-sm font-medium text-ink-muted">Open Source</h3>
          <div className="space-y-3">
            {openSource.map((contrib, i) => (
              <div key={i} className="flex gap-4">
                <div>
                  <p className="font-display text-[0.95rem] font-medium text-ink">{contrib.project}</p>
                  <p className="text-[0.9rem] text-ink-muted leading-tight">{contrib.contribution}</p>
                </div>
                <a
                  href={contrib.pr}
                  target="_blank"
                  rel="noreferrer"
                  className="label shrink-0 border-b border-rule-strong pb-1 text-ink transition-colors hover:border-accent hover:text-accent whitespace-nowrap"
                >
                  PR →
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </RowSection>
  );
}
