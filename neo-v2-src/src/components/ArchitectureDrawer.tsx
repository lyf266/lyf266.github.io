import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';
import type {
  BilingualText,
  FlagshipDiagram,
  Language,
  ProjectItem,
} from '../types/portfolio';
import { FlowchartCanvas } from './FlowchartCanvas';
import { SchematicIllustration } from './SchematicIllustration';

export interface ArchitectureDrawerProps {
  readonly project: ProjectItem | null;
  readonly diagram?: FlagshipDiagram;
  readonly language: Language;
  readonly onClose: () => void;
}

export function ArchitectureDrawer({
  project,
  diagram,
  language,
  onClose,
}: ArchitectureDrawerProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const t = useCallback(
    (text: BilingualText) => (language === 'zh' ? text.zh : text.en),
    [language],
  );

  // Reset selected node whenever project or diagram changes
  useEffect(() => {
    const firstNode = diagram?.nodes[0];
    if (firstNode) {
      setSelectedNodeId(firstNode.id);
    } else {
      setSelectedNodeId('');
    }
    setCopied(false);
  }, [project?.id, diagram]);

  // Escape key & scroll lock while open
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [project, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const selectedNode = useMemo(() => {
    if (!diagram || diagram.nodes.length === 0) return null;
    return (
      diagram.nodes.find((node) => node.id === selectedNodeId) ??
      diagram.nodes[0]
    );
  }, [diagram, selectedNodeId]);

  const handleCopyArtifact = useCallback(async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }, []);

  if (!project) {
    return null;
  }

  const isFlagshipWithDiagram = Boolean(diagram && diagram.nodes.length > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="architecture-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={language === 'zh' ? '关闭架构工作台遮罩' : 'Close drawer backdrop'}
        onClick={onClose}
        className="fixed inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-over workbench panel */}
      <aside className="relative z-10 flex h-full w-full max-w-4xl flex-col border-l border-line bg-bg text-ink shadow-2xl">
        {/* Sticky Drawer Header */}
        <header className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-line bg-surface/95 px-4 py-4 backdrop-blur sm:px-6">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
              {project.index && (
                <span className="rounded bg-accent-soft px-2 py-0.5 font-semibold text-accent">
                  #{project.index}
                </span>
              )}
              <span className="uppercase tracking-wider">
                {project.tier === 'flagship'
                  ? language === 'zh'
                    ? '核心系统架构工作台'
                    : 'Flagship Architecture Workbench'
                  : language === 'zh'
                    ? '工具与系统档案详情'
                    : 'Tool & Archive Workbench'}
              </span>
            </div>
            <h2
              id="architecture-drawer-title"
              className="mt-1.5 text-lg font-semibold leading-snug text-ink sm:text-xl"
            >
              {t(project.title)}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {t(project.summary)}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={language === 'zh' ? '关闭工作台' : 'Close workbench'}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          {/* Tags + External Links bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.links.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-accent/40 bg-accent-soft px-3.5 py-2 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-bg"
                  >
                    <span>{t(link.label)}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {isFlagshipWithDiagram && diagram ? (
            <>
              {/* 1. Interactive FlowchartCanvas at top */}
              <section aria-labelledby="drawer-flow-heading" className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3
                    id="drawer-flow-heading"
                    className="text-sm font-semibold tracking-wide text-ink"
                  >
                    {t(diagram.title)}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {t(diagram.subtitle)}
                  </span>
                </div>

                <FlowchartCanvas
                  diagram={diagram}
                  selectedNodeId={selectedNode?.id ?? ''}
                  onSelectNode={setSelectedNodeId}
                  language={language}
                />
              </section>

              {/* 2. Selected-node plain-language explanation + real artifact snippet */}
              {selectedNode && (
                <section
                  aria-live="polite"
                  className="grid gap-4 rounded-xl border border-line bg-surface p-4 sm:p-5 lg:grid-cols-12"
                >
                  <div className="space-y-2.5 lg:col-span-6">
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t(selectedNode.layer)}</span>
                    </div>
                    <h4 className="text-base font-semibold text-ink">
                      {t(selectedNode.title)}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink/90">
                      {t(selectedNode.detail)}
                    </p>
                  </div>

                  <div className="flex flex-col rounded-lg border border-line bg-surface-muted/70 lg:col-span-6">
                    <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-medium text-ink">
                          {t(selectedNode.realArtifact.label)}
                        </span>
                        <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted">
                          {selectedNode.realArtifact.language}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          void handleCopyArtifact(selectedNode.realArtifact.code)
                        }
                        aria-label={
                          language === 'zh' ? '复制代码片段' : 'Copy snippet'
                        }
                        className="inline-flex min-h-[36px] items-center gap-1 rounded border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                            <span className="text-accent">
                              {language === 'zh' ? '已复制' : 'Copied'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{language === 'zh' ? '复制' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed text-ink">
                      <code>{selectedNode.realArtifact.code}</code>
                    </pre>
                  </div>
                </section>
              )}

              {/* 3. Tactile Vector SchematicIllustration below */}
              <section aria-labelledby="drawer-schematic-heading" className="space-y-2">
                <h3
                  id="drawer-schematic-heading"
                  className="text-sm font-semibold text-ink"
                >
                  {language === 'zh'
                    ? '核心工作原理图解'
                    : 'Core Mechanism Schematic'}
                </h3>
                <SchematicIllustration
                  schematicId={diagram.schematicId}
                  activeNodeId={selectedNode?.id}
                  language={language}
                />
              </section>
            </>
          ) : (
            /* Compact Tools & Archived Projects: Clean 3-node visual flow ribbon */
            <section aria-labelledby="drawer-miniflow-heading" className="space-y-3">
              <h3
                id="drawer-miniflow-heading"
                className="text-sm font-semibold text-ink"
              >
                {language === 'zh'
                  ? '端到端三段式工作流'
                  : 'End-to-End 3-Stage Pipeline'}
              </h3>
              <div className="flex flex-col items-stretch gap-2 rounded-xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                {project.miniFlow.map((step, idx) => (
                  <div
                    key={`${project.id}-step-${idx}`}
                    className="flex flex-1 flex-col items-stretch gap-2 sm:flex-row sm:items-center"
                  >
                    <div className="flex-1 rounded-lg border border-line bg-surface-muted/60 px-3.5 py-3">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
                        {language === 'zh'
                          ? `阶段 0${idx + 1}`
                          : `Stage 0${idx + 1}`}
                      </div>
                      <div className="mt-1 text-sm font-medium text-ink">
                        {t(step)}
                      </div>
                    </div>
                    {idx < project.miniFlow.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 shrink-0 text-accent sm:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Verified Specs (if present) */}
          {project.specs && project.specs.length > 0 && (
            <section aria-labelledby="drawer-specs-heading" className="space-y-2.5">
              <h3
                id="drawer-specs-heading"
                className="text-sm font-semibold text-ink"
              >
                {language === 'zh'
                  ? '实测规格与边界约束'
                  : 'Verified Specs & Constraints'}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.specs.map((spec, idx) => (
                  <div
                    key={`${project.id}-spec-${idx}`}
                    className="rounded-xl border border-line bg-surface p-3.5"
                  >
                    <div className="font-mono text-[11px] text-accent">
                      {t(spec.label)}
                    </div>
                    <div className="mt-1 text-sm leading-relaxed text-ink">
                      {t(spec.value)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Bilingual Detail Rows */}
          {project.detailRows.length > 0 && (
            <section aria-labelledby="drawer-details-heading" className="space-y-2.5">
              <h3
                id="drawer-details-heading"
                className="text-sm font-semibold text-ink"
              >
                {language === 'zh'
                  ? '工程设计细节与事实口径'
                  : 'Engineering Details & Factual Scope'}
              </h3>
              <dl className="divide-y divide-line rounded-xl border border-line bg-surface">
                {project.detailRows.map((row, idx) => (
                  <div
                    key={`${project.id}-row-${idx}`}
                    className="grid gap-1.5 p-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-mono text-xs font-medium text-muted sm:col-span-3">
                      {t(row.label)}
                    </dt>
                    <dd className="text-sm leading-relaxed text-ink sm:col-span-9">
                      {t(row.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </aside>
    </div>
  );
}
