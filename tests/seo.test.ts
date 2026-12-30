import { describe, expect, it } from 'vitest';

import {
  SITE_NAME,
  buildAlternateLinks,
  buildProjectJsonLd,
  buildWebsiteJsonLd,
  formatPageTitle,
  toAbsoluteUrl,
} from '../src/lib/seo';

describe('formatPageTitle', () => {
  it('returns just Jorbuild when no page title is passed', () => {
    expect(formatPageTitle()).toBe(SITE_NAME);
    expect(formatPageTitle('')).toBe(SITE_NAME);
    expect(formatPageTitle('Jorbuild')).toBe(SITE_NAME);
  });

  it('appends Jorbuild after a middle dot on detail pages', () => {
    expect(formatPageTitle('Jorbites Trophy')).toBe('Jorbites Trophy · Jorbuild');
  });
});

describe('toAbsoluteUrl', () => {
  it('resolves root-relative paths against the site origin', () => {
    expect(toAbsoluteUrl('/projects/trophy', 'https://jorbuild.vercel.app')).toBe(
      'https://jorbuild.vercel.app/projects/trophy',
    );
    expect(toAbsoluteUrl('/_astro/hero.jpg', new URL('https://jorbuild.vercel.app/'))).toBe(
      'https://jorbuild.vercel.app/_astro/hero.jpg',
    );
  });

  it('preserves already absolute URLs', () => {
    expect(toAbsoluteUrl('https://cdn.example.com/img.jpg', 'https://jorbuild.vercel.app')).toBe(
      'https://cdn.example.com/img.jpg',
    );
  });
});

describe('buildAlternateLinks', () => {
  it('generates hreflang links for en, es, ca, and x-default', () => {
    expect(buildAlternateLinks('/es/projects/trophy', 'https://jorbuild.vercel.app')).toEqual([
      { hreflang: 'en', href: 'https://jorbuild.vercel.app/projects/trophy' },
      { hreflang: 'es', href: 'https://jorbuild.vercel.app/es/projects/trophy' },
      { hreflang: 'ca', href: 'https://jorbuild.vercel.app/ca/projects/trophy' },
      { hreflang: 'x-default', href: 'https://jorbuild.vercel.app/projects/trophy' },
    ]);
  });
});

describe('buildWebsiteJsonLd', () => {
  it('creates a valid WebSite JSON-LD object with author links', () => {
    const data = buildWebsiteJsonLd('https://jorbuild.vercel.app', '3D printing build log');
    expect(data).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Jorbuild',
      url: 'https://jorbuild.vercel.app/',
      inLanguage: 'en',
      description: '3D printing build log',
      author: {
        '@type': 'Person',
        url: 'https://github.com/jorbush',
        sameAs: ['https://github.com/jorbush', 'https://makerworld.com/en/@jorbush'],
      },
    });
  });
});

describe('buildProjectJsonLd', () => {
  it('builds CreativeWork and BreadcrumbList graph entries', () => {
    const graph = buildProjectJsonLd({
      siteUrl: 'https://jorbuild.vercel.app',
      slug: 'bag-clips',
      title: 'Jorbites Bag Clips',
      description: 'Compliant living-hinge clips',
      imageUrl: 'https://jorbuild.vercel.app/_astro/bag-clip.jpg',
      datePublished: new Date('2026-12-24'),
      category: 'Kitchen & cooking',
      material: 'PETG',
      sourceUrl: 'https://github.com/jorbites/3d-models/tree/main/bag-clips',
      videoUrl: 'https://www.youtube.com/shorts/tncIkb8BemQ',
    });

    const items = graph['@graph'] as Array<Record<string, unknown>>;
    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({
      '@type': 'CreativeWork',
      name: 'Jorbites Bag Clips',
      url: 'https://jorbuild.vercel.app/projects/bag-clips',
      datePublished: '2026-12-24',
      sameAs: 'https://github.com/jorbites/3d-models/tree/main/bag-clips',
    });
    expect(items[1]).toMatchObject({
      '@type': 'BreadcrumbList',
    });
  });
});
