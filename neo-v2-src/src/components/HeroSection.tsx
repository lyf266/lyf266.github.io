import { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, Shield } from 'lucide-react';
import type { BilingualText, Language } from '../types/portfolio';

export interface HeroSectionProps {
  readonly language: Language;
  readonly onExploreSystems?: () => void;
}

interface WorkflowStep {
  readonly id: string;
  readonly num: string;
  readonly title: BilingualText;
  readonly summary: BilingualText;
  readonly evidence: BilingualText;
}

const HERO_COPY = {
  eyebrow: {
    zh: '工程作品集与系统架构图谱 · 李耀飞 (F1are)',
    en: 'ENGINEERING PORTFOLIO & SYSTEM ATLAS · YAOFEI LI (F1ARE)',
  },
  headlineLead: {
    zh: '清晰定义问题与边界，',
    en: 'Framing problems cleanly,',
  },
  headlineAccent: {
    zh: '让 AI 在约束内解决复杂工程',
    en: 'letting AI handle constrained execution',
  },
  lockedFocus: {
    zh: '主攻: 发现问题并设计框架与约束，让 AI 解决问题',
    en: 'Focus: Problem Framing & Constraint Design · Directing AI Solutions',
  },
  bio: {
    zh: '英语专业背景出身的独立开发者，专注 Linux 桌面效率基建、可验证的本地工具链与结构化 AI 智能体编排。重边界定义，轻概念炒作。',
    en: 'English-major turned builder crafting Linux desktop utilities, verifiable local toolchains, and deterministic AI agent workflows. Built on clear contracts and real system constraints.',
  },
  cta: {
    zh: '浏览核心系统',
    en: 'Explore Flagship Systems',
  },
  cardHeader: {
    zh: '工程工作流 · 三步约束法则',
    en: 'ENGINEERING WORKFLOW · 3-STEP APPROACH',
  },
  cardSub: {
    zh: '点击步骤查看在真实项目中的落地方案',
    en: 'Select any stage to inspect how constraints map to code',
  },
  evidenceLabel: {
    zh: '系统实例',
    en: 'In practice',
  },
} as const;

const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    id: 'boundaries',
    num: '01',
    title: {
      zh: 'Define Boundaries · 定义边界与硬约束',
      en: 'Define Boundaries',
    },
    summary: {
      zh: '在生成任何代码前先锁定数据契约、内存/延迟上限与事实核验红线，消除模型自由发挥带来的幻觉。',
      en: 'Lock down schemas, memory/latency budgets, and factual guardrails before writing code so models never invent behavior.',
    },
    evidence: {
      zh: 'POI 7D 权重门禁 (>= 8.0) · 银行机考 1003 题真实口径校准',
      en: 'POI 7D gate (>= 8.0) · Bank Exam 1003-item factual baseline',
    },
  },
  {
    id: 'orchestrate',
    num: '02',
    title: {
      zh: 'Orchestrate Tools · 编排确定性工具链路',
      en: 'Orchestrate Tools',
    },
    summary: {
      zh: '将复杂需求拆分为单一职责的本地工具、管道与数据库状态机，让 AI 围绕可观察接口协同执行。',
      en: 'Compose Unix pipes, D-Bus hooks, SQLite WAL, and specialized agent roles around inspectable state transitions.',
    },
    evidence: {
      zh: 'Whisper PipeWire -> CUDA 常驻 -> Wayland 注入 (~300ms)',
      en: 'Whisper PipeWire -> CUDA resident -> Wayland inject (~300ms)',
    },
  },
  {
    id: 'verify',
    num: '03',
    title: {
      zh: 'Verify Outputs · 验证输出与人工门禁',
      en: 'Verify Outputs',
    },
    summary: {
      zh: '用类型检查、结构化校验、端到端实测与人工审批收口，所有未实测指标绝不夸大或编造。',
      en: 'Gate every artifact with strict type checks, real browser/daemon tests, and human approval before persistence.',
    },
    evidence: {
      zh: 'PAI 人工确认入库 · TimeTracker ~13MB 常驻内存实测',
      en: 'PAI human-gated writes · TimeTracker ~13MB RSS measured',
    },
  },
] as const;

function renderStepIcon(stepId: string) {
  if (stepId === 'boundaries') {
    return <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  if (stepId === 'orchestrate') {
    return <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  return <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
}

export function HeroSection({ language, onExploreSystems }: HeroSectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const isZh = language === 'zh';
  const activeStep = WORKFLOW_STEPS[activeStepIndex] ?? WORKFLOW_STEPS[0];

  const handleCtaClick = () => {
    if (onExploreSystems) {
      onExploreSystems();
      return;
    }
    const target = document.getElementById('flagship');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="border-b border-line bg-bg py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Editorial thesis + locked focus copy + single primary CTA */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              {isZh ? HERO_COPY.eyebrow.zh : HERO_COPY.eyebrow.en}
            </p>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.18]">
              <span>
                {isZh ? HERO_COPY.headlineLead.zh : HERO_COPY.headlineLead.en}
              </span>{' '}
              <span className="font-serif italic font-normal text-accent">
                {isZh
                  ? HERO_COPY.headlineAccent.zh
                  : HERO_COPY.headlineAccent.en}
              </span>
            </h1>

            <div className="mt-5 border-l-2 border-accent bg-accent-soft/65 px-4 py-3 text-sm font-medium text-ink sm:text-base">
              {isZh ? HERO_COPY.lockedFocus.zh : HERO_COPY.lockedFocus.en}
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {isZh ? HERO_COPY.bio.zh : HERO_COPY.bio.en}
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={handleCtaClick}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
              >
                <span>{isZh ? HERO_COPY.cta.zh : HERO_COPY.cta.en}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right column: Clickable 3-step engineering workflow card */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-line bg-surface p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-2 border-b border-line pb-3">
                <h2 className="font-mono text-xs font-medium tracking-wider text-muted uppercase">
                  {isZh ? HERO_COPY.cardHeader.zh : HERO_COPY.cardHeader.en}
                </h2>
                <span className="font-mono text-[11px] text-muted">
                  01 &rarr; 03
                </span>
              </div>

              <div
                role="tablist"
                aria-label={isZh ? HERO_COPY.cardHeader.zh : HERO_COPY.cardHeader.en}
                className="mt-4 space-y-2.5"
              >
                {WORKFLOW_STEPS.map((step, index) => {
                  const isActive = index === activeStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStepIndex(index)}
                      className={`flex min-h-[44px] w-full cursor-pointer items-start gap-3 rounded-md border p-3 text-left transition-colors ${
                        isActive
                          ? 'border-accent bg-accent-soft/65 text-ink'
                          : 'border-line bg-bg/50 text-ink hover:border-muted hover:bg-surface-muted/60'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-xs ${
                          isActive
                            ? 'bg-accent text-bg'
                            : 'bg-surface-muted text-muted'
                        }`}
                      >
                        {step.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-sm font-medium text-ink">
                          <span className={isActive ? 'text-accent' : 'text-muted'}>
                            {renderStepIcon(step.id)}
                          </span>
                          <span>
                            {isZh ? step.title.zh : step.title.en}
                          </span>
                        </div>
                        {isActive ? (
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">
                            {isZh ? step.summary.zh : step.summary.en}
                          </p>
                        ) : null}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-md border border-line bg-surface-muted/60 px-3.5 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {isZh
                      ? HERO_COPY.evidenceLabel.zh
                      : HERO_COPY.evidenceLabel.en}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {isZh ? HERO_COPY.cardSub.zh : HERO_COPY.cardSub.en}
                  </span>
                </div>
                {activeStep ? (
                  <p className="mt-1 font-mono text-xs text-accent">
                    {isZh ? activeStep.evidence.zh : activeStep.evidence.en}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
