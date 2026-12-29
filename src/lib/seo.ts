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

export function buildWebsiteJsonLd(siteUrl: string, description: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: siteUrl,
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
}

export function buildProjectJsonLd(input: ProjectJsonLdInput): Record<string, unknown> {
  const pageUrl = toAbsoluteUrl(`/projects/${input.slug}`, input.siteUrl);

  const creativeWork: Record<string, unknown> = {
    '@type': 'CreativeWork',
    name: input.title,
    description: input.description,
    url: pageUrl,
    datePublished: input.datePublished.toISOString().slice(0, 10),
    genre: input.category,
    material: input.material,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: input.siteUrl,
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
        item: input.siteUrl,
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
