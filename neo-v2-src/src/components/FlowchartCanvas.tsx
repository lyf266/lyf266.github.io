import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  AudioWaveform,
  BookOpen,
  Bot,
  Brain,
  Calculator,
  Cpu,
  Database,
  Eye,
  FileText,
  Filter,
  GitBranch,
  Globe,
  Keyboard,
  Layers,
  Lock,
  Mic,
  Network,
  Radio,
  RotateCcw,
  Server,
  Shield,
  SlidersHorizontal,
  Terminal,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type {
  FlagshipDiagram,
  FlowEdge,
  FlowEdgeKind,
  FlowIconKey,
  FlowNode,
  Language,
} from '../types/portfolio';

export interface FlowchartCanvasProps {
  readonly diagram: FlagshipDiagram;
  readonly selectedNodeId: string;
  readonly onSelectNode: (nodeId: string) => void;
  readonly language: Language;
}

interface NodeRect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

interface ComputedEdge {
  readonly key: string;
  readonly path: string;
  readonly labelX: number;
  readonly labelY: number;
  readonly kind: FlowEdgeKind;
  readonly label?: string;
}

const ICON_MAP: Readonly<Record<string, LucideIcon>> = {
  activity: Activity,
  'book-open': BookOpen,
  bot: Bot,
  brain: Brain,
  calculator: Calculator,
  cpu: Cpu,
  database: Database,
  eye: Eye,
  'file-text': FileText,
  filter: Filter,
  'git-branch': GitBranch,
  globe: Globe,
  keyboard: Keyboard,
  layers: Layers,
  lock: Lock,
  mic: Mic,
  network: Network,
  radio: Radio,
  server: Server,
  shield: Shield,
  sliders: SlidersHorizontal,
  terminal: Terminal,
  waveform: AudioWaveform,
  workflow: Workflow,
};

function getNodeIcon(iconKey: FlowIconKey): LucideIcon {
  return ICON_MAP[iconKey] ?? Cpu;
}

function buildEdgePath(
  edge: FlowEdge,
  fromNode: FlowNode,
  toNode: FlowNode,
  fromRect: NodeRect,
  toRect: NodeRect,
  canvasWidth: number,
  canvasHeight: number,
  topLaneY: number,
  bottomLaneY: number,
  feedbackTopIndex: number,
  feedbackBottomIndex: number,
): { path: string; labelX: number; labelY: number } {
  const fromCx = fromRect.x + fromRect.width / 2;
  const fromCy = fromRect.y + fromRect.height / 2;
  const toCx = toRect.x + toRect.width / 2;
  const toCy = toRect.y + toRect.height / 2;

  // Feedback / backward loop edge
  if (edge.kind === 'feedback' || fromNode.col > toNode.col) {
    const useTopLane = fromNode.row === 1 && toNode.row === 1;
    if (useTopLane) {
      const laneY = Math.max(14, topLaneY - feedbackTopIndex * 18);
      const startX = fromCx;
      const startY = fromRect.y;
      const endX = toCx;
      const endY = toRect.y;
      const r = Math.min(12, Math.abs(startX - endX) / 4);
      const path = [
        `M ${startX} ${startY}`,
        `L ${startX} ${laneY + r}`,
        `Q ${startX} ${laneY} ${startX - r} ${laneY}`,
        `L ${endX + r} ${laneY}`,
        `Q ${endX} ${laneY} ${endX} ${laneY + r}`,
        `L ${endX} ${endY}`,
      ].join(' ');
      return {
        path,
        labelX: (startX + endX) / 2,
        labelY: laneY,
      };
    }

    const laneY = Math.min(
      canvasHeight - 14,
      bottomLaneY + feedbackBottomIndex * 18,
    );
    const startX = fromCx;
    const startY = fromRect.y + fromRect.height;
    const endX = toCx;
    const endY = toRect.y + toRect.height;
    const r = Math.min(12, Math.abs(startX - endX) / 4);
    const path = [
      `M ${startX} ${startY}`,
      `L ${startX} ${laneY - r}`,
      `Q ${startX} ${laneY} ${startX - r} ${laneY}`,
      `L ${endX + r} ${laneY}`,
      `Q ${endX} ${laneY} ${endX} ${laneY - r}`,
      `L ${endX} ${endY}`,
    ].join(' ');
    return {
      path,
      labelX: (startX + endX) / 2,
      labelY: laneY,
    };
  }

  // Same-column vertical edge
  if (fromNode.col === toNode.col) {
    const goingDown = toRect.y >= fromRect.y;
    const startX = fromCx;
    const startY = goingDown ? fromRect.y + fromRect.height : fromRect.y;
    const endX = toCx;
    const endY = goingDown ? toRect.y : toRect.y + toRect.height;
    const path = `M ${startX} ${startY} L ${endX} ${endY}`;
    return {
      path,
      labelX: Math.min(canvasWidth - 48, startX + 8),
      labelY: (startY + endY) / 2,
    };
  }

  // Forward edge (left -> right)
  const startX = fromRect.x + fromRect.width;
  const startY = fromCy;
  const endX = toRect.x;
  const endY = toCy;
  const dx = Math.max(24, (endX - startX) * 0.52);

  if (Math.abs(startY - endY) < 4) {
    const path = `M ${startX} ${startY} L ${endX} ${endY}`;
    return {
      path,
      labelX: (startX + endX) / 2,
      labelY: startY - 13,
    };
  }

  const path = `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`;
  return {
    path,
    labelX: (startX + endX) / 2,
    labelY: (startY + endY) / 2,
  };
}

export function FlowchartCanvas({
  diagram,
  selectedNodeId,
  onSelectNode,
  language,
}: FlowchartCanvasProps) {
  const desktopCanvasRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [rects, setRects] = useState<Readonly<Record<string, NodeRect>>>({});
  const [canvasSize, setCanvasSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const t = useCallback(
    (text: { readonly zh: string; readonly en: string }) =>
      language === 'zh' ? text.zh : text.en,
    [language],
  );

  const nodeMap = useMemo(() => {
    const map: Record<string, FlowNode> = {};
    for (const node of diagram.nodes) {
      map[node.id] = node;
    }
    return map;
  }, [diagram.nodes]);

  const orderedNodes = useMemo(
    () =>
      [...diagram.nodes].sort((a, b) =>
        a.col !== b.col ? a.col - b.col : a.row - b.row,
      ),
    [diagram.nodes],
  );

  const hasTopFeedback = useMemo(
    () =>
      diagram.edges.some((edge) => {
        const from = nodeMap[edge.from];
        const to = nodeMap[edge.to];
        return (
          from &&
          to &&
          (edge.kind === 'feedback' || from.col > to.col) &&
          from.row === 1 &&
          to.row === 1
        );
      }),
    [diagram.edges, nodeMap],
  );

  const hasBottomFeedback = useMemo(
    () =>
      diagram.edges.some((edge) => {
        const from = nodeMap[edge.from];
        const to = nodeMap[edge.to];
        return (
          from &&
          to &&
          (edge.kind === 'feedback' || from.col > to.col) &&
          !(from.row === 1 && to.row === 1)
        );
      }),
    [diagram.edges, nodeMap],
  );

  const measurePositions = useCallback(() => {
    const container = desktopCanvasRef.current;
    if (!container) return;
    const containerBox = container.getBoundingClientRect();
    if (containerBox.width === 0 || containerBox.height === 0) return;

    const nextRects: Record<string, NodeRect> = {};
    for (const node of diagram.nodes) {
      const el = nodeRefs.current[node.id];
      if (!el) continue;
      const box = el.getBoundingClientRect();
      nextRects[node.id] = {
        x: box.left - containerBox.left,
        y: box.top - containerBox.top,
        width: box.width,
        height: box.height,
      };
    }

    setCanvasSize({ width: containerBox.width, height: containerBox.height });
    setRects(nextRects);
  }, [diagram.nodes]);

  useLayoutEffect(() => {
    measurePositions();
    const raf = window.requestAnimationFrame(measurePositions);
    return () => window.cancelAnimationFrame(raf);
  }, [measurePositions, language, diagram.projectId]);

  useEffect(() => {
    const container = desktopCanvasRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      measurePositions();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [measurePositions]);

  const computedEdges = useMemo<readonly ComputedEdge[]>(() => {
    if (canvasSize.width === 0 || canvasSize.height === 0) return [];

    const allRects = Object.values(rects);
    if (allRects.length === 0) return [];

    const minTop = Math.min(...allRects.map((r) => r.y));
    const maxBottom = Math.max(...allRects.map((r) => r.y + r.height));
    const topLaneY = Math.max(16, minTop - 22);
    const bottomLaneY = Math.min(canvasSize.height - 16, maxBottom + 24);

    let feedbackTopCount = 0;
    let feedbackBottomCount = 0;

    const result: ComputedEdge[] = [];
    for (const edge of diagram.edges) {
      const fromNode = nodeMap[edge.from];
      const toNode = nodeMap[edge.to];
      const fromRect = rects[edge.from];
      const toRect = rects[edge.to];
      if (!fromNode || !toNode || !fromRect || !toRect) continue;

      const isFeedback = edge.kind === 'feedback' || fromNode.col > toNode.col;
      const isTopFeedback =
        isFeedback && fromNode.row === 1 && toNode.row === 1;
      const topIdx = isTopFeedback ? feedbackTopCount++ : 0;
      const bottomIdx = isFeedback && !isTopFeedback ? feedbackBottomCount++ : 0;

      const { path, labelX, labelY } = buildEdgePath(
        edge,
        fromNode,
        toNode,
        fromRect,
        toRect,
        canvasSize.width,
        canvasSize.height,
        topLaneY,
        bottomLaneY,
        topIdx,
        bottomIdx,
      );

      result.push({
        key: `${edge.from}->${edge.to}-${edge.kind}`,
        path,
        labelX,
        labelY,
        kind: edge.kind,
        label: edge.label ? t(edge.label) : undefined,
      });
    }

    return result;
  }, [canvasSize, diagram.edges, nodeMap, rects, t]);

  const handleNodeKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
      let nextIndex = -1;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (currentIndex + 1) % orderedNodes.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex =
          (currentIndex - 1 + orderedNodes.length) % orderedNodes.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = orderedNodes.length - 1;
      }

      if (nextIndex >= 0) {
        event.preventDefault();
        const target = orderedNodes[nextIndex];
        if (target) {
          onSelectNode(target.id);
          nodeRefs.current[target.id]?.focus();
        }
      }
    },
    [onSelectNode, orderedNodes],
  );

  const markerPrefix = `fc-${diagram.projectId}`;

  return (
    <div
      className="rounded-xl border border-line bg-surface-muted/45 p-3 sm:p-4"
      aria-label={t(diagram.title)}
    >
      {/* Legend & interaction hint */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span className="font-mono">
          {language === 'zh'
            ? '点击或使用方向键切换节点，查看真实逻辑与配置契约'
            : 'Click or use arrow keys to inspect each stage & real contract'}
        </span>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 bg-accent" />
            {language === 'zh' ? '主链路' : 'Primary'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 bg-muted" />
            {language === 'zh' ? '分支' : 'Branch'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 border-t border-dashed border-accent" />
            {language === 'zh' ? '反馈闭环' : 'Feedback'}
          </span>
        </div>
      </div>

      {/* Desktop horizontal 2D grid + SVG overlay */}
      <div className="hidden md:block">
        {/* Layer boundary headers */}
        {diagram.layers && diagram.layers.length > 0 && (
          <div
            className="mb-2 grid gap-x-6"
            style={{
              gridTemplateColumns: `repeat(${diagram.columns}, minmax(0, 1fr))`,
            }}
          >
            {diagram.layers.map((layer) => (
              <div
                key={layer.id}
                style={{
                  gridColumn: `${layer.colStart} / span ${layer.colSpan}`,
                }}
                className="rounded-lg border border-dashed border-line bg-surface/70 px-2.5 py-1 text-center font-mono text-[11px] font-medium tracking-wide text-muted"
              >
                {t(layer.label)}
              </div>
            ))}
          </div>
        )}

        <div
          ref={desktopCanvasRef}
          className={`relative ${hasTopFeedback ? 'pt-9' : 'pt-1'} ${
            hasBottomFeedback ? 'pb-10' : 'pb-1'
          }`}
        >
          {/* SVG connector layer */}
          {canvasSize.width > 0 && canvasSize.height > 0 && (
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              width={canvasSize.width}
              height={canvasSize.height}
              viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
              aria-hidden="true"
            >
              <defs>
                <marker
                  id={`${markerPrefix}-primary`}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)" />
                </marker>
                <marker
                  id={`${markerPrefix}-branch`}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--muted)" />
                </marker>
                <marker
                  id={`${markerPrefix}-feedback`}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)" />
                </marker>
              </defs>

              {computedEdges.map((edge) => {
                const isPrimary = edge.kind === 'primary';
                const isFeedback = edge.kind === 'feedback';
                const strokeColor =
                  isPrimary || isFeedback ? 'var(--accent)' : 'var(--muted)';
                const markerId = isPrimary
                  ? `${markerPrefix}-primary`
                  : isFeedback
                    ? `${markerPrefix}-feedback`
                    : `${markerPrefix}-branch`;

                return (
                  <g key={edge.key}>
                    <path
                      d={edge.path}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={isPrimary ? 2 : 1.5}
                      strokeOpacity={isPrimary ? 0.9 : 0.72}
                      strokeDasharray={isFeedback ? '5 4' : undefined}
                      markerEnd={`url(#${markerId})`}
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* Edge label pills rendered above node layer so labels are never clipped */}
          {canvasSize.width > 0 && canvasSize.height > 0 && (
            <div
              className="pointer-events-none absolute inset-0 z-20 overflow-visible"
              aria-hidden="true"
            >
              {computedEdges.map((edge) =>
                edge.label ? (
                  <span
                    key={`lbl-${edge.key}`}
                    style={{
                      left: `${edge.labelX}px`,
                      top: `${edge.labelY}px`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute whitespace-nowrap rounded-full border border-line bg-surface/95 px-2 py-0.5 font-mono text-[9.5px] leading-none shadow-xs ${
                      edge.kind === 'feedback' ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {edge.label}
                  </span>
                ) : null,
              )}
            </div>
          )}

          {/* 2D Grid of interactive nodes */}
          <div
            className="relative z-10 grid items-stretch gap-x-10 gap-y-7"
            style={{
              gridTemplateColumns: `repeat(${diagram.columns}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${diagram.rows}, minmax(0, auto))`,
            }}
          >
            {orderedNodes.map((node, idx) => {
              const Icon = getNodeIcon(node.iconKey);
              const isSelected = node.id === selectedNodeId;
              return (
                <button
                  key={node.id}
                  ref={(el) => {
                    nodeRefs.current[node.id] = el;
                  }}
                  type="button"
                  onClick={() => onSelectNode(node.id)}
                  onKeyDown={(e) => handleNodeKeyDown(e, idx)}
                  aria-pressed={isSelected}
                  style={{
                    gridColumn: node.col,
                    gridRow: node.row,
                  }}
                  className={`group flex min-h-[104px] w-full flex-col justify-between rounded-xl border p-3 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-accent bg-accent-soft/80 shadow-sm ring-1 ring-accent/40'
                      : 'border-line bg-surface hover:border-accent/60 hover:bg-surface'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                        isSelected
                          ? 'border-accent/40 bg-accent text-bg'
                          : 'border-line bg-surface-muted text-accent'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="mt-2">
                    <div className="text-xs font-semibold leading-snug text-ink">
                      {t(node.title)}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted">
                      {t(node.summary)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile vertical stack (< 768px) */}
      <div className="flex flex-col gap-2 md:hidden">
        {orderedNodes.map((node, idx) => {
          const Icon = getNodeIcon(node.iconKey);
          const isSelected = node.id === selectedNodeId;
          const outgoingEdges = diagram.edges.filter(
            (e) => e.from === node.id && e.kind !== 'feedback',
          );
          return (
            <div key={node.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => onSelectNode(node.id)}
                aria-pressed={isSelected}
                className={`flex min-h-[44px] w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                  isSelected
                    ? 'border-accent bg-accent-soft/80 ring-1 ring-accent/40'
                    : 'border-line bg-surface hover:border-accent/60'
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                    isSelected
                      ? 'border-accent/40 bg-accent text-bg'
                      : 'border-line bg-surface-muted text-accent'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-muted">
                      {t(node.layer)}
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-ink">
                    {t(node.title)}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {t(node.summary)}
                  </p>
                </div>
              </button>

              {idx < orderedNodes.length - 1 && (
                <div className="flex items-center gap-2 py-1 pl-5 text-[11px] text-muted">
                  <ArrowDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {outgoingEdges[0]?.label && (
                    <span className="font-mono">{t(outgoingEdges[0].label)}</span>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Mobile feedback loop indicator */}
        {diagram.edges
          .filter((e) => e.kind === 'feedback')
          .map((edge) => {
            const fromNode = nodeMap[edge.from];
            const toNode = nodeMap[edge.to];
            if (!fromNode || !toNode) return null;
            return (
              <div
                key={`mobile-fb-${edge.from}-${edge.to}`}
                className="mt-1 flex items-center gap-2 rounded-lg border border-dashed border-accent/50 bg-accent-soft/40 px-3 py-2 text-[11px] text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <span className="font-mono">
                  {t(fromNode.title)}
                </span>
                <ArrowRight className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
                <span className="font-mono">{t(toNode.title)}</span>
                {edge.label && (
                  <span className="ml-auto font-mono text-accent">
                    ({t(edge.label)})
                  </span>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}
