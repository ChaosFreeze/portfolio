import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import BlogPage from '@/app/blog/page';
import BlogPostPage, {
  generateMetadata,
  generateStaticParams,
} from '@/app/blog/[slug]/page';
import { BLOG_POSTS } from '@/data/blog';

let mockPathname = '/blog';
const mockNotFound = vi.fn(() => {
  throw new Error('NEXT_NOT_FOUND');
});

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
  notFound: () => mockNotFound(),
}));

describe('BlogPage integration (/blog)', () => {
  afterEach(() => {
    mockPathname = '/blog';
  });

  it('renders navbar with active Blog state, all posts, and filters cleanly by category', async () => {
    const user = userEvent.setup();
    const { container } = render(<BlogPage />);

    // Active Blog state in Navbar
    for (const link of screen.getAllByRole('link', { name: 'Blog' })) {
      expect(link).toHaveAttribute('aria-current', 'page');
    }

    expect(
      screen.getByRole('heading', { level: 1, name: /Engineering Blog/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Back to portfolio/i })
    ).toHaveAttribute('href', '/');

    // All 4 posts shown initially, with clean arrow glyphs
    for (const post of BLOG_POSTS) {
      const link = screen.getByRole('link', {
        name: new RegExp(post.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
      });
      expect(link).toHaveAttribute('href', `/blog/${post.slug}`);
    }
    expect(container.textContent).not.toContain('&nearr;');

    // Filter to Control
    const controlTab = screen.getByRole('tab', { name: 'Control' });
    await user.click(controlTab);
    expect(controlTab).toHaveAttribute('aria-selected', 'true');

    const main = screen.getByRole('main');
    const postHeadingsAfterControl = within(main).getAllByRole('heading', {
      level: 2,
    });
    expect(postHeadingsAfterControl).toHaveLength(1);
    expect(postHeadingsAfterControl[0]).toHaveTextContent(
      'Keeping a CasADi Nonlinear MPC Loop Inside a 100 Hz Budget'
    );

    // Switch to Industrial
    const industrialTab = screen.getByRole('tab', { name: 'Industrial' });
    await user.click(industrialTab);
    expect(industrialTab).toHaveAttribute('aria-selected', 'true');
    expect(
      within(main).getByRole('heading', {
        level: 2,
        name: 'Bridging Siemens TIA Portal PLCs and ROS 2 Over OPC-UA',
      })
    ).toBeInTheDocument();

    // Reset to All
    await user.click(screen.getByRole('tab', { name: 'All' }));
    expect(within(main).getAllByRole('heading', { level: 2 })).toHaveLength(
      BLOG_POSTS.length
    );
  });
});

describe('BlogPostPage integration (/blog/[slug])', () => {
  afterEach(() => {
    mockPathname = '/blog';
    mockNotFound.mockClear();
  });

  it('exports static params for every blog post', () => {
    expect(generateStaticParams()).toEqual(
      BLOG_POSTS.map((post) => ({ slug: post.slug }))
    );
  });

  it('generates post-specific metadata and fallback metadata for unknown slugs', async () => {
    const first = BLOG_POSTS[0];
    const validMeta = await generateMetadata({
      params: Promise.resolve({ slug: first.slug }),
    });
    expect(validMeta.title).toContain(first.title);
    expect(validMeta.description).toBe(first.excerpt);

    const missingMeta = await generateMetadata({
      params: Promise.resolve({ slug: 'missing-post' }),
    });
    expect(missingMeta.title).toContain('Post Not Found');
  });

  it('renders article blocks, callouts, code snippets, and newer/older navigation accurately', async () => {
    // First post: should have Older note only
    mockPathname = `/blog/${BLOG_POSTS[0].slug}`;
    const firstElement = await BlogPostPage({
      params: Promise.resolve({ slug: BLOG_POSTS[0].slug }),
    });
    const { unmount } = render(firstElement);

    expect(
      screen.getByRole('heading', { level: 1, name: BLOG_POSTS[0].title })
    ).toBeInTheDocument();
    expect(screen.getByText(/transform_tolerance: 0\.15/)).toBeInTheDocument();
    expect(screen.getByText('Key takeaway')).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /Newer note/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: new RegExp(BLOG_POSTS[1].title) })
    ).toHaveAttribute('href', `/blog/${BLOG_POSTS[1].slug}`);
    unmount();

    // Middle post: should have both Newer and Older navigation links
    const middle = BLOG_POSTS[1];
    mockPathname = `/blog/${middle.slug}`;
    const middleElement = await BlogPostPage({
      params: Promise.resolve({ slug: middle.slug }),
    });
    const middleRender = render(middleElement);

    expect(
      screen.getByRole('link', {
        name: new RegExp(
          BLOG_POSTS[0].title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        ),
      })
    ).toHaveAttribute('href', `/blog/${BLOG_POSTS[0].slug}`);
    expect(
      screen.getByRole('link', { name: new RegExp(BLOG_POSTS[2].title) })
    ).toHaveAttribute('href', `/blog/${BLOG_POSTS[2].slug}`);
    middleRender.unmount();

    // Last post: should have Newer note only
    const last = BLOG_POSTS[BLOG_POSTS.length - 1];
    mockPathname = `/blog/${last.slug}`;
    const lastElement = await BlogPostPage({
      params: Promise.resolve({ slug: last.slug }),
    });
    render(lastElement);

    expect(
      screen.getByRole('link', {
        name: new RegExp(BLOG_POSTS[BLOG_POSTS.length - 2].title),
      })
    ).toHaveAttribute('href', `/blog/${BLOG_POSTS[BLOG_POSTS.length - 2].slug}`);
    expect(
      screen.queryByRole('link', { name: /Older note/i })
    ).not.toBeInTheDocument();
  });

  it('invokes notFound() for an unknown slug', async () => {
    await expect(
      BlogPostPage({
        params: Promise.resolve({ slug: 'non-existent-slug' }),
      })
    ).rejects.toThrow('NEXT_NOT_FOUND');

    expect(mockNotFound).toHaveBeenCalledTimes(1);
  });
});
