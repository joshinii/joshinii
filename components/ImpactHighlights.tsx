import { RowSection } from "./Section";
import { BentoGrid, BentoCard } from "./BentoGrid";
import Reveal from "./Reveal";

/**
 * Frontloads recruiter-critical achievements. Two cards showing the strongest
 * metrics (75% and 60%) with direct narratives of how they were achieved.
 */
export default function ImpactHighlights() {
  return (
    <RowSection id="impact" label="Impact" tone="surface">
      <Reveal>
        <BentoGrid className="sm:grid-cols-2">
          {/* LTIMindtree: 75% improvement */}
          <BentoCard size="large">
            <div className="mb-4 pb-4 border-b border-rule">
              <p className="text-5xl font-bold text-accent mb-2">75%</p>
              <p className="label text-ink-muted">Latency improvement</p>
            </div>
            <h3 className="font-display text-[1.15rem] leading-tight font-medium mb-2">
              Monolith to Kafka microservices
            </h3>
            <p className="label text-ink-faint mb-3">
              LTIMindtree · Nov 2022–Aug 2024
            </p>
            <p className="text-[0.98rem] leading-[1.6] text-ink-muted mb-4 flex-1">
              Converted a monolithic Java application into two Spring Boot microservices with Kafka-based inter-service communication. Processing 500 messages reduced from 20 minutes to 5 minutes.
            </p>
            <p className="label text-ink-faint">
              Java · Spring Boot · Kafka · Jenkins · OpenShift
            </p>
          </BentoCard>

          {/* Accenture: 60% improvement */}
          <BentoCard size="large">
            <div className="mb-4 pb-4 border-b border-rule">
              <p className="text-5xl font-bold text-accent mb-2">60%</p>
              <p className="label text-ink-muted">Database query improvement</p>
            </div>
            <h3 className="font-display text-[1.15rem] leading-tight font-medium mb-2">
              Enterprise backend at scale
            </h3>
            <p className="label text-ink-faint mb-3">
              Accenture · Jan 2020–Nov 2022
            </p>
            <p className="text-[0.98rem] leading-[1.6] text-ink-muted mb-4 flex-1">
              Built and optimized backend services across Oracle, MongoDB, Postgres, and DB2. MongoDB response time improved from 5 seconds to 2 seconds through indexing and query diagnostics.
            </p>
            <p className="label text-ink-faint">
              Java · Oracle · MongoDB · Postgres · DB2 · Azure
            </p>
          </BentoCard>
        </BentoGrid>
      </Reveal>
    </RowSection>
  );
}
