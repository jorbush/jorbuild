import { type CollectionEntry, getCollection } from 'astro:content';

import { filterPublishedProjects, sortProjects } from './project-utils';

export type ProjectEntry = CollectionEntry<'projects'>;

/**
 * Returns only projects that have at least one photo, ordered for display.
 */
export async function getPublishedProjects(): Promise<ProjectEntry[]> {
  const allProjects = await getCollection('projects');
  return sortProjects(filterPublishedProjects(allProjects));
}
