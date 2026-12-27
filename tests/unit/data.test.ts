import { describe, expect, it } from 'vitest';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  getBlogPostBySlug,
} from '@/data/blog';
import {
  JOURNEY_ENTRIES,
  PROFILE,
  PROJECTS,
  RESEARCH_ITEMS,
  SOCIAL_LINKS,
  TOOL_CATEGORIES,
} from '@/data/portfolio';

describe('portfolio data integrity', () => {
  it('defines owner identity and TU Dortmund program details', () => {
    expect(PROFILE.brand).toBe('Subin');
    expect(PROFILE.fullName).toBe('Subin Mohan Stanly Mohan');
    expect(PROFILE.programLine).toContain('TU Dortmund');
    expect(PROFILE.location).toContain('Dortmund');
  });

  it('defines 4 well-formed projects balanced across left and right columns', () => {
    expect(PROJECTS).toHaveLength(4);

    const ids = PROJECTS.map((p) => p.id);
    expect(ids).toEqual([0, 1, 2, 3]);

    const leftCount = PROJECTS.filter((p) => p.column === 'left').length;
    const rightCount = PROJECTS.filter((p) => p.column === 'right').length;
    expect(leftCount).toBe(2);
    expect(rightCount).toBe(2);

    for (const project of PROJECTS) {
      expect(project.ariaLabel.length).toBeGreaterThan(10);
      expect(project.title.length).toBeGreaterThan(5);
      expect(project.challenge.length).toBeGreaterThan(10);
      expect(project.approach.length).toBeGreaterThan(10);
      expect(project.facts.length).toBeGreaterThanOrEqual(3);
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it('defines non-empty tool categories, journey entries, research items, and social links', () => {
    expect(TOOL_CATEGORIES).toHaveLength(4);
    for (const category of TOOL_CATEGORIES) {
      expect(category.title.length).toBeGreaterThan(0);
      expect(category.items.length).toBeGreaterThanOrEqual(3);
    }

    expect(JOURNEY_ENTRIES.length).toBeGreaterThanOrEqual(4);
    expect(JOURNEY_ENTRIES[0].role).toContain('M.Sc. Automation and Robotics');
    expect(JOURNEY_ENTRIES[0].isPlaceholder).toBeFalsy();

    expect(RESEARCH_ITEMS.length).toBeGreaterThanOrEqual(2);
    expect(SOCIAL_LINKS.map((s) => s.label)).toEqual([
      'Email',
      'GitHub',
      'LinkedIn',
      'Google Scholar',
    ]);
  });
});

describe('blog data integrity', () => {
  it('defines posts with unique slugs, valid ISO dates, known categories, and content blocks', () => {
    expect(BLOG_POSTS.length).toBeGreaterThanOrEqual(4);

    const slugs = new Set<string>();
    for (const post of BLOG_POSTS) {
      expect(slugs.has(post.slug)).toBe(false);
      slugs.add(post.slug);

      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
      expect(post.isoDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(BLOG_CATEGORIES).toContain(post.category);
      expect(post.tags.length).toBeGreaterThanOrEqual(2);
      expect(post.content.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('resolves posts by slug and returns undefined for missing slugs', () => {
    const first = BLOG_POSTS[0];
    expect(getBlogPostBySlug(first.slug)).toEqual(first);
    expect(getBlogPostBySlug('does-not-exist')).toBeUndefined();
  });
});
