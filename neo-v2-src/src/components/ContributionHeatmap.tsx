import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type {
  BilingualText,
  ContributionData,
  ContributionDay,
  ContributionLevel,
  Language,
} from '../types/portfolio';

export interface ContributionHeatmapProps {
  readonly data: ContributionData;
  readonly language: Language;
  readonly loading?: boolean;
  readonly isFallback?: boolean;
  readonly error?: string | null;
}

const HEATMAP_COPY = {
  eyebrow: {
    zh: '系统目录 03 · 工程活动与原则',
    en: 'CATALOGUE 03 · ACTIVITY & ENGINEERING NOTES',
  },
  title: {
    zh: '52 周开发轨迹与工程准则',
    en: '52-Week Activity & Craft Principles',
  },
  cadenceLabel: {
    zh: '52 周 GitHub 提交记录',
    en: '52-Week GitHub Cadence',
  },
  totalLabel: {
    zh: '年累计提交',
    en: 'Contributions',
  },
  activeDaysLabel: {
    zh: '活跃天数',
    en: 'Active days',
  },
  less: { zh: '少', en: 'Less' },
  more: { zh: '多', en: 'More' },
  loadingText: { zh: '正在加载提交记录...', en: 'Loading contribution grid...' },
  fallbackText: {
    zh: '离线占位网格（未能读取本地数据文件）',
    en: 'Offline fallback grid (local feed unavailable)',
  },
  hoverHint: {
    zh: '悬停或点击方格查看单日提交详情',
    en: 'Hover or select any cell to inspect daily count',
  },
  contributionsUnit: {
    zh: '次提交',
    en: 'contributions',
  },
  profileLink: {
    zh: 'GitHub 主页',
    en: 'github.com/lyf266',
  },
} as const;

const PRINCIPLES: readonly {
  readonly title: BilingualText;
  readonly detail: BilingualText;
}[] = [
  {
    title: {
      zh: '确定性约束优先于自由生成',
      en: 'Deterministic Constraints Over Free Generation',
    },
    detail: {
      zh: '用显式 Schema、权重门禁与类型边界约束模型行为，把不确定性隔离在可验证接口之内。',
      en: 'Models stay reliable when bounded by strict schemas, threshold gates, and typed execution contracts.',
    },
  },
  {
    title: {
      zh: '本地优先与隐私可控',
      en: 'Local-First & Privacy Preserving',
    },
    detail: {
      zh: '语音听写、窗口追踪、记忆向量与时间线数据默认留在本地设备与受控库，不做无谓云端上传。',
      en: 'Voice dictation, window activity, and personal logs stay in local SQLite/PostgreSQL stores under user control.',
    },
  },
  {
    title: {
      zh: '单一职责与可验证数据',
      en: 'Single-Purpose Tools & Honest Metrics',
    },
    detail: {
      zh: '只展示经过实测的内存与延迟指标（如 ~300ms 听写延迟、~13MB 常驻内存），绝不编造虚高数据。',
      en: 'Every runtime figure (~300ms dictation latency, ~13MB TimeTracker RSS) reflects real measurements—never fabricated stats.',
    },
  },
];

function getCellBackground(level: ContributionLevel): string {
  switch (level) {
    case 'FIRST_QUARTILE':
      return 'color-mix(in srgb, var(--accent) 26%, var(--surface-muted))';
    case 'SECOND_QUARTILE':
      return 'color-mix(in srgb, var(--accent) 50%, var(--surface-muted))';
    case 'THIRD_QUARTILE':
      return 'color-mix(in srgb, var(--accent) 76%, var(--surface-muted))';
    case 'FOURTH_QUARTILE':
      return 'var(--accent)';
    case 'NONE':
    default:
      return 'var(--surface-muted)';
  }
}

const LEGEND_LEVELS: readonly ContributionLevel[] = [
  'NONE',
  'FIRST_QUARTILE',
  'SECOND_QUARTILE',
  'THIRD_QUARTILE',
  'FOURTH_QUARTILE',
];

export function ContributionHeatmap({
  data,
  language,
  loading = false,
  isFallback = false,
  error = null,
}: ContributionHeatmapProps) {
  const isZh = language === 'zh';
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);

  const visibleWeeks = useMemo(
    () => data.weeks.slice(-52),
    [data.weeks],
  );

  const stats = useMemo(() => {
    let activeDays = 0;
    let firstDate = '';
    let lastDate = '';

    for (const week of visibleWeeks) {
      for (const day of week.contributionDays) {
        if (!firstDate) {
          firstDate = day.date;
        }
        lastDate = day.date;
        if (day.contributionCount > 0) {
          activeDays += 1;
        }
      }
    }

    return {
      activeDays,
      range: firstDate && lastDate ? `${firstDate} — ${lastDate}` : '',
    };
  }, [visibleWeeks]);

  return (
    <section
      id="activity"
      className="border-b border-line bg-bg py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              {isZh ? HEATMAP_COPY.eyebrow.zh : HEATMAP_COPY.eyebrow.en}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {isZh ? HEATMAP_COPY.title.zh : HEATMAP_COPY.title.en}
            </h2>
          </div>
          <a
            href="https://github.com/lyf266"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 self-start font-mono text-xs text-accent no-underline hover:underline sm:self-auto"
          >
            <span>
              {isZh ? HEATMAP_COPY.profileLink.zh : HEATMAP_COPY.profileLink.en}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: 52-week Heatmap Card */}
          <div className="rounded-lg border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-mono text-xs font-medium text-ink">
                  {isZh
                    ? HEATMAP_COPY.cadenceLabel.zh
                    : HEATMAP_COPY.cadenceLabel.en}
                </p>
                {stats.range ? (
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {stats.range}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-4 font-mono text-xs">
                <div>
                  <span className="text-muted">
                    {isZh
                      ? HEATMAP_COPY.totalLabel.zh
                      : HEATMAP_COPY.totalLabel.en}
                    :{' '}
                  </span>
                  <span className="font-semibold text-ink">
                    {data.totalContributions}
                  </span>
                </div>
                <div>
                  <span className="text-muted">
                    {isZh
                      ? HEATMAP_COPY.activeDaysLabel.zh
                      : HEATMAP_COPY.activeDaysLabel.en}
                    :{' '}
                  </span>
                  <span className="font-semibold text-ink">
                    {stats.activeDays}
                  </span>
                </div>
              </div>
            </div>

            {loading ? (
              <p className="mt-4 font-mono text-xs text-muted">
                {isZh
                  ? HEATMAP_COPY.loadingText.zh
                  : HEATMAP_COPY.loadingText.en}
              </p>
            ) : null}

            {!loading && (isFallback || error) ? (
              <p className="mt-3 font-mono text-[11px] text-muted">
                {isZh
                  ? HEATMAP_COPY.fallbackText.zh
                  : HEATMAP_COPY.fallbackText.en}
              </p>
            ) : null}

            {/* Scroll-contained 52-week matrix so outer viewport never overflows on 375px */}
            <div className="mt-5 overflow-x-auto pb-2">
              <div
                role="grid"
                aria-label={
                  isZh
                    ? HEATMAP_COPY.cadenceLabel.zh
                    : HEATMAP_COPY.cadenceLabel.en
                }
                className="inline-flex gap-[3px]"
              >
                {visibleWeeks.map((week, weekIdx) => (
                  <div
                    key={`week-${weekIdx}`}
                    className="flex flex-col gap-[3px]"
                  >
                    {week.contributionDays.map((day) => {
                      const isActive = selectedDay?.date === day.date;
                      return (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setSelectedDay(day)}
                          onFocus={() => setSelectedDay(day)}
                          onClick={() => setSelectedDay(day)}
                          aria-label={`${day.date}: ${day.contributionCount} ${
                            isZh
                              ? HEATMAP_COPY.contributionsUnit.zh
                              : HEATMAP_COPY.contributionsUnit.en
                          }`}
                          title={`${day.date}: ${day.contributionCount}`}
                          style={{
                            backgroundColor: getCellBackground(
                              day.contributionLevel,
                            ),
                          }}
                          className={`h-[10px] w-[10px] cursor-pointer rounded-[2px] border transition-transform hover:scale-125 ${
                            isActive
                              ? 'border-ink ring-1 ring-ink'
                              : 'border-line/70'
                          }`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
              <p className="font-mono text-[11px] text-muted">
                {selectedDay ? (
                  <span className="text-ink">
                    {selectedDay.date} &middot; {selectedDay.contributionCount}{' '}
                    {isZh
                      ? HEATMAP_COPY.contributionsUnit.zh
                      : HEATMAP_COPY.contributionsUnit.en}
                  </span>
                ) : isZh ? (
                  HEATMAP_COPY.hoverHint.zh
                ) : (
                  HEATMAP_COPY.hoverHint.en
                )}
              </p>

              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                <span>{isZh ? HEATMAP_COPY.less.zh : HEATMAP_COPY.less.en}</span>
                {LEGEND_LEVELS.map((level) => (
                  <span
                    key={level}
                    aria-hidden="true"
                    style={{ backgroundColor: getCellBackground(level) }}
                    className="inline-block h-[10px] w-[10px] rounded-[2px] border border-line/70"
                  />
                ))}
                <span>{isZh ? HEATMAP_COPY.more.zh : HEATMAP_COPY.more.en}</span>
              </div>
            </div>
          </div>

          {/* Right: 3 Grounded Engineering Principles */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={`principle-${idx}`}
                className="rounded-lg border border-line bg-surface p-4 sm:p-5"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-medium text-accent">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-ink">
                    {isZh ? item.title.zh : item.title.en}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {isZh ? item.detail.zh : item.detail.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
