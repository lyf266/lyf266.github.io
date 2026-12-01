import { useMemo, useState } from 'react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';

export interface UseProjectFilterResult {
  readonly category: ProjectCategory;
  readonly setCategory: (category: ProjectCategory) => void;
  readonly query: string;
  readonly setQuery: (query: string) => void;
  readonly filteredProjects: readonly ProjectItem[];
  readonly counts: Readonly<Record<ProjectCategory, number>>;
}

function matchesCategory(
  project: ProjectItem,
  category: ProjectCategory,
): boolean {
  if (category === 'all') {
    return true;
  }
  if (category === 'archived') {
    return (
      project.tier === 'archived' || project.categories.includes('archived')
    );
  }
  return project.categories.includes(category);
}

function matchesQuery(project: ProjectItem, normalizedQuery: string): boolean {
  if (!normalizedQuery) {
    return true;
  }
  const haystack = [
    project.title.zh,
    project.title.en,
    project.summary.zh,
    project.summary.en,
    ...project.tags,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalizedQuery);
}

export function useProjectFilter(
  projects: readonly ProjectItem[],
  initialCategory: ProjectCategory = 'all',
): UseProjectFilterResult {
  const [category, setCategory] = useState<ProjectCategory>(initialCategory);
  const [query, setQuery] = useState<string>('');

  const counts = useMemo<Readonly<Record<ProjectCategory, number>>>(() => {
    const result: Record<ProjectCategory, number> = {
      all: projects.length,
      ai: 0,
      linux: 0,
      web: 0,
      data: 0,
      archived: 0,
    };

    for (const project of projects) {
      if (matchesCategory(project, 'ai')) result.ai += 1;
      if (matchesCategory(project, 'linux')) result.linux += 1;
      if (matchesCategory(project, 'web')) result.web += 1;
      if (matchesCategory(project, 'data')) result.data += 1;
      if (matchesCategory(project, 'archived')) result.archived += 1;
    }

    return result;
  }, [projects]);

  const filteredProjects = useMemo<readonly ProjectItem[]>(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter(
      (project) =>
        matchesCategory(project, category) && matchesQuery(project, normalized),
    );
  }, [projects, category, query]);

  return {
    category,
    setCategory,
    query,
    setQuery,
    filteredProjects,
    counts,
  };
}
