import { PROFILE } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-9 text-[0.86rem] text-ink-muted">
      <div className="mx-auto flex w-[min(1160px,calc(100%-48px))] items-center justify-between gap-4">
        <span>{PROFILE.fullName}</span>
        <span>{PROFILE.location}</span>
      </div>
    </footer>
  );
}
