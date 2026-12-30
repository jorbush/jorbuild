import {
  DEFAULT_LOCALE,
  LOCALES,
  type Locale,
  getHomePath,
  getProjectPath,
  localizePath,
} from '../i18n/ui';

export const SITE_NAME = 'Jorbuild';
export const DEFAULT_SITE_URL = 'https://jorbuild.vercel.app';
export const DEFAULT_DESCRIPTION = 'Things that I have built with my 3D printer';

export const SITE_LINKS = {
  makerworld: 'https://makerworld.com/en/@jorbush',
  github: 'https://github.com/jorbush',
  sourceRepo: 'https://github.com/jorbush/jorbuild',
} as const;

export function formatPageTitle(pageTitle?: string): string {
  const trimmed = pageTitle?.trim();
  if (!trimmed || trimmed === SITE_NAME) {
    return SITE_NAME;
  }
  return `${trimmed} · ${SITE_NAME}`;
}

export function toAbsoluteUrl(
  pathOrUrl: string,
  siteBase: string | URL = DEFAULT_SITE_URL,
): string {
  try {
    return new URL(pathOrUrl, siteBase).toString();
  } catch {
    return pathOrUrl;
  }
}

export function buildAlternateLinks(
  pathname: string,
  siteBase: string | URL = DEFAULT_SITE_URL,
): Array<{ hreflang: string; href: string }> {
  const alternates: Array<{ hreflang: string; href: string }> = LOCALES.map((locale) => ({
    hreflang: locale,
    href: toAbsoluteUrl(localizePath(pathname, locale), siteBase),
  }));

  alternates.push({
    hreflang: 'x-default',
    href: toAbsoluteUrl(localizePath(pathname, DEFAULT_LOCALE), siteBase),
  });

  return alternates;
}

export function buildWebsiteJsonLd(
  siteUrl: string,
  description: string,
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: toAbsoluteUrl(getHomePath(locale), siteUrl),
    inLanguage: locale,
    description,
    author: {
      '@type': 'Person',
      name: 'Jordi',
      url: SITE_LINKS.github,
      sameAs: [SITE_LINKS.github, SITE_LINKS.makerworld],
    },
  };
}

export interface ProjectJsonLdInput {
  siteUrl: string;
  slug: string;
  title: string;
  description: string;
  imageUrl?: string;
  datePublished: Date;
  category: string;
  material: string;
  sourceUrl?: string;
  videoUrl?: string;
  locale?: Locale;
}

export function buildProjectJsonLd(input: ProjectJsonLdInput): Record<string, unknown> {
  const locale = input.locale ?? DEFAULT_LOCALE;
  const homeUrl = toAbsoluteUrl(getHomePath(locale), input.siteUrl);
  const pageUrl = toAbsoluteUrl(getProjectPath(input.slug, locale), input.siteUrl);

  const creativeWork: Record<string, unknown> = {
    '@type': 'CreativeWork',
    name: input.title,
    description: input.description,
    url: pageUrl,
    inLanguage: locale,
    datePublished: input.datePublished.toISOString().slice(0, 10),
    genre: input.category,
    material: input.material,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: homeUrl,
    },
  };

  if (input.imageUrl) {
    creativeWork.image = input.imageUrl;
  }

  if (input.sourceUrl) {
    creativeWork.sameAs = input.sourceUrl;
  }

  if (input.videoUrl) {
    creativeWork.video = {
      '@type': 'VideoObject',
      name: `${input.title} demo`,
      contentUrl: input.videoUrl,
      embedUrl: input.videoUrl,
    };
  }

  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_NAME,
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: input.title,
        item: pageUrl,
      },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [creativeWork, breadcrumbs],
  };
}
