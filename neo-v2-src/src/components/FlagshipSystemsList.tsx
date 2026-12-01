import { ArrowRight } from 'lucide-react';
import type { Language, ProjectCategory, ProjectItem } from '../types/portfolio';

export interface FlagshipSystemsListProps {
  readonly projects: readonly ProjectItem[];
  readonly language: Language;
  readonly selectedProjectId?: string | null;
  readonly onSelectProject: (project: ProjectItem) => void;
}

const SECTION_COPY = {
  eyebrow: {
    zh: '系统目录 01 · 核心架构案例',
    en: 'CATALOGUE 01 · SELECTED FLAGSHIP SYSTEMS',
  },
  title: {
    zh: '核心工程系统',
    en: 'Selected Flagship Systems',
  },
  meta: {
    zh: '8 个主力系统 · 点击任意条目查看交互式架构图与真实配置',
    en: '8 active systems · select any row to inspect architecture & real contracts',
  },
  pipelineLabel: {
    zh: '处理链路',
    en: 'Pipeline',
  },
  cta: {
    zh: '查看架构原理',
    en: 'How it works',
  },
  activeBadge: {
    zh: '当前查看',
    en: 'Inspecting',
  },
} as const;

const CATEGORY_LABELS: Readonly<
  Record<Exclude<ProjectCategory, 'all'>, { readonly zh: string; readonly en: string }>
> = {
  ai: { zh: 'AI 智能体', en: 'AI System' },
  linux: { zh: 'Linux / 系统', en: 'Linux Daemon' },
  web: { zh: 'Web 应用', en: 'Web App' },
  data: { zh: '数据管线', en: 'Data Pipeline' },
  archived: { zh: '历史归档', en: 'Archived' },
};

function getPrimaryCategoryLabel(
  project: ProjectItem,
  language: Language,
): string {
  const first = project.categories[0];
  if (!first) {
    return language === 'zh' ? '工程系统' : 'System';
  }
  const entry = CATEGORY_LABELS[first];
  return language === 'zh' ? entry.zh : entry.en;
}

export function FlagshipSystemsList({
  projects,
  language,
  selectedProjectId,
  onSelectProject,
}: FlagshipSystemsListProps) {
  const isZh = language === 'zh';

  return (
    <section
      id="flagship"
      className="border-b border-line bg-bg py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              {isZh ? SECTION_COPY.eyebrow.zh : SECTION_COPY.eyebrow.en}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {isZh ? SECTION_COPY.title.zh : SECTION_COPY.title.en}
            </h2>
          </div>
          <p className="font-mono text-xs text-muted">
            {isZh ? SECTION_COPY.meta.zh : SECTION_COPY.meta.en}
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {projects.map((project, idx) => {
            const indexLabel =
              project.index ?? String(idx + 1).padStart(2, '0');
            const isSelected = selectedProjectId === project.id;
            const titleText = isZh ? project.title.zh : project.title.en;
            const summaryText = isZh ? project.summary.zh : project.summary.en;
            const domainLabel = getPrimaryCategoryLabel(project, language);

            return (
              <article
                key={project.id}
                className={`group rounded-lg border transition-colors ${
                  isSelected
                    ? 'border-accent bg-accent-soft/35'
                    : 'border-line bg-surface hover:border-accent/70 hover:bg-surface-muted/35'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`${indexLabel} ${titleText} — ${
                    isZh ? SECTION_COPY.cta.zh : SECTION_COPY.cta.en
                  }`}
                  className="flex min-h-[44px] w-full cursor-pointer flex-col gap-4 p-5 text-left sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold tracking-wider text-accent">
                        {indexLabel}
                      </span>
                      <span className="text-line" aria-hidden="true">
                        /
                      </span>
                      <span className="font-mono text-xs tracking-wide text-muted uppercase">
                        {domainLabel}
                      </span>
                      {isSelected ? (
                        <span className="rounded border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent">
                          {isZh
                            ? SECTION_COPY.activeBadge.zh
                            : SECTION_COPY.activeBadge.en}
                        </span>
                      ) : null}
                    </div>

                    <span className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium text-accent transition-transform group-hover:translate-x-0.5 sm:min-h-0">
                      <span>
                        {isZh ? SECTION_COPY.cta.zh : SECTION_COPY.cta.en}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {titleText}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {summaryText}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 rounded-md border border-line bg-surface-muted/70 px-3 py-2">
                    <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                      {isZh
                        ? SECTION_COPY.pipelineLabel.zh
                        : SECTION_COPY.pipelineLabel.en}
                      :
                    </span>
                    {project.miniFlow.map((step, stepIndex) => (
                      <span
                        key={`${project.id}-flow-${stepIndex}`}
                        className="inline-flex items-center gap-2 font-mono text-xs text-ink"
                      >
                        <span className="rounded border border-line bg-surface px-2 py-0.5">
                          {isZh ? step.zh : step.en}
                        </span>
                        {stepIndex < project.miniFlow.length - 1 ? (
                          <span className="text-muted" aria-hidden="true">
                            &rarr;
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
