import { RESEARCH_ITEMS } from '@/data/portfolio';

export function ResearchSection() {
  return (
    <section
      id="research"
      className="border-t border-[var(--border)] py-[76px] sm:py-28"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))]">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <h2 className="mb-2.5 text-[clamp(2.1rem,3.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.03em] text-ink">
              Research &amp;{' '}
              <span className="serif-italic text-[1.12em]">Notes</span>
            </h2>
            <p className="max-w-[520px] text-[1rem] text-ink-secondary">
              Seminar papers, lab benchmarks, and open-source write-ups.
            </p>
          </div>
        </div>

        <div className="flex flex-col">
          {RESEARCH_ITEMS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group grid grid-cols-1 items-start gap-2 border-t border-[var(--border)] py-7 last:border-b sm:grid-cols-[200px_minmax(0,1fr)_32px] sm:gap-8"
            >
              <div className="pt-1 font-mono text-[0.8rem] text-ink-muted">
                <span>{item.meta}</span>
              </div>
              <div>
                <h3 className="mb-2 text-[1.12rem] font-semibold text-ink transition-colors duration-200 group-hover:text-white">
                  {item.title}
                </h3>
                <p className="max-w-[620px] text-[0.94rem] text-ink-secondary">
                  {item.summary}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="hidden text-[1.25rem] text-ink-muted transition-all duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-accent sm:inline-block"
              >
                &nearr;
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
