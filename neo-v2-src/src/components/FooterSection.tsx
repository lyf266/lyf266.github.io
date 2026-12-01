import { ArrowUpRight } from 'lucide-react';
import type { Language } from '../types/portfolio';

export interface FooterSectionProps {
  readonly language: Language;
}

const FOOTER_COPY = {
  author: {
    zh: '李耀飞 (Yaofei Li · F1are)',
    en: 'Yaofei Li (F1are)',
  },
  tagline: {
    zh: '工程系统目录 · 问题定义、约束设计与 AI 工具编排',
    en: 'System Atlas · Problem framing, constraint design, and deterministic AI tooling.',
  },
  colophon: {
    zh: '仅展示可验证的真实项目与实测指标 · 支持亮/暗色与打印版式',
    en: 'Verified projects and measured runtime specs only · Light/Dark & Print-ready.',
  },
  links: {
    github: { zh: 'GitHub', en: 'GitHub' },
    email: { zh: 'Email', en: 'Email' },
    pdf: { zh: 'PDF 简历', en: 'PDF Resume' },
    classic: { zh: '极简目录版', en: 'Classic Directory' },
    neo: { zh: '杂志长文版', en: 'Neo Editorial' },
  },
} as const;

export function FooterSection({ language }: FooterSectionProps) {
  const isZh = language === 'zh';
  const pdfHref = isZh ? '../portfolio.pdf' : '../portfolio_en.pdf';

  return (
    <footer className="bg-bg py-10 sm:py-12">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <p className="text-base font-semibold text-ink">
              {isZh ? FOOTER_COPY.author.zh : FOOTER_COPY.author.en}
            </p>
            <p className="mt-1 text-sm text-muted">
              {isZh ? FOOTER_COPY.tagline.zh : FOOTER_COPY.tagline.en}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <a
              href="https://github.com/lyf266"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-line bg-surface px-3 font-mono text-xs text-ink no-underline transition-colors hover:border-accent hover:text-accent"
            >
              <span>
                {isZh ? FOOTER_COPY.links.github.zh : FOOTER_COPY.links.github.en}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="mailto:lyf2517034828@outlook.com"
              className="inline-flex min-h-[44px] items-center rounded-md border border-line bg-surface px-3 font-mono text-xs text-ink no-underline transition-colors hover:border-accent hover:text-accent"
            >
              {isZh ? FOOTER_COPY.links.email.zh : FOOTER_COPY.links.email.en}
            </a>

            <a
              href={pdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-line bg-surface px-3 font-mono text-xs text-ink no-underline transition-colors hover:border-accent hover:text-accent"
            >
              <span>
                {isZh ? FOOTER_COPY.links.pdf.zh : FOOTER_COPY.links.pdf.en}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="../"
              className="inline-flex min-h-[44px] items-center rounded-md border border-line bg-surface px-3 font-mono text-xs text-muted no-underline transition-colors hover:border-accent hover:text-ink"
            >
              {isZh
                ? FOOTER_COPY.links.classic.zh
                : FOOTER_COPY.links.classic.en}
            </a>

            <a
              href="../neo/"
              className="inline-flex min-h-[44px] items-center rounded-md border border-line bg-surface px-3 font-mono text-xs text-muted no-underline transition-colors hover:border-accent hover:text-ink"
            >
              {isZh ? FOOTER_COPY.links.neo.zh : FOOTER_COPY.links.neo.en}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-line pt-5 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <span>
            {isZh ? FOOTER_COPY.colophon.zh : FOOTER_COPY.colophon.en}
          </span>
          <span>2024–2026 &middot; lyf266.github.io</span>
        </div>
      </div>
    </footer>
  );
}
