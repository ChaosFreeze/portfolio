import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { JourneySection } from '@/components/JourneySection';
import { Navbar } from '@/components/Navbar';
import { ParallaxController } from '@/components/ParallaxController';
import { ProjectArtwork } from '@/components/ProjectArtwork';
import { ProjectModal } from '@/components/ProjectModal';
import { ResearchSection } from '@/components/ResearchSection';
import { ToolsSection } from '@/components/ToolsSection';
import { PROJECTS, type ProjectArtworkId } from '@/data/portfolio';

let mockPathname = '/';

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}));

describe('Navbar', () => {
  afterEach(() => {
    mockPathname = '/';
  });

  it('renders brand, primary section links, Blog link, and Resume CTA', () => {
    render(<Navbar />);

    const brandLink = screen.getByRole('link', { name: /Subin\s*\./ });
    expect(brandLink).toHaveAttribute('href', '/');
    expect(brandLink).toHaveTextContent('Subin.');
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute(
      'href',
      '/#work'
    );
    expect(screen.getByRole('link', { name: 'Tools' })).toHaveAttribute(
      'href',
      '/#tools'
    );
    expect(screen.getByRole('link', { name: 'Journey' })).toHaveAttribute(
      'href',
      '/#journey'
    );
    expect(screen.getByRole('link', { name: 'Research' })).toHaveAttribute(
      'href',
      '/#research'
    );
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '/#contact'
    );
    expect(screen.getByRole('link', { name: /Resume/ })).toHaveAttribute(
      'href',
      '/#contact'
    );

    const blogLinks = screen.getAllByRole('link', { name: 'Blog' });
    expect(blogLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of blogLinks) {
      expect(link).toHaveAttribute('href', '/blog');
      expect(link).not.toHaveAttribute('aria-current');
    }
  });

  it('marks Blog links active on /blog and /blog/[slug]', () => {
    mockPathname = '/blog/nav2-moveit2-sim-to-real-lessons';
    render(<Navbar />);

    const blogLinks = screen.getAllByRole('link', { name: 'Blog' });
    for (const link of blogLinks) {
      expect(link).toHaveAttribute('aria-current', 'page');
    }
  });
});

describe('Hero', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders standalone waving avatar layers and triggers wave on click and keyboard', () => {
    vi.useFakeTimers();
    render(<Hero />);

    const heading = screen.getByRole('heading', {
      level: 1,
      name: /Hi, I’m Subin\s*\./,
    });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Hi, I’m Subin.');

    const avatarButton = screen.getByRole('button', {
      name: "Wave hello to Subin's avatar",
    });
    expect(avatarButton).not.toHaveClass('is-waving');

    const bodyImg = screen.getByAltText('Subin Mohan Stanly Mohan waving hello');
    expect(bodyImg).toHaveAttribute('src', '/assets/avatar-body.png');

    fireEvent.click(avatarButton);
    expect(avatarButton).toHaveClass('is-waving');

    act(() => {
      vi.advanceTimersByTime(2100);
    });
    expect(avatarButton).not.toHaveClass('is-waving');

    fireEvent.keyDown(avatarButton, { key: 'Enter' });
    expect(avatarButton).toHaveClass('is-waving');

    act(() => {
      vi.advanceTimersByTime(2100);
    });
    expect(avatarButton).not.toHaveClass('is-waving');

    fireEvent.keyDown(avatarButton, { key: ' ' });
    expect(avatarButton).toHaveClass('is-waving');
  });
});

describe('ProjectArtwork', () => {
  const artworkIds: ProjectArtworkId[] = [
    'manipulator',
    'mpc-rover',
    'lidar-rig',
    'plc-cell',
  ];

  it.each(artworkIds)('renders hidden SVG illustration for %s', (artworkId) => {
    const { container } = render(
      <ProjectArtwork artworkId={artworkId} className="custom-art" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveClass('custom-art');
  });
});

describe('ProjectModal', () => {
  it('renders nothing when project is null', () => {
    const { container } = render(
      <ProjectModal project={null} onClose={vi.fn()} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('locks body scroll, renders details without literal HTML entities, and closes via button, Escape, and backdrop', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const project = PROJECTS[0];

    const { unmount } = render(
      <ProjectModal project={project} onClose={onClose} />
    );

    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(project.title)).toBeInTheDocument();
    expect(screen.getByText(project.challenge)).toBeInTheDocument();
    expect(screen.getByText(project.approach)).toBeInTheDocument();

    const githubLink = screen.getByRole('link', { name: /View on GitHub/ });
    expect(githubLink).toHaveTextContent('View on GitHub ↗');
    expect(githubLink.textContent).not.toContain('&nearr;');

    // Clicking inside the dialog content does not close
    await user.click(screen.getByText(project.title));
    expect(onClose).not.toHaveBeenCalled();

    // Pressing Escape closes
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);

    // Clicking close button closes
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(2);

    // Clicking backdrop closes
    await user.click(screen.getByRole('dialog'));
    expect(onClose).toHaveBeenCalledTimes(3);

    unmount();
    expect(document.body.style.overflow).toBe('');
  });
});

describe('ParallaxController', () => {
  afterEach(() => {
    window.history.pushState({}, '', '/');
    document.body.classList.remove('capture-mode');
  });

  it('enables capture-mode class when ?capture=1 is set and removes it on unmount', () => {
    window.history.pushState({}, '', '/?capture=1');
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');

    const { unmount } = render(
      <ParallaxController>
        <div data-parallax="-0.16">Layer</div>
      </ParallaxController>
    );

    expect(document.body).toHaveClass('capture-mode');
    expect(rafSpy).not.toHaveBeenCalled();

    unmount();
    expect(document.body).not.toHaveClass('capture-mode');
  });

  it('skips parallax animation when prefers-reduced-motion is enabled', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');

    render(
      <ParallaxController>
        <div data-parallax="-0.08" data-mouse="16">
          Avatar
        </div>
      </ParallaxController>
    );

    expect(rafSpy).not.toHaveBeenCalled();
  });

  it('updates transform on [data-parallax] elements when motion is allowed', () => {
    let queuedFrame: FrameRequestCallback | null = null;
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      queuedFrame = cb;
      return 42;
    });
    const cancelSpy = vi
      .spyOn(window, 'cancelAnimationFrame')
      .mockImplementation(() => {});

    const { unmount } = render(
      <ParallaxController>
        <div data-testid="layer" data-parallax="-0.1" data-mouse="20">
          Layer
        </div>
      </ParallaxController>
    );

    expect(queuedFrame).not.toBeNull();
    fireEvent.pointerMove(window, { clientX: 900, clientY: 300 });
    act(() => {
      queuedFrame?.(16);
    });

    const layer = screen.getByTestId('layer');
    expect(layer.style.transform).toContain('translate3d(');

    unmount();
    expect(cancelSpy).toHaveBeenCalledWith(42);
  });
});

describe('Editorial sections', () => {
  it('renders ToolsSection, JourneySection, ResearchSection, and Footer cleanly', () => {
    const { container } = render(
      <>
        <ToolsSection />
        <JourneySection />
        <ResearchSection />
        <Footer />
      </>
    );

    expect(screen.getByText('ROS 2 (Humble / Jazzy)')).toBeInTheDocument();
    expect(screen.getByText('M.Sc. Automation and Robotics')).toBeInTheDocument();
    expect(screen.getAllByText('placeholder')).toHaveLength(3);
    expect(
      screen.getByText(
        'Real-Time Nonlinear MPC for Mobile Robots Under Slip Uncertainty'
      )
    ).toBeInTheDocument();
    expect(screen.getByText('Subin Mohan Stanly Mohan')).toBeInTheDocument();
    expect(container.textContent).not.toContain('&nearr;');
  });
});
