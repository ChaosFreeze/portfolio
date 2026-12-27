import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blog';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found — Subin Mohan Stanly Mohan',
    };
  }

  return {
    title: `${post.title} — Subin Mohan Stanly Mohan`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const postIndex = BLOG_POSTS.findIndex((item) => item.slug === slug);

  if (postIndex === -1) {
    notFound();
  }

  const post = BLOG_POSTS[postIndex];
  const newerPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const olderPost =
    postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <article className="py-[72px] sm:py-24">
          <div className="mx-auto w-[min(740px,calc(100%-48px))]">
            <Link
              href="/blog"
              className="mb-8 inline-flex items-center gap-2 text-[0.88rem] text-ink-muted transition-colors duration-200 hover:text-ink"
            >
              <span aria-hidden="true">&larr;</span>
              <span>All posts</span>
            </Link>

            <header className="mb-10 border-b border-[var(--border)] pb-9">
              <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.8rem] text-ink-muted">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.isoDate}>{post.date}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h1 className="mb-5 text-[clamp(2rem,4vw,2.95rem)] leading-[1.12] font-bold tracking-[-0.03em] text-ink">
                {post.title}
              </h1>

              <p className="text-[1.08rem] leading-[1.72] text-ink-secondary">
                {post.lead}
              </p>
            </header>

            <div className="space-y-6 text-[1.01rem] leading-[1.78] text-ink-secondary">
              {post.content.map((block, index) => {
                if (block.type === 'heading') {
                  return (
                    <h2
                      key={index}
                      className="pt-4 text-[1.35rem] leading-[1.28] font-semibold tracking-[-0.02em] text-ink"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === 'code') {
                  return (
                    <div
                      key={index}
                      className="overflow-x-auto rounded-xl border border-[var(--border)] bg-surface p-5"
                    >
                      <pre className="font-mono text-[0.84rem] leading-[1.65] text-ink">
                        <code>{block.code}</code>
                      </pre>
                    </div>
                  );
                }

                if (block.type === 'list') {
                  return (
                    <ul
                      key={index}
                      className="space-y-3 pl-5 marker:text-accent list-disc"
                    >
                      {block.items.map((item) => (
                        <li key={item} className="pl-1">
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === 'note') {
                  return (
                    <aside
                      key={index}
                      className="border-l-2 border-accent bg-surface/60 px-5 py-4 text-[0.95rem] leading-[1.7]"
                    >
                      {block.title && (
                        <p className="mb-1 font-medium text-ink">
                          {block.title}
                        </p>
                      )}
                      <p className="text-ink-secondary">{block.text}</p>
                    </aside>
                  );
                }

                return <p key={index}>{block.text}</p>;
              })}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-7">
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.78rem] text-ink-muted">
                {post.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <Link
                href="/#contact"
                className="text-[0.9rem] text-ink-secondary transition-colors duration-200 hover:text-ink"
              >
                Questions or feedback? Say hello &rarr;
              </Link>
            </div>

            {(newerPost || olderPost) && (
              <nav
                aria-label="More blog posts"
                className="mt-10 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
              >
                {newerPost ? (
                  <Link
                    href={`/blog/${newerPost.slug}`}
                    className="group rounded-xl border border-[var(--border)] p-5 transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-surface/60"
                  >
                    <span className="mb-1.5 block font-mono text-[0.75rem] text-ink-muted">
                      &larr; Newer note
                    </span>
                    <span className="block text-[0.96rem] font-medium text-ink transition-colors duration-200 group-hover:text-white">
                      {newerPost.title}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {olderPost && (
                  <Link
                    href={`/blog/${olderPost.slug}`}
                    className="group rounded-xl border border-[var(--border)] p-5 text-left transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-surface/60 sm:text-right"
                  >
                    <span className="mb-1.5 block font-mono text-[0.75rem] text-ink-muted">
                      Older note &rarr;
                    </span>
                    <span className="block text-[0.96rem] font-medium text-ink transition-colors duration-200 group-hover:text-white">
                      {olderPost.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
