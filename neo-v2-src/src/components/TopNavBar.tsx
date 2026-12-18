import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import type { Language, Theme } from '../types/portfolio';

export interface TopNavBarProps {
  readonly language: Language;
  readonly theme: Theme;
  readonly onToggleLanguage: () => void;
  readonly onToggleTheme: () => void;
}

const NAV_COPY = {
  brandSub: {
    zh: '系统图谱',
    en: 'SYSTEM ATLAS',
  },
  navSystems: {
    zh: '核心系统',
    en: 'Systems',
  },
  navArchive: {
    zh: '工具档案',
    en: 'Tools',
  },
  navActivity: {
    zh: '开发轨迹',
    en: 'Activity',
  },
  navCredentials: {
    zh: '资质认证',
    en: 'Credentials',
  },
  navClassic: {
    zh: '极简目录',
    en: 'Directory',
  },
  langLabel: {
    zh: 'EN',
    en: '中',
  },
  langTitle: {
    zh: '切换为英文 (Switch to English)',
    en: '切换为中文 (Switch to Chinese)',
  },
  themeTitleLight: {
    zh: '切换至深色模式',
    en: 'Switch to dark mode',
  },
  themeTitleDark: {
    zh: '切换至浅色模式',
    en: 'Switch to light mode',
  },
} as const;

export function TopNavBar({
  language,
  theme,
  onToggleLanguage,
  onToggleTheme,
}: TopNavBarProps) {
  const isZh = language === 'zh';
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/92 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-ink no-underline transition-colors hover:text-accent"
        >
          <span className="font-semibold tracking-tight text-base sm:text-lg">
            F1are
          </span>
          <span className="text-line" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-xs tracking-wider text-muted uppercase">
            {isZh ? NAV_COPY.brandSub.zh : NAV_COPY.brandSub.en}
          </span>
        </a>

        <nav
          aria-label={isZh ? '页面导航' : 'Primary navigation'}
          className="hidden items-center gap-1 md:flex"
        >
          <a
            href="#flagship"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm text-muted no-underline transition-colors hover:bg-surface-muted hover:text-ink"
          >
            {isZh ? NAV_COPY.navSystems.zh : NAV_COPY.navSystems.en}
          </a>
          <a
            href="#archive"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm text-muted no-underline transition-colors hover:bg-surface-muted hover:text-ink"
          >
            {isZh ? NAV_COPY.navArchive.zh : NAV_COPY.navArchive.en}
          </a>
          <a
            href="#activity"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm text-muted no-underline transition-colors hover:bg-surface-muted hover:text-ink"
          >
            {isZh ? NAV_COPY.navActivity.zh : NAV_COPY.navActivity.en}
          </a>
          <a
            href="#credentials"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm text-muted no-underline transition-colors hover:bg-surface-muted hover:text-ink"
          >
            {isZh ? NAV_COPY.navCredentials.zh : NAV_COPY.navCredentials.en}
          </a>
          <a
            href="../"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-md px-3 text-sm text-muted no-underline transition-colors hover:bg-surface-muted hover:text-ink"
          >
            <span>{isZh ? NAV_COPY.navClassic.zh : NAV_COPY.navClassic.en}</span>
          </a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href="https://github.com/lyf266"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-1 rounded-md border border-line bg-surface px-3 font-mono text-xs text-muted no-underline transition-colors hover:border-accent hover:text-ink sm:inline-flex"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={isZh ? NAV_COPY.langTitle.zh : NAV_COPY.langTitle.en}
            title={isZh ? NAV_COPY.langTitle.zh : NAV_COPY.langTitle.en}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-line bg-surface px-3 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-surface-muted"
          >
            <span className="inline-flex items-center gap-1">
              <span className={isZh ? 'text-muted' : 'font-semibold text-accent'}>
                EN
              </span>
              <span className="text-line" aria-hidden="true">
                /
              </span>
              <span className={isZh ? 'font-semibold text-accent' : 'text-muted'}>
                中
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark
                ? isZh
                  ? NAV_COPY.themeTitleDark.zh
                  : NAV_COPY.themeTitleDark.en
                : isZh
                  ? NAV_COPY.themeTitleLight.zh
                  : NAV_COPY.themeTitleLight.en
            }
            title={
              isDark
                ? isZh
                  ? NAV_COPY.themeTitleDark.zh
                  : NAV_COPY.themeTitleDark.en
                : isZh
                  ? NAV_COPY.themeTitleLight.zh
                  : NAV_COPY.themeTitleLight.en
            }
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-accent hover:bg-surface-muted"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-muted" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
