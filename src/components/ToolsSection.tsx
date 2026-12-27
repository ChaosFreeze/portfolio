import { TOOL_CATEGORIES } from '@/data/portfolio';

export function ToolsSection() {
  return (
    <section
      id="tools"
      className="border-t border-[var(--border)] py-[76px] sm:py-28"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))]">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <h2 className="mb-2.5 text-[clamp(2.1rem,3.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.03em] text-ink">
              What I <span className="serif-italic text-[1.12em]">work with</span>
            </h2>
            <p className="max-w-[520px] text-[1rem] text-ink-secondary">
              The software, math, and hardware stack I use day to day.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {TOOL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="border-t border-[var(--border-strong)] pt-[22px]"
            >
              <h3 className="mb-[18px] text-[1.02rem] font-semibold text-ink">
                {category.title}
              </h3>
              <ul className="flex flex-col gap-2.5 text-[0.94rem] text-ink-secondary">
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
