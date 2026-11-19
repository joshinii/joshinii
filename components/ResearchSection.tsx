import { work } from "@/content/profile";
import { RowSection } from "./Section";
import WorkItem from "./WorkItem";

/**
 * Expandable section for research and recent academic work.
 * Keeps CS30 discoverable but visually de-emphasized (behind expandable).
 */
export default function ResearchSection() {
  // CS30 is the research/current project — find it in the work array
  const cs30Item = work.find((item) => item.id === "cs30");

  if (!cs30Item) return null;

  return (
    <RowSection id="research" label="Research & Recent" tone="surface">
      <details className="border-t border-rule pt-6">
        <summary className="label font-medium cursor-pointer select-none hover:text-accent transition-colors flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block transition-transform"
            style={{ transformOrigin: "center", fontSize: "0.9rem" }}
          >
            ▶
          </span>
          Current academic work at SJSU
        </summary>

        <div className="mt-8 space-y-16">
          <p className="max-w-[64ch] text-[0.98rem] leading-[1.6] text-ink-muted">
            While pursuing an M.S. in Software Engineering, I'm building production systems that demonstrate cloud infrastructure, secure coding practices, and scalable system design.
          </p>

          <ol className="space-y-16">
            <WorkItem item={cs30Item} />
          </ol>
        </div>
      </details>
    </RowSection>
  );
}
