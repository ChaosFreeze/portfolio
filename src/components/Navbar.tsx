'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PROFILE } from '@/data/portfolio';

const NAV_ITEMS = [
  { label: 'Work', href: '/#work' },
  { label: 'Tools', href: '/#tools' },
  { label: 'Journey', href: '/#journey' },
  { label: 'Research', href: '/#research' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const isBlogActive = pathname?.startsWith('/blog') ?? false;

  return (
    <header
      id="top"
      className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#111113]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[68px] w-[min(1160px,calc(100%-48px))] items-center justify-between gap-6">
        <Link
          href="/"
          className="text-[1.15rem] font-bold tracking-[-0.02em] text-ink"
        >
          {PROFILE.brand}
          <span className="text-accent">.</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-[0.92rem] text-ink-secondary sm:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === '/blog' && isBlogActive;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative transition-colors duration-200 hover:text-ink ${
                  isActive
                    ? 'font-medium text-ink after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-[1.5px] after:bg-accent'
                    : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/blog"
            aria-current={isBlogActive ? 'page' : undefined}
            className={`text-[0.9rem] transition-colors duration-200 hover:text-ink sm:hidden ${
              isBlogActive ? 'font-medium text-ink' : 'text-ink-secondary'
            }`}
          >
            Blog
          </Link>
          <Link
            href="/#contact"
            className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-[0.88rem] font-medium text-ink transition-colors duration-200 hover:border-[rgba(243,241,236,0.32)] hover:bg-surface-elevated"
          >
            Resume ↗
          </Link>
        </div>
      </div>
    </header>
  );
}
