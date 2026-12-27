import { afterEach, describe, expect, it, vi } from 'vitest';

describe('assetPath', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('normalizes leading slashes when NEXT_PUBLIC_BASE_PATH is empty', async () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '');
    vi.resetModules();
    const { assetPath } = await import('@/lib/assets');

    expect(assetPath('/assets/avatar-body.png')).toBe('/assets/avatar-body.png');
    expect(assetPath('assets/avatar-hand.png')).toBe('/assets/avatar-hand.png');
  });

  it('prepends NEXT_PUBLIC_BASE_PATH for GitHub Pages static exports', async () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/portfolio');
    vi.resetModules();
    const { assetPath } = await import('@/lib/assets');

    expect(assetPath('/assets/avatar-body.png')).toBe(
      '/portfolio/assets/avatar-body.png'
    );
    expect(assetPath('assets/avatar-hand.png')).toBe(
      '/portfolio/assets/avatar-hand.png'
    );
  });
});
