'use client';

import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectModal } from './ProjectModal';

export function SelectedWork() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const modalParam = params.get('modal');
    if (modalParam !== null) {
      const idx = Number(modalParam);
      const match = PROJECTS.find((p) => p.id === idx);
      if (match) setActiveProject(match);
    }
  }, []);

  const leftProjects = PROJECTS.filter((p) => p.column === 'left');
  const rightProjects = PROJECTS.filter((p) => p.column === 'right');

  const renderCard = (project: ProjectItem) => (
    <button
      key={project.id}
      type="button"
      onClick={() => setActiveProject(project)}
      aria-label={project.ariaLabel}
      className={`project-card relative block w-full cursor-pointer overflow-hidden rounded-[20px] border border-[var(--border)] bg-surface p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
        project.aspect === '4-3' ? 'aspect-[4/3]' : 'aspect-[4/5]'
      }`}
    >
      <div className="card-artwork h-full w-full will-change-transform">
        <ProjectArtwork artworkId={project.artworkId} />
      </div>
    </button>
  );

  return (
    <>
      <section
        id="work"
        className="border-t border-[var(--border)] py-[76px] sm:py-28"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))]">
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <h2 className="mb-2.5 text-[clamp(2.1rem,3.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.03em] text-ink">
                Selected <span className="serif-italic text-[1.12em]">Work</span>
              </h2>
              <p className="max-w-[520px] text-[1rem] text-ink-secondary">
                A few robotics and control projects &mdash; click any piece to
                read the story.
              </p>
            </div>
          </div>

          {/* Asymmetric staggered 2-column gallery with differential scroll parallax; ZERO wording on cards */}
          <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 sm:gap-9">
            <div
              data-parallax="-0.05"
              className="flex flex-col gap-6 will-change-transform sm:gap-9"
            >
              {leftProjects.map(renderCard)}
            </div>
            <div
              data-parallax="0.06"
              className="flex flex-col gap-6 will-change-transform sm:mt-[84px] sm:gap-9"
            >
              {rightProjects.map(renderCard)}
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
