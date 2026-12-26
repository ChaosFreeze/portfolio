import { PROFILE } from '@/data/portfolio';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Tools', href: '#tools' },
  { label: 'Journey', href: '#journey' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  return (
    <header
      id="top"
      className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#111113]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[68px] w-[min(1160px,calc(100%-48px))] items-center justify-between gap-6">
        <a
          href="#top"
          className="text-[1.15rem] font-bold tracking-[-0.02em] text-ink"
        >
          {PROFILE.brand}
          <span className="text-accent">.</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-[0.92rem] text-ink-secondary sm:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-200 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-[0.88rem] font-medium text-ink transition-colors duration-200 hover:border-[rgba(243,241,236,0.32)] hover:bg-surface-elevated"
        >
          Resume ↗
        </a>
      </div>
    </header>
  );
}
