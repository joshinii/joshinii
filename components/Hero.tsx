import { contact, heroFacts, positioning } from "@/content/profile";
import { CONTAINER } from "./Section";

/**
 * The hero opens on the most characteristic thing in her work: a queue that
 * used to take twenty minutes and now takes five. Everything else here is
 * quiet so that one number carries the page.
 */
export default function Hero() {
  return (
    <section id="top" className={`${CONTAINER} pt-12 pb-14 sm:pt-16 sm:pb-16`}>
      <p className="label text-ink-faint">
        {contact.role}
        <span className="mx-2 text-rule-strong">/</span>
        {contact.location}
      </p>

      <h1 className="mt-6 font-display text-[clamp(2rem,7.6vw,4.6rem)] leading-[1.02] font-normal tracking-[-0.01em] text-balance">
        Joshini M. Naagraj
      </h1>

      <p className="mt-7 max-w-[34ch] font-display text-2xl leading-[1.35] text-ink-muted italic sm:text-[1.75rem]">
        {positioning}
      </p>

      {/* Two key metrics: achievement headlines. */}
      <div className="mt-11 border-t border-rule pt-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {/* LTIMindtree: 75% improvement */}
          <div>
            <p className="font-mono text-[clamp(1.5rem,5vw,2.25rem)] leading-none tracking-tight text-accent">
              75%
            </p>
            <p className="label mt-3 text-ink-faint">Latency improvement</p>
            <p className="text-[0.98rem] leading-[1.6] text-ink-muted mt-2 max-w-[48ch]">
              Monolith to Kafka microservices at LTIMindtree
            </p>
          </div>

          {/* Accenture: 60% improvement */}
          <div>
            <p className="font-mono text-[clamp(1.5rem,5vw,2.25rem)] leading-none tracking-tight text-accent">
              60%
            </p>
            <p className="label mt-3 text-ink-faint">Database query improvement</p>
            <p className="text-[0.98rem] leading-[1.6] text-ink-muted mt-2 max-w-[48ch]">
              Enterprise backend optimization at Accenture
            </p>
          </div>
        </div>
      </div>

      {/*
        The four things a recruiter screens on, above the fold. Mono label
        voice, hairline rules — a specification, not a stat-tile row.
      */}
      <dl className="mt-10 grid gap-x-10 border-t border-rule sm:grid-cols-2">
        {heroFacts.map((fact) => (
          <div
            key={fact.term}
            className="flex flex-col gap-1 border-b border-rule py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
          >
            <dt className="label shrink-0 text-ink-faint sm:w-[5.5rem]">
              {fact.term}
            </dt>
            <dd className="font-mono text-[0.8rem] leading-[1.5] text-ink-muted">
              {fact.detail}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a
          href={contact.resume}
          download
          className="label bg-accent px-5 py-3.5 text-paper transition-opacity hover:opacity-85"
        >
          Download résumé
        </a>
        <a
          href={`mailto:${contact.email}`}
          className="label border-b border-rule-strong pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {contact.email}
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noreferrer"
          className="label border-b border-rule-strong pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
        >
          LinkedIn
        </a>
        {contact.github && (
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="label border-b border-rule-strong pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
          >
            GitHub
          </a>
        )}
      </div>
    </section>
  );
}
