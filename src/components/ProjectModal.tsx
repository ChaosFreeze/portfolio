'use client';

import { useEffect } from 'react';
import type { ProjectItem } from '@/data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0c]/80 p-6 backdrop-blur-[10px]"
    >
      <div className="max-h-[90vh] w-[min(820px,100%)] overflow-y-auto rounded-[22px] border border-[var(--border-strong)] bg-surface p-6 shadow-[0_36px_80px_rgba(0,0,0,0.72)] sm:p-9">
        <div className="mb-[18px] flex items-center justify-between">
          <span className="font-mono text-[0.78rem] text-ink-muted">
            {project.meta}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] text-[1.35rem] leading-none text-ink transition-colors duration-200 hover:bg-surface-elevated"
          >
            &times;
          </button>
        </div>

        <h2
          id="modalTitle"
          className="mb-3 text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.18] font-bold tracking-[-0.025em] text-ink"
        >
          {project.title}
        </h2>

        <p className="mb-6 text-[1.02rem] text-ink-secondary">{project.lead}</p>

        <div className="mb-7 max-h-[320px] overflow-hidden rounded-[14px] border border-[var(--border)]">
          <ProjectArtwork
            artworkId={project.artworkId}
            className="block h-[280px] w-full object-cover"
          />
        </div>

        <div className="mb-6 grid grid-cols-1 gap-7 sm:grid-cols-2">
          <div>
            <h4 className="mb-2 text-[0.9rem] font-semibold text-ink">
              The challenge
            </h4>
            <p className="text-[0.92rem] leading-[1.65] text-ink-secondary">
              {project.challenge}
            </p>
          </div>
          <div>
            <h4 className="mb-2 text-[0.9rem] font-semibold text-ink">
              How it works
            </h4>
            <p className="text-[0.92rem] leading-[1.65] text-ink-secondary">
              {project.approach}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 border-t border-[var(--border)] pt-[18px] pb-[26px]">
          {project.facts.map((fact) => (
            <span
              key={fact}
              className="rounded-full border border-[var(--border)] bg-surface-elevated px-3.5 py-1.5 text-[0.82rem] text-ink-secondary"
            >
              {fact}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-[26px] py-[13px] text-[0.94rem] font-semibold text-[#111113] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            View on GitHub &nearr;
          </a>
          <a
            href="#contact"
            onClick={onClose}
            className="border-b border-[var(--border-strong)] pb-[3px] text-[0.94rem] font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-white"
          >
            Ask about this project
          </a>
        </div>
      </div>
    </div>
  );
}
