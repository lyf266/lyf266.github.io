import { ArrowRight, Search, X } from 'lucide-react';
import type {
  BilingualText,
  Language,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

export interface CompactArchiveTableProps {
  readonly projects: readonly ProjectItem[];
  readonly language: Language;
  readonly category: ProjectCategory;
  readonly counts: Readonly<Record<ProjectCategory, number>>;
  readonly query: string;
  readonly onCategoryChange: (category: ProjectCategory) => void;
  readonly onQueryChange: (query: string) => void;
  readonly onSelectProject: (project: ProjectItem) => void;
}

const ARCHIVE_COPY = {
  eyebrow: {
    zh: '系统目录 02 · 工具与历史档案',
    en: 'CATALOGUE 02 · MICRO-TOOLS & ARCHIVE DIRECTORY',
  },
  title: {
    zh: '实用工具与早期项目档案',
    en: 'Micro-Tools & Utilities Directory',
  },
  subtitle: {
    zh: '聚焦单点痛点的 CLI 工具、自动化脚本与早期探索归档，点击任意行展开架构流与细节。',
    en: '15 focused scripts, utilities, and archived experiments. Click any entry to inspect its pipeline and trade-offs.',
  },
  searchPlaceholder: {
    zh: '按名称或技术栈筛选...',
    en: 'Filter by name or stack...',
  },
  clearSearch: {
    zh: '清空搜索',
    en: 'Clear search',
  },
  colName: { zh: '工具 / 项目', en: 'Utility / Project' },
  colDomain: { zh: '领域', en: 'Domain' },
  colPurpose: { zh: '解决的问题', en: 'Operational Purpose' },
  colFlow: { zh: '三节点链路', en: '3-Node Flow' },
  colAction: { zh: '详情', en: 'Inspect' },
  inspectBtn: { zh: '查看详情', en: 'Inspect' },
  emptyState: {
    zh: '当前筛选条件下暂无匹配项目，请尝试切换分类或清空搜索词。',
    en: 'No matching entries under the current filter. Try another category or clear the search query.',
  },
  resetFilters: {
    zh: '重置筛选',
    en: 'Reset filters',
  },
} as const;

const CATEGORY_TABS: readonly {
  readonly id: ProjectCategory;
  readonly label: BilingualText;
}[] = [
  { id: 'all', label: { zh: '全部', en: 'All' } },
  { id: 'ai', label: { zh: 'AI 智能体', en: 'AI Agent' } },
  { id: 'linux', label: { zh: 'Linux', en: 'Linux' } },
  { id: 'web', label: { zh: 'Web', en: 'Web' } },
  { id: 'data', label: { zh: '数据', en: 'Data' } },
  { id: 'archived', label: { zh: '历史归档', en: 'Archived' } },
];

const DOMAIN_LABELS: Readonly<
  Record<Exclude<ProjectCategory, 'all'>, BilingualText>
> = {
  ai: { zh: 'AI 智能体', en: 'AI Agent' },
  linux: { zh: 'Linux', en: 'Linux' },
  web: { zh: 'Web', en: 'Web' },
  data: { zh: '数据', en: 'Data' },
  archived: { zh: '归档', en: 'Archived' },
};

function getDomainLabel(project: ProjectItem, language: Language): string {
  const cat =
    project.tier === 'archived'
      ? 'archived'
      : project.categories[0] ?? 'archived';
  const entry = DOMAIN_LABELS[cat];
  return language === 'zh' ? entry.zh : entry.en;
}

export function CompactArchiveTable({
  projects,
  language,
  category,
  counts,
  query,
  onCategoryChange,
  onQueryChange,
  onSelectProject,
}: CompactArchiveTableProps) {
  const isZh = language === 'zh';

  return (
    <section
      id="archive"
      className="border-b border-line bg-bg py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              {isZh ? ARCHIVE_COPY.eyebrow.zh : ARCHIVE_COPY.eyebrow.en}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {isZh ? ARCHIVE_COPY.title.zh : ARCHIVE_COPY.title.en}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-muted">
              {isZh ? ARCHIVE_COPY.subtitle.zh : ARCHIVE_COPY.subtitle.en}
            </p>
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={
                isZh
                  ? ARCHIVE_COPY.searchPlaceholder.zh
                  : ARCHIVE_COPY.searchPlaceholder.en
              }
              aria-label={
                isZh
                  ? ARCHIVE_COPY.searchPlaceholder.zh
                  : ARCHIVE_COPY.searchPlaceholder.en
              }
              className="min-h-[44px] w-full rounded-md border border-line bg-surface py-2 pr-10 pl-9 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label={
                  isZh
                    ? ARCHIVE_COPY.clearSearch.zh
                    : ARCHIVE_COPY.clearSearch.en
                }
                className="absolute top-1/2 right-1 inline-flex min-h-[36px] min-w-[36px] -translate-y-1/2 cursor-pointer items-center justify-center rounded text-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={isZh ? '项目分类筛选' : 'Project category filter'}
          className="mt-5 flex flex-wrap gap-2"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = category === tab.id;
            const count = counts[tab.id] ?? 0;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.id)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 font-mono text-xs transition-colors ${
                  isActive
                    ? 'border-accent bg-accent text-bg font-medium'
                    : 'border-line bg-surface text-muted hover:border-accent/60 hover:text-ink'
                }`}
              >
                <span>{isZh ? tab.label.zh : tab.label.en}</span>
                <span
                  className={
                    isActive ? 'opacity-85' : 'text-muted/80'
                  }
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Results */}
        {projects.length === 0 ? (
          <div className="mt-6 rounded-lg border border-line bg-surface p-8 text-center">
            <p className="text-sm text-muted">
              {isZh ? ARCHIVE_COPY.emptyState.zh : ARCHIVE_COPY.emptyState.en}
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onQueryChange('');
              }}
              className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-md border border-line bg-surface-muted px-4 font-mono text-xs text-ink transition-colors hover:border-accent"
            >
              {isZh
                ? ARCHIVE_COPY.resetFilters.zh
                : ARCHIVE_COPY.resetFilters.en}
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="mt-6 hidden overflow-hidden rounded-lg border border-line bg-surface md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-line bg-surface-muted/70 font-mono text-[11px] tracking-wider text-muted uppercase">
                    <th scope="col" className="px-4 py-3 font-medium">
                      {isZh ? ARCHIVE_COPY.colName.zh : ARCHIVE_COPY.colName.en}
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      {isZh
                        ? ARCHIVE_COPY.colDomain.zh
                        : ARCHIVE_COPY.colDomain.en}
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      {isZh
                        ? ARCHIVE_COPY.colPurpose.zh
                        : ARCHIVE_COPY.colPurpose.en}
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      {isZh ? ARCHIVE_COPY.colFlow.zh : ARCHIVE_COPY.colFlow.en}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-medium">
                      {isZh
                        ? ARCHIVE_COPY.colAction.zh
                        : ARCHIVE_COPY.colAction.en}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {projects.map((project) => {
                    const titleText = isZh
                      ? project.title.zh
                      : project.title.en;
                    const summaryText = isZh
                      ? project.summary.zh
                      : project.summary.en;
                    const domainLabel = getDomainLabel(project, language);

                    return (
                      <tr
                        key={project.id}
                        className="group transition-colors hover:bg-surface-muted/45"
                      >
                        <td className="w-[22%] px-4 py-3.5 align-top">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="min-h-[44px] cursor-pointer text-left text-sm font-medium text-ink transition-colors group-hover:text-accent"
                          >
                            {titleText}
                          </button>
                        </td>
                        <td className="w-[10%] px-4 py-3.5 align-top font-mono text-xs text-muted whitespace-nowrap">
                          <span className="inline-block rounded border border-line bg-surface-muted px-2 py-0.5">
                            {domainLabel}
                          </span>
                        </td>
                        <td className="w-[33%] px-4 py-3.5 align-top text-xs leading-relaxed text-muted">
                          {summaryText}
                        </td>
                        <td className="w-[25%] px-4 py-3.5 align-top font-mono text-[11px] text-ink">
                          <div className="flex flex-wrap items-center gap-1">
                            {project.miniFlow.map((step, i) => (
                              <span
                                key={`${project.id}-tbl-flow-${i}`}
                                className="inline-flex items-center gap-1"
                              >
                                <span className="rounded bg-surface-muted px-1.5 py-0.5">
                                  {isZh ? step.zh : step.en}
                                </span>
                                {i < project.miniFlow.length - 1 ? (
                                  <span
                                    className="text-muted"
                                    aria-hidden="true"
                                  >
                                    &rarr;
                                  </span>
                                ) : null}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="w-[10%] px-4 py-3.5 text-right align-top">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded px-2 font-mono text-xs text-accent hover:bg-accent-soft/60"
                          >
                            <span>
                              {isZh
                                ? ARCHIVE_COPY.inspectBtn.zh
                                : ARCHIVE_COPY.inspectBtn.en}
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Directory */}
            <div className="mt-5 divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface md:hidden">
              {projects.map((project) => {
                const titleText = isZh ? project.title.zh : project.title.en;
                const summaryText = isZh
                  ? project.summary.zh
                  : project.summary.en;
                const domainLabel = getDomainLabel(project, language);

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex min-h-[44px] w-full cursor-pointer flex-col gap-2.5 p-4 text-left transition-colors hover:bg-surface-muted/45"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded border border-line bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-muted">
                        {domainLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-accent">
                        <span>
                          {isZh
                            ? ARCHIVE_COPY.inspectBtn.zh
                            : ARCHIVE_COPY.inspectBtn.en}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold text-ink">
                      {titleText}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      {summaryText}
                    </p>

                    <div className="flex flex-wrap items-center gap-1 font-mono text-[11px] text-ink">
                      {project.miniFlow.map((step, i) => (
                        <span
                          key={`${project.id}-mob-flow-${i}`}
                          className="inline-flex items-center gap-1"
                        >
                          <span className="rounded bg-surface-muted px-1.5 py-0.5">
                            {isZh ? step.zh : step.en}
                          </span>
                          {i < project.miniFlow.length - 1 ? (
                            <span className="text-muted" aria-hidden="true">
                              &rarr;
                            </span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
