import type { Language } from '../types/portfolio';

export interface SchematicIllustrationProps {
  readonly schematicId: string;
  readonly activeNodeId?: string;
  readonly language: Language;
}

function activeStyle(isActive: boolean) {
  return {
    fill: isActive ? 'var(--accent-soft)' : 'var(--surface)',
    stroke: isActive ? 'var(--accent)' : 'var(--line)',
    strokeWidth: isActive ? 1.8 : 1.1,
  };
}

function PoiSchematic({
  activeNodeId,
  language,
}: {
  readonly activeNodeId?: string;
  readonly language: Language;
}) {
  const zh = language === 'zh';
  const feedsActive = activeNodeId === 'poi-feeds';
  const dedupActive = activeNodeId === 'poi-dedup';
  const scoreActive = activeNodeId === 'poi-score';
  const pushActive = activeNodeId === 'poi-push';
  const radarActive = activeNodeId === 'poi-radar';

  return (
    <svg
      viewBox="0 0 680 220"
      className="h-auto w-full"
      role="img"
      aria-label={
        zh
          ? 'POI 7 维加权漏斗与分发闭环原理图'
          : 'POI 7D weighted filter funnel and delivery schematic'
      }
    >
      {/* 9D Input Streams */}
      <g {...activeStyle(feedsActive)}>
        <rect x="16" y="28" width="128" height="164" rx="10" />
      </g>
      <text
        x="80"
        y="48"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--ink)"
      >
        {zh ? '9 维官方源' : '9D Official Feeds'}
      </text>
      {['DAAD / Erasmus', 'LFX Mentorship', 'Hackathons', 'Remote Roles'].map(
        (item, idx) => (
          <g key={item} transform={`translate(26, ${62 + idx * 30})`}>
            <rect
              width="108"
              height="22"
              rx="5"
              fill="var(--surface-muted)"
              stroke="var(--line)"
            />
            <text
              x="54"
              y="14"
              textAnchor="middle"
              fontSize="9"
              fontFamily="var(--font-mono)"
              fill="var(--muted)"
            >
              {item}
            </text>
          </g>
        ),
      )}

      {/* Dedup + 7D Funnel */}
      <path
        d="M 144 110 L 176 110"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
      />
      <g {...activeStyle(dedupActive)}>
        <rect x="176" y="64" width="102" height="92" rx="10" />
      </g>
      <text
        x="227"
        y="92"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? 'URL & 哈希去重' : 'URL / Hash Dedup'}
      </text>
      <text
        x="227"
        y="112"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        SQLite seen_url
      </text>
      <text
        x="227"
        y="130"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh ? '单次入评' : '1x eval'}
      </text>

      {/* Funnel Polygon for 7D Scoring */}
      <path
        d="M 278 110 L 306 110"
        stroke="var(--accent)"
        strokeWidth="1.6"
        fill="none"
      />
      <g {...activeStyle(scoreActive)}>
        <polygon points="306,42 456,64 456,156 306,178" />
      </g>
      <text
        x="381"
        y="66"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '7D 加权决策漏斗' : '7D Scoring Funnel'}
      </text>
      <text
        x="381"
        y="88"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        +1.5 value/skill/future
      </text>
      <text
        x="381"
        y="105"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        +1.0 network/income
      </text>
      <text
        x="381"
        y="122"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        -0.8 time / -0.8 risk
      </text>
      <rect
        x="336"
        y="132"
        width="90"
        height="20"
        rx="10"
        fill="var(--accent)"
      />
      <text
        x="381"
        y="145"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--bg)"
      >
        {zh ? '门槛 ≥ 8.0' : 'Gate ≥ 8.0'}
      </text>

      {/* Fork: Telegram / Notion vs Spider Radar */}
      <path
        d="M 456 88 C 484 88, 484 56, 512 56"
        stroke="var(--accent)"
        strokeWidth="1.8"
        fill="none"
      />
      <path
        d="M 456 132 C 484 132, 484 162, 512 162"
        stroke="var(--muted)"
        strokeWidth="1.4"
        fill="none"
      />

      {/* Push Fork */}
      <g {...activeStyle(pushActive)}>
        <rect x="512" y="24" width="152" height="68" rx="10" />
      </g>
      <text
        x="588"
        y="46"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        Telegram + Notion
      </text>
      <text
        x="588"
        y="64"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh ? '高杠杆直推手机' : 'High-leverage push'}
      </text>
      <text
        x="588"
        y="80"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '需官方原页复核' : 'Verify on official page'}
      </text>

      {/* Spider Radar Inset */}
      <g {...activeStyle(radarActive)}>
        <rect x="512" y="106" width="152" height="92" rx="10" />
      </g>
      <g transform="translate(556, 152)">
        <polygon
          points="0,-24 22,-7 14,20 -14,20 -22,-7"
          fill="none"
          stroke="var(--line)"
        />
        <polygon
          points="0,-14 13,-4 8,12 -8,12 -13,-4"
          fill="none"
          stroke="var(--line)"
        />
        <polygon
          points="0,-21 18,-4 10,16 -12,8 -15,-6"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.4"
        />
      </g>
      <text
        x="622"
        y="142"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? 'SVG 雷达' : 'SVG Radar'}
      </text>
      <text
        x="622"
        y="158"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        server.py
      </text>
      <text
        x="622"
        y="174"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--accent)"
      >
        {zh ? '校准权重' : 'Tune weights'}
      </text>
    </svg>
  );
}

function PaiSchematic({
  activeNodeId,
  language,
}: {
  readonly activeNodeId?: string;
  readonly language: Language;
}) {
  const zh = language === 'zh';
  return (
    <svg
      viewBox="0 0 680 220"
      className="h-auto w-full"
      role="img"
      aria-label={
        zh
          ? 'Project PAI 本地双轨记忆库与确认门禁拓扑'
          : 'Project PAI local privacy vault and approval gate schematic'
      }
    >
      {/* Capture */}
      <g {...activeStyle(activeNodeId === 'pai-capture')}>
        <rect x="18" y="64" width="124" height="92" rx="10" />
      </g>
      <text
        x="80"
        y="94"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '多端输入捕获' : 'Multi-End Capture'}
      </text>
      <text
        x="80"
        y="114"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        Telegram + Next.js
      </text>
      <text
        x="80"
        y="132"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--accent)"
      >
        FastAPI Monolith
      </text>

      {/* Privacy Vault Frame */}
      <rect
        x="166"
        y="22"
        width="186"
        height="176"
        rx="12"
        fill="var(--surface-muted)"
        stroke="var(--line)"
        strokeDasharray="4 3"
      />
      <text
        x="259"
        y="40"
        textAnchor="middle"
        fontSize="9.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        {zh ? 'LOCAL PRIVACY VAULT' : 'LOCAL PRIVACY VAULT'}
      </text>

      {/* PG */}
      <g {...activeStyle(activeNodeId === 'pai-postgres')}>
        <rect x="180" y="50" width="158" height="62" rx="8" />
      </g>
      <text
        x="259"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        PostgreSQL
      </text>
      <text
        x="259"
        y="93"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh ? '规范事实与目标状态' : 'Canonical Facts & Goals'}
      </text>

      {/* Qdrant */}
      <g {...activeStyle(activeNodeId === 'pai-qdrant')}>
        <rect x="180" y="122" width="158" height="62" rx="8" />
      </g>
      <text
        x="259"
        y="146"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        Qdrant
      </text>
      <text
        x="259"
        y="165"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        {zh ? '语义反思向量索引' : 'Semantic Vector Recall'}
      </text>

      {/* Arrows into Vault & Reasoner */}
      <path d="M 142 96 L 180 82" stroke="var(--accent)" strokeWidth="1.6" />
      <path d="M 142 124 L 180 152" stroke="var(--muted)" strokeWidth="1.4" />
      <path d="M 338 82 L 382 102" stroke="var(--accent)" strokeWidth="1.6" />
      <path d="M 338 152 L 382 118" stroke="var(--muted)" strokeWidth="1.4" />

      {/* Retrieval Before Reasoning */}
      <g {...activeStyle(activeNodeId === 'pai-reasoner')}>
        <rect x="382" y="58" width="134" height="104" rx="10" />
      </g>
      <text
        x="449"
        y="84"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        RETRIEVAL FIRST
      </text>
      <text
        x="449"
        y="105"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '检索先于推理' : 'Grounded Context'}
      </text>
      <text
        x="449"
        y="125"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '先拉取事实再调用 LLM' : 'Fetch SQL + Vectors first'}
      </text>
      <text
        x="449"
        y="144"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        OpenRouter LLM
      </text>

      {/* Human Gate */}
      <path d="M 516 110 L 542 110" stroke="var(--accent)" strokeWidth="1.6" />
      <g {...activeStyle(activeNodeId === 'pai-gate')}>
        <rect x="542" y="58" width="120" height="104" rx="10" />
      </g>
      <text
        x="602"
        y="86"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '人类确认门禁' : 'Human Gate'}
      </text>
      <rect
        x="558"
        y="100"
        width="88"
        height="22"
        rx="6"
        fill="var(--accent)"
      />
      <text
        x="602"
        y="114"
        textAnchor="middle"
        fontSize="9"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--bg)"
      >
        {zh ? '高影响需批准' : 'Approve Write'}
      </text>
      <text
        x="602"
        y="142"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '周/月复盘回写' : 'Audit & Write-back'}
      </text>

      {/* Feedback loop */}
      <path
        d="M 602 162 L 602 204 L 259 204 L 259 184"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

function HermesSchematic({
  activeNodeId,
  language,
}: {
  readonly activeNodeId?: string;
  readonly language: Language;
}) {
  const zh = language === 'zh';
  return (
    <svg
      viewBox="0 0 680 220"
      className="h-auto w-full"
      role="img"
      aria-label={
        zh
          ? 'Hermes Debian VPS 四核矩阵与 Webhook 静默拓扑'
          : 'Hermes Debian VPS systemd and webhook topology'
      }
    >
      {/* Debian VPS outer boundary */}
      <rect
        x="16"
        y="18"
        width="444"
        height="184"
        rx="12"
        fill="var(--surface-muted)"
        stroke="var(--line)"
      />
      <text
        x="32"
        y="38"
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        DEBIAN VPS · 24/7 SYSTEMD & CRON
      </text>

      {/* Cron block */}
      <g {...activeStyle(activeNodeId === 'hermes-cron')}>
        <rect x="30" y="54" width="112" height="132" rx="8" />
      </g>
      <text
        x="86"
        y="84"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        18 CRON
      </text>
      <text
        x="86"
        y="104"
        textAnchor="middle"
        fontSize="9.5"
        fill="var(--ink)"
      >
        {zh ? '定时管线' : 'Pipelines'}
      </text>
      <text
        x="86"
        y="126"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '晨报 / 持仓 / 巡检' : 'Digests / Watch / Ops'}
      </text>
      <text
        x="86"
        y="162"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        Restart=on-failure
      </text>

      {/* Quad-core 2x2 matrix */}
      <path d="M 142 120 L 166 120" stroke="var(--accent)" strokeWidth="1.6" />

      {[
        {
          id: 'Intel',
          sub: zh ? '外部情报' : 'External Feeds',
          x: 166,
          y: 54,
          active: activeNodeId === 'hermes-intel',
        },
        {
          id: 'Ops',
          sub: zh ? '磁盘/存活' : 'Host Health',
          x: 266,
          y: 54,
          active: activeNodeId === 'hermes-intel',
        },
        {
          id: 'Main',
          sub: zh ? '静默决策' : 'Zero-Noise',
          x: 166,
          y: 124,
          active: activeNodeId === 'hermes-main',
        },
        {
          id: 'Innovate',
          sub: zh ? '沙箱实验' : 'Experiments',
          x: 266,
          y: 124,
          active: activeNodeId === 'hermes-main',
        },
      ].map((core) => (
        <g key={core.id}>
          <g {...activeStyle(core.active)}>
            <rect x={core.x} y={core.y} width="90" height="60" rx="8" />
          </g>
          <text
            x={core.x + 45}
            y={core.y + 26}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            fill="var(--ink)"
          >
            {core.id}
          </text>
          <text
            x={core.x + 45}
            y={core.y + 44}
            textAnchor="middle"
            fontSize="8.5"
            fill="var(--muted)"
          >
            {core.sub}
          </text>
        </g>
      ))}

      {/* Silence Gate */}
      <rect
        x="374"
        y="76"
        width="74"
        height="88"
        rx="8"
        fill="var(--surface)"
        stroke="var(--accent)"
        strokeDasharray="3 2"
      />
      <text
        x="411"
        y="102"
        textAnchor="middle"
        fontSize="9"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        exit == 0
      </text>
      <text
        x="411"
        y="118"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        SILENT_OK
      </text>
      <line x1="384" y1="128" x2="438" y2="128" stroke="var(--line)" />
      <text
        x="411"
        y="145"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--ink)"
      >
        {zh ? '异常 → 告警' : 'Err → Alert'}
      </text>

      {/* External outputs */}
      <path d="M 448 96 L 494 64" stroke="var(--accent)" strokeWidth="1.6" />
      <path d="M 448 144 L 494 164" stroke="var(--muted)" strokeWidth="1.4" />

      <g {...activeStyle(activeNodeId === 'hermes-alert')}>
        <rect x="494" y="28" width="170" height="72" rx="10" />
      </g>
      <text
        x="579"
        y="54"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        Telegram Webhook
      </text>
      <text
        x="579"
        y="72"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh ? '零噪音异常全量栈推送' : 'Anomaly full-trace push'}
      </text>

      <g {...activeStyle(activeNodeId === 'hermes-vless')}>
        <rect x="494" y="122" width="170" height="74" rx="10" />
      </g>
      <text
        x="579"
        y="148"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        VLESS + TLS
      </text>
      <text
        x="579"
        y="168"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        {zh ? '抗审查加密管理链路' : 'Resilient encrypted link'}
      </text>
    </svg>
  );
}

function AfterimageSchematic({
  activeNodeId,
  language,
}: {
  readonly activeNodeId?: string;
  readonly language: Language;
}) {
  const zh = language === 'zh';
  return (
    <svg
      viewBox="0 0 680 220"
      className="h-auto w-full"
      role="img"
      aria-label={
        zh
          ? 'Afterimage KWin 与 evdev 采集至 Obsidian 复盘闭环'
          : 'Afterimage KWin and evdev to Obsidian retrospective loop'
      }
    >
      {/* KWin + evdev sensors */}
      <g {...activeStyle(activeNodeId === 'ai-kwin')}>
        <rect x="18" y="26" width="144" height="74" rx="10" />
      </g>
      <text
        x="90"
        y="50"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        KWin 6 (5s Tick)
      </text>
      <text
        x="90"
        y="68"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh ? '零截屏 · <20MB RAM' : 'Zero screenshot · <20MB'}
      </text>
      <text
        x="90"
        y="84"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        windowActivated + D-Bus
      </text>

      <g {...activeStyle(activeNodeId === 'ai-evdev')}>
        <rect x="18" y="116" width="144" height="74" rx="10" />
      </g>
      <text
        x="90"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? 'evdev 盲计数' : 'Blind evdev'}
      </text>
      <text
        x="90"
        y="158"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        KPM + mouse_meters
      </text>
      <text
        x="90"
        y="174"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '不存键码与坐标' : 'No keycodes / coords'}
      </text>

      {/* Regex Scrub + SQLite WAL */}
      <path d="M 162 63 L 198 95" stroke="var(--accent)" strokeWidth="1.6" />
      <path d="M 162 153 L 198 122" stroke="var(--muted)" strokeWidth="1.4" />

      <g {...activeStyle(activeNodeId === 'ai-wal')}>
        <rect x="198" y="54" width="140" height="108" rx="10" />
      </g>
      <text
        x="268"
        y="80"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '正则脱敏 + WAL' : 'Regex + WAL'}
      </text>
      <rect
        x="212"
        y="92"
        width="112"
        height="24"
        rx="5"
        fill="var(--surface-muted)"
        stroke="var(--line)"
      />
      <text
        x="268"
        y="108"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        strip ghp_ / sk- / Bearer
      </text>
      <text
        x="268"
        y="140"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        checkpoint(TRUNCATE)
      </text>

      {/* Snapshot copy -> AI */}
      <path d="M 338 108 L 372 108" stroke="var(--accent)" strokeWidth="1.6" />
      <g {...activeStyle(activeNodeId === 'ai-engine')}>
        <rect x="372" y="54" width="136" height="108" rx="10" />
      </g>
      <text
        x="440"
        y="78"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        /tmp mode=ro
      </text>
      <text
        x="440"
        y="98"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        Ollama / Cloud LLM
      </text>
      <text
        x="440"
        y="118"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        qwen2.5:7b · Gemini
      </text>
      <text
        x="440"
        y="142"
        textAnchor="middle"
        fontSize="8"
        fill="var(--muted)"
      >
        {zh ? '行为启发式 · 非医疗指标' : 'Heuristics · non-medical'}
      </text>

      {/* Obsidian & ask CLI */}
      <path d="M 508 108 L 538 108" stroke="var(--accent)" strokeWidth="1.6" />
      <g {...activeStyle(activeNodeId === 'ai-sink')}>
        <rect x="538" y="54" width="124" height="108" rx="10" />
      </g>
      <text
        x="600"
        y="84"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        Obsidian & CLI
      </text>
      <text
        x="600"
        y="106"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        Daily Markdown
      </text>
      <text
        x="600"
        y="128"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        afterimage ask
      </text>

      {/* Ask feedback loop */}
      <path
        d="M 600 162 L 600 198 L 440 198 L 440 162"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeDasharray="4 3"
      />
      <text
        x="520"
        y="192"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh ? '自然语言追溯回查' : 'Natural-language query loop'}
      </text>
    </svg>
  );
}

function WhisperSchematic({
  activeNodeId,
  language,
}: {
  readonly activeNodeId?: string;
  readonly language: Language;
}) {
  const zh = language === 'zh';
  return (
    <svg
      viewBox="0 0 680 220"
      className="h-auto w-full"
      role="img"
      aria-label={
        zh
          ? 'Linux Whisper PipeWire 至 GPU 显存常驻与 Wayland 注入时序图'
          : 'Linux Whisper PipeWire to GPU VRAM resident and Wayland timing diagram'
      }
    >
      {/* Stage Lanes */}
      {[
        {
          x: 18,
          w: 142,
          title: 'Meta+H + PipeWire',
          sub: zh ? '16kHz 单声道零冷启' : '16kHz PCM · 0 cold boot',
          barY: 74,
          barW: 118,
          active:
            activeNodeId === 'whisper-hotkey' ||
            activeNodeId === 'whisper-pipewire',
        },
        {
          x: 176,
          w: 146,
          title: 'VAD + UDS IPC',
          sub: zh ? '静音裁切 · AF_UNIX' : 'Silence trim · AF_UNIX',
          barY: 102,
          barW: 122,
          active: activeNodeId === 'whisper-vad',
        },
        {
          x: 338,
          w: 174,
          title: 'GPU VRAM Resident',
          sub: 'large-v3-turbo FP16',
          barY: 130,
          barW: 150,
          active: activeNodeId === 'whisper-cuda',
        },
        {
          x: 528,
          w: 134,
          title: 'Wayland Inject',
          sub: 'ydotool virtual key',
          barY: 158,
          barW: 110,
          active: activeNodeId === 'whisper-inject',
        },
      ].map((stage, i) => (
        <g key={stage.title}>
          <g {...activeStyle(stage.active)}>
            <rect x={stage.x} y="24" width={stage.w} height="162" rx="10" />
          </g>
          <text
            x={stage.x + stage.w / 2}
            y="44"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="var(--ink)"
          >
            {stage.title}
          </text>
          <text
            x={stage.x + stage.w / 2}
            y="60"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
            fill="var(--muted)"
          >
            {stage.sub}
          </text>
          {/* Timing block */}
          <rect
            x={stage.x + 12}
            y={stage.barY}
            width={stage.barW}
            height="18"
            rx="4"
            fill={stage.active ? 'var(--accent)' : 'var(--accent-soft)'}
            stroke="var(--accent)"
            strokeWidth="1"
          />
          <text
            x={stage.x + 12 + stage.barW / 2}
            y={stage.barY + 12.5}
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            fill={stage.active ? 'var(--bg)' : 'var(--ink)'}
          >
            {i === 0
              ? 't0: capture'
              : i === 1
                ? 't1: trim+IPC'
                : i === 2
                  ? 't2: CUDA infer'
                  : 't3: keystroke'}
          </text>
        </g>
      ))}

      {/* Bottom Total Latency Bracket */}
      <line
        x1="30"
        y1="200"
        x2="650"
        y2="200"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <line x1="30" y1="194" x2="30" y2="206" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="650" y1="194" x2="650" y2="206" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="230" y="191" width="220" height="18" rx="9" fill="var(--bg)" stroke="var(--accent)" />
      <text
        x="340"
        y="203"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh
          ? '实测端到端上屏延迟 ~300ms · 完全离线'
          : 'Measured E2E Latency ~300ms · 100% Offline'}
      </text>
    </svg>
  );
}

function TimeTrackerSchematic({
  activeNodeId,
  language,
}: {
  readonly activeNodeId?: string;
  readonly language: Language;
}) {
  const zh = language === 'zh';
  return (
    <svg
      viewBox="0 0 680 220"
      className="h-auto w-full"
      role="img"
      aria-label={
        zh
          ? 'Desktop TimeTracker KWin D-Bus 至 SQLite WAL 缓冲架构图'
          : 'Desktop TimeTracker KWin D-Bus to SQLite WAL buffer schematic'
      }
    >
      {/* KWin + Probe */}
      <g {...activeStyle(activeNodeId === 'tt-kwin')}>
        <rect x="18" y="28" width="140" height="72" rx="10" />
      </g>
      <text
        x="88"
        y="52"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        KWin + qdbus6
      </text>
      <text
        x="88"
        y="70"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh ? '0 pip 依赖 · ~13MB' : '0 pip deps · ~13MB RAM'}
      </text>
      <text x="88" y="86" textAnchor="middle" fontSize="8.5" fill="var(--muted)">
        Python 3 stdlib
      </text>

      <g {...activeStyle(activeNodeId === 'tt-input')}>
        <rect x="18" y="116" width="140" height="72" rx="10" />
      </g>
      <text
        x="88"
        y="142"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '无痕活跃探测' : 'Blind Idle Probe'}
      </text>
      <text
        x="88"
        y="162"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        active / idle / locked
      </text>

      {/* 3-Tier Classifier */}
      <path d="M 158 64 L 194 96" stroke="var(--accent)" strokeWidth="1.6" />
      <path d="M 158 152 L 194 122" stroke="var(--muted)" strokeWidth="1.4" />

      <g {...activeStyle(activeNodeId === 'tt-classify')}>
        <rect x="194" y="42" width="152" height="134" rx="10" />
      </g>
      <text
        x="270"
        y="64"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '三级渐进识别' : '3-Tier Classifier'}
      </text>
      {[
        zh ? '1. 自定义规则' : '1. User Rules',
        '2. XDG .desktop',
        zh ? '3. 进程名兜底' : '3. Process Fallback',
      ].map((tier, idx) => (
        <g key={tier} transform={`translate(206, ${76 + idx * 30})`}>
          <rect
            width="128"
            height="22"
            rx="5"
            fill="var(--surface-muted)"
            stroke="var(--line)"
          />
          <text
            x="64"
            y="14"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
            fill="var(--ink)"
          >
            {tier}
          </text>
        </g>
      ))}

      {/* WAL Buffer */}
      <path d="M 346 109 L 380 109" stroke="var(--accent)" strokeWidth="1.6" />
      <g {...activeStyle(activeNodeId === 'tt-sqlite')}>
        <rect x="380" y="42" width="144" height="134" rx="10" />
      </g>
      <text
        x="452"
        y="66"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        SQLite WAL
      </text>
      <rect
        x="394"
        y="80"
        width="116"
        height="28"
        rx="5"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
      />
      <text
        x="452"
        y="98"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--ink)"
      >
        wal_checkpoint(TRUNCATE)
      </text>
      <text
        x="452"
        y="128"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '读写分离零锁争用' : 'Lock-free concurrent read'}
      </text>
      <text
        x="452"
        y="148"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh ? '100% 本地闭环' : '100% local DB'}
      </text>

      {/* Nightly Report */}
      <path d="M 524 109 L 552 109" stroke="var(--accent)" strokeWidth="1.6" />
      <g {...activeStyle(activeNodeId === 'tt-report')}>
        <rect x="552" y="54" width="110" height="110" rx="10" />
      </g>
      <text
        x="607"
        y="86"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '夜间日报' : 'Nightly MD'}
      </text>
      <text
        x="607"
        y="108"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        timetrack report
      </text>
      <text
        x="607"
        y="130"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '反哺规则微调' : 'Rule feedback'}
      </text>
    </svg>
  );
}

function SmartLanguageSchematic({
  activeNodeId,
  language,
}: {
  readonly activeNodeId?: string;
  readonly language: Language;
}) {
  const zh = language === 'zh';
  return (
    <svg
      viewBox="0 0 680 220"
      className="h-auto w-full"
      role="img"
      aria-label={
        zh
          ? 'Smart-Language-Learning Praat 基频 F0 曲线与 TextGrid 对齐图'
          : 'Smart-Language-Learning Praat pitch contour and TextGrid alignment schematic'
      }
    >
      {/* Left: Anki + Audio */}
      <g
        {...activeStyle(
          activeNodeId === 'sll-anki' || activeNodeId === 'sll-record',
        )}
      >
        <rect x="16" y="26" width="124" height="168" rx="10" />
      </g>
      <text
        x="78"
        y="52"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? 'Anki 快捷键 P' : 'Anki Shortcut P'}
      </text>
      <rect
        x="30"
        y="68"
        width="96"
        height="28"
        rx="6"
        fill="var(--surface-muted)"
        stroke="var(--line)"
      />
      <text
        x="78"
        y="86"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        native_sample.wav
      </text>
      <rect
        x="30"
        y="108"
        width="96"
        height="28"
        rx="6"
        fill="var(--surface-muted)"
        stroke="var(--line)"
      />
      <text
        x="78"
        y="126"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--ink)"
      >
        shadowing_take.wav
      </text>
      <text
        x="78"
        y="164"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '纯本地零上传' : 'Local-only WAV'}
      </text>

      {/* Center: Praat F0 Pitch & TextGrid */}
      <path d="M 140 110 L 166 110" stroke="var(--accent)" strokeWidth="1.6" />
      <g
        {...activeStyle(
          activeNodeId === 'sll-praat' || activeNodeId === 'sll-align',
        )}
      >
        <rect x="166" y="20" width="356" height="180" rx="10" />
      </g>
      <text
        x="184"
        y="40"
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--ink)"
      >
        Praat F0 Pitch Contour & F1/F2 Space
      </text>
      <text
        x="506"
        y="40"
        textAnchor="end"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        {zh ? '实线原声 / 虚线跟读' : 'Solid Native / Dashed Learner'}
      </text>

      {/* Plot grid */}
      <rect
        x="184"
        y="50"
        width="320"
        height="88"
        rx="6"
        fill="var(--surface-muted)"
        stroke="var(--line)"
      />
      <line x1="184" y1="94" x2="504" y2="94" stroke="var(--line)" strokeDasharray="3 3" />
      {/* Native F0 curve */}
      <path
        d="M 196 116 C 236 116, 256 64, 304 68 C 350 72, 378 118, 424 84 C 454 62, 476 74, 492 98"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
      />
      {/* Learner F0 curve */}
      <path
        d="M 196 122 C 236 118, 260 88, 304 90 C 350 92, 382 114, 424 102 C 454 92, 476 96, 492 108"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.6"
        strokeDasharray="5 3"
      />

      {/* TextGrid Phoneme Tier */}
      <text
        x="184"
        y="156"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        TextGrid tier="phones"
      </text>
      {[
        { x: 184, w: 68, ph: '/ʃ/' },
        { x: 252, w: 86, ph: '/æ/' },
        { x: 338, w: 72, ph: '/d/' },
        { x: 410, w: 94, ph: '/oʊ/' },
      ].map((seg) => (
        <g key={seg.ph}>
          <rect
            x={seg.x}
            y="164"
            width={seg.w}
            height="24"
            fill="var(--surface)"
            stroke="var(--line)"
          />
          <text
            x={seg.x + seg.w / 2}
            y="180"
            textAnchor="middle"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fill="var(--accent)"
          >
            {seg.ph}
          </text>
        </g>
      ))}

      {/* Right: FSRS Loop */}
      <path d="M 522 110 L 548 110" stroke="var(--accent)" strokeWidth="1.6" />
      <g {...activeStyle(activeNodeId === 'sll-fsrs')}>
        <rect x="548" y="42" width="116" height="136" rx="10" />
      </g>
      <text
        x="606"
        y="74"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        Anki FSRS
      </text>
      <text
        x="606"
        y="96"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '定位音素偏移' : 'Pinpoint phoneme'}
      </text>
      <text
        x="606"
        y="112"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--muted)"
      >
        {zh ? '弱项靶向复训' : 'Target weak items'}
      </text>
      <rect
        x="566"
        y="130"
        width="80"
        height="22"
        rx="6"
        fill="var(--accent)"
      />
      <text
        x="606"
        y="144"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--bg)"
      >
        F0 / F1 / F2
      </text>
    </svg>
  );
}

function BankExamSchematic({
  activeNodeId,
  language,
}: {
  readonly activeNodeId?: string;
  readonly language: Language;
}) {
  const zh = language === 'zh';
  return (
    <svg
      viewBox="0 0 680 220"
      className="h-auto w-full"
      role="img"
      aria-label={
        zh
          ? '银行从业 1003 题矩阵与 ATA 四大系数表浮动模态框原理图'
          : 'Bank Exam 1003 matrix and ATA 4-factor floating modal schematic'
      }
    >
      {/* Matrix + Shuffle */}
      <g {...activeStyle(activeNodeId === 'be-matrix')}>
        <rect x="16" y="24" width="144" height="84" rx="10" />
      </g>
      <text
        x="88"
        y="46"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '1003 题合规矩阵' : '1003-Item Matrix'}
      </text>
      <text
        x="88"
        y="64"
        textAnchor="middle"
        fontSize="8"
        fill="var(--muted)"
      >
        {zh ? '2套真题 + 110反过拟合' : '2 Past + 110 Contrast'}
      </text>
      <text
        x="88"
        y="80"
        textAnchor="middle"
        fontSize="8"
        fill="var(--muted)"
      >
        {zh ? '时限包 + 回忆/改编自编' : 'Statutory + Recalled/Adapted'}
      </text>
      <text
        x="88"
        y="96"
        textAnchor="middle"
        fontSize="8"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        2026 NFRA · PBOC M1
      </text>

      <g {...activeStyle(activeNodeId === 'be-shuffle')}>
        <rect x="16" y="124" width="144" height="72" rx="10" />
      </g>
      <text
        x="88"
        y="150"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        Fisher-Yates
      </text>
      <text
        x="88"
        y="170"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        {zh ? '选项洗牌防背位置' : 'Anti-position shuffle'}
      </text>

      {/* Center: ATA Shell + Floating 4-Factor Modal */}
      <path d="M 160 66 L 194 86" stroke="var(--accent)" strokeWidth="1.6" />
      <path d="M 160 160 L 194 140" stroke="var(--muted)" strokeWidth="1.4" />

      <g {...activeStyle(activeNodeId === 'be-ata')}>
        <rect x="194" y="20" width="332" height="180" rx="10" />
      </g>
      <text
        x="212"
        y="40"
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--ink)"
      >
        ATA 1:1 SIMULATOR · 120:00
      </text>
      {/* Question palette grid */}
      <rect
        x="210"
        y="52"
        width="96"
        height="72"
        rx="6"
        fill="var(--surface-muted)"
        stroke="var(--line)"
      />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={218 + c * 17}
            y={60 + r * 15}
            width="12"
            height="10"
            rx="2"
            fill={r === 0 && c < 3 ? 'var(--accent)' : 'var(--surface)'}
            stroke="var(--line)"
          />
        )),
      )}

      {/* TVM 5-key */}
      <rect
        x="210"
        y="134"
        width="96"
        height="52"
        rx="6"
        fill="var(--surface-muted)"
        stroke="var(--line)"
      />
      <text
        x="258"
        y="152"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--ink)"
      >
        TVM (END/BGN)
      </text>
      <text
        x="258"
        y="170"
        textAnchor="middle"
        fontSize="8"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        N · I/Y · PV · PMT · FV
      </text>

      {/* Floating 4-factor modal */}
      <rect
        x="320"
        y="48"
        width="190"
        height="138"
        rx="8"
        fill="var(--surface)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <rect x="320" y="48" width="190" height="24" rx="8" fill="var(--accent)" />
      <text
        x="415"
        y="64"
        textAnchor="middle"
        fontSize="9"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        fill="var(--bg)"
      >
        {zh ? 'Alt+T 四大系数速查表' : 'Alt+T 4-Factor Modal'}
      </text>
      {[
        { k: 'P/F', desc: zh ? '复利现值系数' : 'PV of Lump Sum', x: 332, y: 84 },
        { k: 'F/P', desc: zh ? '复利终值系数' : 'FV of Lump Sum', x: 420, y: 84 },
        { k: 'P/A', desc: zh ? '年金现值系数' : 'PV of Annuity', x: 332, y: 132 },
        { k: 'F/A', desc: zh ? '年金终值系数' : 'FV of Annuity', x: 420, y: 132 },
      ].map((cell) => (
        <g key={cell.k}>
          <rect
            x={cell.x}
            y={cell.y}
            width="78"
            height="38"
            rx="5"
            fill="var(--surface-muted)"
            stroke="var(--line)"
          />
          <text
            x={cell.x + 39}
            y={cell.y + 15}
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            fill="var(--accent)"
          >
            {cell.k}
          </text>
          <text
            x={cell.x + 39}
            y={cell.y + 29}
            textAnchor="middle"
            fontSize="7.5"
            fill="var(--muted)"
          >
            {cell.desc}
          </text>
        </g>
      ))}

      {/* Right: Grade + Anki FSRS */}
      <path d="M 526 110 L 548 110" stroke="var(--accent)" strokeWidth="1.6" />
      <g
        {...activeStyle(
          activeNodeId === 'be-grade' || activeNodeId === 'be-anki',
        )}
      >
        <rect x="548" y="36" width="116" height="148" rx="10" />
      </g>
      <text
        x="606"
        y="66"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        {zh ? '瞬时判分' : 'Instant Grade'}
      </text>
      <text
        x="606"
        y="86"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        {zh ? 'KaTeX 四步推导' : 'KaTeX 4-step'}
      </text>
      <line x1="564" y1="104" x2="648" y2="104" stroke="var(--line)" />
      <text
        x="606"
        y="126"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink)"
      >
        Anki FSRS
      </text>
      <text
        x="606"
        y="146"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--accent)"
      >
        {zh ? '错题 + 110 对比卡' : 'Mistakes + 110 cards'}
      </text>
    </svg>
  );
}

export function SchematicIllustration({
  schematicId,
  activeNodeId,
  language,
}: SchematicIllustrationProps) {
  const renderDiagram = () => {
    switch (schematicId) {
      case 'poi':
        return <PoiSchematic activeNodeId={activeNodeId} language={language} />;
      case 'pai':
        return <PaiSchematic activeNodeId={activeNodeId} language={language} />;
      case 'hermes':
        return (
          <HermesSchematic activeNodeId={activeNodeId} language={language} />
        );
      case 'afterimage':
        return (
          <AfterimageSchematic
            activeNodeId={activeNodeId}
            language={language}
          />
        );
      case 'linux-whisper':
        return (
          <WhisperSchematic activeNodeId={activeNodeId} language={language} />
        );
      case 'desktop-timetracker':
        return (
          <TimeTrackerSchematic
            activeNodeId={activeNodeId}
            language={language}
          />
        );
      case 'smart-language':
        return (
          <SmartLanguageSchematic
            activeNodeId={activeNodeId}
            language={language}
          />
        );
      case 'bank-exam':
        return (
          <BankExamSchematic activeNodeId={activeNodeId} language={language} />
        );
      default:
        return <PoiSchematic activeNodeId={activeNodeId} language={language} />;
    }
  };

  return (
    <div className="rounded-xl border border-line bg-surface p-3 sm:p-4">
      <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-mono text-muted">
        <span>
          {language === 'zh'
            ? '系统内部机理矢量原理图'
            : 'Internal Mechanism Vector Schematic'}
        </span>
        <span className="uppercase">{schematicId}</span>
      </div>
      {renderDiagram()}
    </div>
  );
}
