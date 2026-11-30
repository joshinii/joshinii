import { CONTAINER } from "./Section";

export default function ArchitectureHero() {
  return (
    <section id="arch-hero" className={`${CONTAINER} pt-12 pb-10 sm:pt-16 sm:pb-14`}>
      <h1 className="font-display text-[clamp(2rem,5.5vw,3.5rem)] leading-tight font-normal tracking-[-0.01em] text-balance">
        My work as interconnected systems
      </h1>

      <p className="mt-6 max-w-[60ch] text-[1.05rem] leading-[1.6] text-ink-muted">
        From backend systems engineer to full-stack architect ready to integrate AI. Each project shows the layers
        I've built across: frontend interfaces, resilient backends, ML/AI pipelines, and cloud infrastructure.
      </p>

      <div className="mt-8 flex flex-wrap gap-6 border-t border-rule pt-6">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[1.5rem] font-semibold tracking-tight text-accent">4</span>
            <span className="label text-ink-muted">Architecture layers</span>
          </div>
          <p className="label mt-1 text-ink-faint">Frontend · Backend · AI/ML · Infrastructure</p>
        </div>

        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[1.5rem] font-semibold tracking-tight text-accent">6</span>
            <span className="label text-ink-muted">Interconnected projects</span>
          </div>
          <p className="label mt-1 text-ink-faint">Roles · Research · Side projects</p>
        </div>

        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[1.5rem] font-semibold tracking-tight text-accent">9</span>
            <span className="label text-ink-muted">Years building systems</span>
          </div>
          <p className="label mt-1 text-ink-faint">2017 → present</p>
        </div>
      </div>
    </section>
  );
}
