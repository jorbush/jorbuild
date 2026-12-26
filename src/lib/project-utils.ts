export interface PublishableProject {
  id: string;
  data: {
    category: string;
    order: number;
    date: Date;
    images: readonly unknown[];
  };
}

export function filterPublishedProjects<T extends PublishableProject>(projects: readonly T[]): T[] {
  return projects.filter((project) => project.data.images.length > 0);
}

export function sortProjects<T extends PublishableProject>(projects: readonly T[]): T[] {
  return projects.toSorted((a, b) => {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export function extractCategories<T extends PublishableProject>(projects: readonly T[]): string[] {
  return ['All', ...new Set(projects.map((project) => project.data.category))];
}

export function getAdjacentProjects<T>(
  projects: readonly T[],
  index: number,
): { prevProject: T | null; nextProject: T | null } {
  return {
    prevProject: index > 0 ? (projects[index - 1] ?? null) : null,
    nextProject: index < projects.length - 1 ? (projects[index + 1] ?? null) : null,
  };
}
