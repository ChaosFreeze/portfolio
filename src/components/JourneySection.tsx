import { JOURNEY_ENTRIES } from '@/data/portfolio';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="border-t border-[var(--border)] py-[76px] sm:py-28"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))]">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <h2 className="mb-2.5 text-[clamp(2.1rem,3.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.03em] text-ink">
              Journey
            </h2>
            <p className="max-w-[520px] text-[1rem] text-ink-secondary">
              Studies at TU Dortmund and hands-on engineering along the way.
            </p>
          </div>
        </div>

        <div className="flex flex-col">
          {JOURNEY_ENTRIES.map((entry, idx) => (
            <article
              key={`${entry.role}-${idx}`}
              className="grid grid-cols-1 gap-2 border-t border-[var(--border)] py-7 last:border-b sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8"
            >
              <span className="pt-1 font-mono text-[0.82rem] text-ink-muted">
                {entry.year}
              </span>
              <div>
                <h3 className="mb-1 flex flex-wrap items-center gap-2.5 text-[1.15rem] font-semibold text-ink">
                  {entry.role}
                  {entry.isPlaceholder && (
                    <span className="rounded-full border border-[var(--border)] px-2 py-0.5 font-mono text-[0.7rem] font-normal text-ink-muted">
                      placeholder
                    </span>
                  )}
                </h3>
                <p className="mb-2 text-[0.94rem] text-ink-secondary">
                  {entry.organization}
                </p>
                <p className="max-w-[620px] text-[0.94rem] text-ink-muted">
                  {entry.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
