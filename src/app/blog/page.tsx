import type { Metadata } from 'next';
import Link from 'next/link';
import { BlogList } from '@/components/BlogList';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { BLOG_POSTS } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Blog — Subin Mohan Stanly Mohan',
  description:
    'Engineering notes on ROS 2, nonlinear optimal control, 3D LiDAR SLAM, and industrial automation from M.Sc. Automation & Robotics at TU Dortmund.',
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-[72px] sm:py-24">
          <div className="mx-auto w-[min(1160px,calc(100%-48px))]">
            <div className="mb-14 max-w-[660px]">
              <Link
                href="/"
                className="mb-7 inline-flex items-center gap-2 text-[0.88rem] text-ink-muted transition-colors duration-200 hover:text-ink"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Back to portfolio</span>
              </Link>

              <h1 className="mb-4 text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1.06] font-bold tracking-[-0.035em] text-ink">
                Engineering{' '}
                <span className="serif-italic text-[1.1em]">Blog</span>
              </h1>
              <p className="text-[1.04rem] leading-[1.7] text-ink-secondary">
                Field notes on ROS 2, optimal control, 3D perception, and the
                practical details of moving algorithms from simulation onto real
                hardware.
              </p>
            </div>

            <BlogList posts={BLOG_POSTS} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
