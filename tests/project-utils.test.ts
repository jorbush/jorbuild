import { describe, expect, it } from 'vitest';

import {
  extractCategories,
  filterPublishedProjects,
  getAdjacentProjects,
  type PublishableProject,
  sortProjects,
} from '../src/lib/project-utils';

const sampleProjects: PublishableProject[] = [
  {
    id: 'draft-item',
    data: {
      category: 'Awards & Display',
      order: 1,
      date: new Date('2026-12-26'),
      images: [],
    },
  },
  {
    id: 'keychain',
    data: {
      category: 'Everyday Carry',
      order: 4,
      date: new Date('2026-12-23'),
      images: ['keychain.jpg'],
    },
  },
  {
    id: 'bottle-opener',
    data: {
      category: 'Kitchen & Cooking',
      order: 1,
      date: new Date('2026-12-26'),
      images: ['opener-1.jpg', 'opener-2.jpg'],
    },
  },
  {
    id: 'coaster-set',
    data: {
      category: 'Kitchen & Cooking',
      order: 4,
      date: new Date('2026-12-25'),
      images: ['coaster.jpg'],
    },
  },
];

describe('filterPublishedProjects', () => {
  it('excludes projects that have no images', () => {
    const published = filterPublishedProjects(sampleProjects);
    expect(published.map((project) => project.id)).toEqual([
      'keychain',
      'bottle-opener',
      'coaster-set',
    ]);
  });
});

describe('sortProjects', () => {
  it('sorts by order ascending, breaking ties by newest date first', () => {
    const published = filterPublishedProjects(sampleProjects);
    const sorted = sortProjects(published);
    expect(sorted.map((project) => project.id)).toEqual([
      'bottle-opener',
      'coaster-set',
      'keychain',
    ]);
  });
});

describe('extractCategories', () => {
  it('prepends All and deduplicates categories in order', () => {
    const published = sortProjects(filterPublishedProjects(sampleProjects));
    expect(extractCategories(published)).toEqual(['All', 'Kitchen & Cooking', 'Everyday Carry']);
  });
});

describe('getAdjacentProjects', () => {
  it('returns null boundaries at the start and end of the list', () => {
    const list = ['a', 'b', 'c'];
    expect(getAdjacentProjects(list, 0)).toEqual({ prevProject: null, nextProject: 'b' });
    expect(getAdjacentProjects(list, 1)).toEqual({ prevProject: 'a', nextProject: 'c' });
    expect(getAdjacentProjects(list, 2)).toEqual({ prevProject: 'b', nextProject: null });
  });
});
