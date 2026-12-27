'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogPost,
} from '@/data/blog';

interface BlogListProps {
  posts: BlogPost[];
}

export function BlogList({ posts }: BlogListProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | BlogCategory
  >('All');

  const visiblePosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  const filterTabs: Array<'All' | BlogCategory> = ['All', ...BLOG_CATEGORIES];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter blog posts by topic"
        className="mb-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[var(--border)] pb-4"
      >
        {filterTabs.map((category) => {
          const active = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`relative cursor-pointer pb-1 text-[0.92rem] transition-colors duration-200 ${
                active
                  ? 'font-medium text-ink after:absolute after:-bottom-[17px] after:left-0 after:right-0 after:h-[1.5px] after:bg-accent'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col">
        {visiblePosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group grid grid-cols-1 items-start gap-3 border-t border-[var(--border)] py-8 first:border-t-0 last:border-b sm:grid-cols-[200px_minmax(0,1fr)_32px] sm:gap-8"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1 font-mono text-[0.8rem] text-ink-muted sm:flex-col sm:items-start">
              <time dateTime={post.isoDate}>{post.date}</time>
              <span className="text-ink-muted/60 sm:hidden">·</span>
              <span>
                {post.category} · {post.readTime}
              </span>
            </div>

            <div>
              <h2 className="mb-2.5 text-[1.24rem] leading-[1.3] font-semibold tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-white">
                {post.title}
              </h2>
              <p className="mb-3.5 max-w-[640px] text-[0.95rem] leading-[1.68] text-ink-secondary">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.76rem] text-ink-muted">
                {post.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <span
              aria-hidden="true"
              className="hidden pt-1 text-[1.2rem] text-ink-muted transition-all duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-accent sm:inline-block"
            >
              ↗
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
