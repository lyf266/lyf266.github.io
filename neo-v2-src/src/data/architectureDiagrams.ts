import type { FlagshipDiagram } from '../types/portfolio';

export const ARCHITECTURE_DIAGRAMS: Readonly<Record<string, FlagshipDiagram>> = {
  poi: {
    projectId: 'poi',
    title: {
      zh: 'Personal Opportunity Intelligence (POI) 架构与决策流',
      en: 'Personal Opportunity Intelligence (POI) Architecture & Decision Flow',
    },
    subtitle: {
      zh: '并发多源采集 → 去重 → 7 维加权公式过滤 (阈值 ≥ 8.0) → 推送与雷达校准',
      en: 'Concurrent multi-feed ingestion → deduplication → 7D weighted scoring (threshold ≥ 8.0) → delivery & radar tuning',
    },
    schematicId: 'poi',
    columns: 4,
    rows: 2,
    layers: [
      {
        id: 'ingest',
        label: { zh: '采集层', en: 'Ingestion' },
        colStart: 1,
        colSpan: 1,
      },
      {
        id: 'filter',
        label: { zh: '清洗与 7D 评估层', en: 'Dedup & 7D Scoring' },
        colStart: 2,
        colSpan: 2,
      },
      {
        id: 'deliver',
        label: { zh: '推送与复核层', en: 'Delivery & Radar' },
        colStart: 4,
        colSpan: 1,
      },
    ],
    nodes: [
      {
        id: 'poi-feeds',
        col: 1,
        row: 1,
        layer: { zh: '采集层', en: 'Ingestion' },
        iconKey: 'radio',
        title: {
          zh: '9 维官方源并发抓取',
          en: '9-Dimension Feed Poller',
        },
        summary: {
          zh: 'fetch_feeds.py 定时拉取 RSS/Atom 订阅',
          en: 'fetch_feeds.py concurrently polls RSS/Atom feeds',
        },
        detail: {
          zh: '通过 Python 并发抓取脚本轮询全球奖学金（DAAD / Erasmus Mundus）、带薪开源导师计划（LFX）、黑客松及远程职位等 9 大维度官方信源，避免人工逐站刷新。',
          en: 'Scheduled Python workers poll RSS/Atom feeds across 9 dimensions—grants (DAAD / Erasmus Mundus), paid open-source mentorships (LFX), hackathons, and remote roles—replacing manual checks.',
        },
        realArtifact: {
          label: { zh: '信源配置契约 (feeds.json)', en: 'Feed Contract (feeds.json)' },
          language: 'json',
          code: `{
  "dimensions": [
    "scholarships_daad_erasmus",
    "opensource_lfx_mentorship",
    "hackathons_grants",
    "remote_engineering_roles"
  ],
  "poll_mode": "concurrent_rss_atom",
  "verify_source_url": true
}`,
        },
      },
      {
        id: 'poi-dedup',
        col: 2,
        row: 1,
        layer: { zh: '清洗与 7D 评估层', en: 'Dedup & 7D Scoring' },
        iconKey: 'filter',
        title: {
          zh: 'URL 与哈希去重',
          en: 'URL & Hash Deduplication',
        },
        summary: {
          zh: '规范化链接并过滤已处理条目',
          en: 'Normalizes URLs and skips already-seen hashes',
        },
        detail: {
          zh: '对采集到的原始内容执行规范化 URL 清洗与内容摘要哈希比对，持久化记录至本地 SQLite，确保同一公告在不同聚合源重复出现时只进入一次评分流程。',
          en: 'Normalizes incoming feed URLs and computes content hashes backed by local SQLite state so duplicate postings across mirrors are evaluated only once.',
        },
        realArtifact: {
          label: { zh: '去重状态键 (SQLite)', en: 'Dedup Key Schema (SQLite)' },
          language: 'sql',
          code: `CREATE TABLE IF NOT EXISTS seen_opportunities (
  url_hash TEXT PRIMARY KEY,
  canonical_url TEXT NOT NULL,
  source_dimension TEXT NOT NULL,
  first_seen_utc TEXT NOT NULL
);`,
        },
      },
      {
        id: 'poi-score',
        col: 3,
        row: 1,
        layer: { zh: '清洗与 7D 评估层', en: 'Dedup & 7D Scoring' },
        iconKey: 'sliders',
        title: {
          zh: '7 维加权决策门槛',
          en: '7D Weighted Decision Gate',
        },
        summary: {
          zh: '收益项正向加权，时间与风险惩罚扣减',
          en: 'Positive weights for upside, negative weights for cost & risk',
        },
        detail: {
          zh: '使用确定性 7 维公式打分：长期价值、技能提升与未来帮助权重均为 +1.5，人脉与收入权重为 +1.0；时间成本与风险控制各按 -0.8 扣减。仅总分 ≥ 8.0 的条目才会触发高优先级推送。',
          en: 'Applies a deterministic 7D scoring rule: value (+1.5), skill (+1.5), and future leverage (+1.5), network (+1.0), income (+1.0), minus time cost (-0.8) and risk (-0.8). Only items scoring ≥ 8.0 trigger push alerts.',
        },
        realArtifact: {
          label: { zh: '7D 评分公式', en: '7D Scoring Formula' },
          language: 'python',
          code: `SCORE_WEIGHTS = {
    "value": 1.5,
    "skill": 1.5,
    "future": 1.5,
    "network": 1.0,
    "income": 1.0,
    "time_cost": -0.8,
    "risk": -0.8,
}
PUSH_THRESHOLD = 8.0`,
        },
      },
      {
        id: 'poi-push',
        col: 4,
        row: 1,
        layer: { zh: '推送与复核层', en: 'Delivery & Radar' },
        iconKey: 'bot',
        title: {
          zh: 'Telegram & Notion 分发',
          en: 'Telegram & Notion Sync',
        },
        summary: {
          zh: '≥ 8.0 达标机会直推手机并同步看板',
          en: 'Items ≥ 8.0 alert phone via Telegram and sync to Notion',
        },
        detail: {
          zh: '通过严格阈值筛选的高杠杆机会，自动附带原始官方链接与得分拆解发送至 Telegram Bot，并写入 Notion 追踪数据库；最终资格仍需对照官方原页面人工核验。',
          en: 'Passing opportunities (≥ 8.0) are dispatched via Telegram Bot with source links and score breakdowns, and archived into Notion for deadline tracking.',
        },
        realArtifact: {
          label: { zh: '推送载荷契约', en: 'Alert Payload Contract' },
          language: 'json',
          code: `{
  "threshold_passed": true,
  "score": 8.4,
  "channels": ["telegram_bot", "notion_database"],
  "requires_official_page_check": true
}`,
        },
      },
      {
        id: 'poi-radar',
        col: 4,
        row: 2,
        layer: { zh: '推送与复核层', en: 'Delivery & Radar' },
        iconKey: 'activity',
        title: {
          zh: '本地 SVG 蛛网雷达看板',
          en: 'Local SVG Spider Radar UI',
        },
        summary: {
          zh: 'server.py 提供全量条目可视化与权重调优',
          en: 'server.py renders scored items & lets you calibrate weights',
        },
        detail: {
          zh: '原生 Python HTTP 服务 (server.py) 驱动零框架响应式页面与 SVG 蛛网雷达图，可查看全部候选机会的七维分值分布，并据此反向微调关键词权重字典。',
          en: 'Native Python HTTP server (server.py) serves a zero-framework dashboard with an SVG spider radar chart so all candidates can be inspected and keyword weights refined.',
        },
        realArtifact: {
          label: { zh: '本地服务端点', en: 'Local Server Endpoint' },
          language: 'bash',
          code: `python3 fetch_feeds.py   # concurrent feed ingestion & 7D scoring
python3 server.py        # local SVG spider radar & candidate explorer`,
        },
      },
    ],
    edges: [
      {
        from: 'poi-feeds',
        to: 'poi-dedup',
        label: { zh: 'RSS / Atom', en: 'RSS / Atom' },
        kind: 'primary',
      },
      {
        from: 'poi-dedup',
        to: 'poi-score',
        label: { zh: '新条目', en: 'Unique items' },
        kind: 'primary',
      },
      {
        from: 'poi-score',
        to: 'poi-push',
        label: { zh: '得分 ≥ 8.0', en: 'Score ≥ 8.0' },
        kind: 'primary',
      },
      {
        from: 'poi-score',
        to: 'poi-radar',
        label: { zh: '全量分值', en: 'All scored' },
        kind: 'branch',
      },
      {
        from: 'poi-radar',
        to: 'poi-score',
        label: { zh: '校准权重', en: 'Tune weights' },
        kind: 'feedback',
      },
    ],
  },

  pai: {
    projectId: 'pai',
    title: {
      zh: 'Personal LifeOS (Project PAI) 记忆检索与确认门禁架构',
      en: 'Personal LifeOS (Project PAI) Retrieval-First Memory & Approval Architecture',
    },
    subtitle: {
      zh: '多端捕获 → PostgreSQL 事实库 + Qdrant 语义向量 → Retrieval Before Reasoning → 人类确认门禁',
      en: 'Multi-device capture → PostgreSQL facts + Qdrant vectors → Retrieval Before Reasoning → Human Approval Gate',
    },
    schematicId: 'pai',
    columns: 4,
    rows: 2,
    layers: [
      {
        id: 'capture',
        label: { zh: '记录输入层', en: 'Capture' },
        colStart: 1,
        colSpan: 1,
      },
      {
        id: 'memory',
        label: { zh: '双轨记忆层', en: 'Dual Memory' },
        colStart: 2,
        colSpan: 1,
      },
      {
        id: 'cognition',
        label: { zh: '检索推理层', en: 'Retrieval & LLM' },
        colStart: 3,
        colSpan: 1,
      },
      {
        id: 'gate',
        label: { zh: '门禁与复盘层', en: 'Approval & Review' },
        colStart: 4,
        colSpan: 1,
      },
    ],
    nodes: [
      {
        id: 'pai-capture',
        col: 1,
        row: 1,
        layer: { zh: '记录输入层', en: 'Capture' },
        iconKey: 'file-text',
        title: {
          zh: 'Telegram 与日志接入',
          en: 'Telegram & Journal Capture',
        },
        summary: {
          zh: '低阻力采集每日日志、目标变更与反思碎片',
          en: 'Low-friction ingestion of goals, logs, and daily reflections',
        },
        detail: {
          zh: '通过 Telegram Bot 与 Next.js 前端收集日常目标进度、学习复盘与碎片化想法，统一转为带时间戳的结构化事件进入 FastAPI 模块化单体。',
          en: 'Captures daily journal notes, goal updates, and reflections via Telegram Bot and Next.js UI into a single modular FastAPI service.',
        },
        realArtifact: {
          label: { zh: '事件写入契约', en: 'Ingestion Payload' },
          language: 'json',
          code: `{
  "source": "telegram_bot",
  "entry_type": "daily_reflection",
  "goal_ref": "study-schedule-2026",
  "requires_structuring": true
}`,
        },
      },
      {
        id: 'pai-postgres',
        col: 2,
        row: 1,
        layer: { zh: '双轨记忆层', en: 'Dual Memory' },
        iconKey: 'database',
        title: {
          zh: 'PostgreSQL 规范事实库',
          en: 'PostgreSQL Canonical Facts',
        },
        summary: {
          zh: '持久化目标状态、周期记录与精确事实',
          en: 'Stores canonical goals, status transitions, and dated facts',
        },
        detail: {
          zh: '用关系数据库存储确定性事实（目标里程碑、完成状态、时间戳与历史复盘记录），防止纯对话窗口滚动截断导致核心目标丢失或发生上下文漂移。',
          en: 'Holds deterministic facts—goal milestones, statuses, timestamps, and review history—preventing chat-window truncation and context drift.',
        },
        realArtifact: {
          label: { zh: '事实记忆硬约束', en: 'Fact Store Constraint' },
          language: 'sql',
          code: `-- Canonical truth lives in SQL, never only in LLM chat context
SELECT id, title, status, updated_at
FROM personal_goals
WHERE active = TRUE
ORDER BY priority ASC;`,
        },
      },
      {
        id: 'pai-qdrant',
        col: 2,
        row: 2,
        layer: { zh: '双轨记忆层', en: 'Dual Memory' },
        iconKey: 'layers',
        title: {
          zh: 'Qdrant 语义向量库',
          en: 'Qdrant Semantic Vectors',
        },
        summary: {
          zh: '索引过往长文反思与跨周主题关联',
          en: 'Indexes unstructured reflections for semantic recall',
        },
        detail: {
          zh: '将历史日志与反思切分向量化写入 Qdrant，使系统在回顾某一主题时能按语义检索相关历史片段，而不依赖盲目塞入全量对话历史。',
          en: 'Stores embeddings of past reflections in Qdrant so related historical experiences can be recalled semantically instead of stuffing raw chat transcripts.',
        },
        realArtifact: {
          label: { zh: '向量检索参数', en: 'Vector Query Spec' },
          language: 'python',
          code: `qdrant_client.search(
    collection_name="lifeos_reflections",
    query_vector=embed(topic),
    limit=8,
    with_payload=True,
)`,
        },
      },
      {
        id: 'pai-reasoner',
        col: 3,
        row: 1,
        layer: { zh: '检索推理层', en: 'Retrieval & LLM' },
        iconKey: 'brain',
        title: {
          zh: '检索先于推理 (Retrieval First)',
          en: 'Retrieval Before Reasoning',
        },
        summary: {
          zh: '先显式拉取事实与向量记忆，再调用 LLM',
          en: 'Explicitly fetches PG facts & Qdrant context before LLM inference',
        },
        detail: {
          zh: '核心工程约束：禁止大模型直接凭空作答。FastAPI 推理管线必须先从 PostgreSQL 读取真实目标状态并从 Qdrant 召回语义上下文，组装为结构化提示词后再交由 OpenRouter LLM 生成分析。',
          en: 'Core constraint: the LLM never answers cold. FastAPI first pulls canonical SQL facts and Qdrant semantic memories, assembling grounded context before calling OpenRouter.',
        },
        realArtifact: {
          label: { zh: '管线执行顺序', en: 'Pipeline Execution Order' },
          language: 'python',
          code: `async def generate_review(user_query: str):
    facts = await pg_repo.fetch_active_goals()
    memories = await qdrant_repo.search_similar(user_query)
    prompt = build_grounded_prompt(facts, memories, user_query)
    return await openrouter_client.complete(prompt)`,
        },
      },
      {
        id: 'pai-gate',
        col: 4,
        row: 1,
        layer: { zh: '门禁与复盘层', en: 'Approval & Review' },
        iconKey: 'shield',
        title: {
          zh: '周期复盘与人类确认门禁',
          en: 'Periodic Review & Human Gate',
        },
        summary: {
          zh: '定时生成周/月复盘；高影响动作强制人工批准',
          en: 'Generates scheduled reviews; high-impact actions require approval',
        },
        detail: {
          zh: '定时任务输出结构化周/月复盘报告与目标偏差提醒；任何会修改核心目标、覆盖长期计划或触发外部动作的高影响操作，必须经人类显式确认后才允许落库执行。',
          en: 'Scheduled jobs produce structured weekly/monthly reviews, while any high-impact mutation to core goals or external workflows is blocked behind explicit human confirmation.',
        },
        realArtifact: {
          label: { zh: '确认门禁策略', en: 'Approval Gate Policy' },
          language: 'json',
          code: `{
  "policy": "human_in_the_loop",
  "auto_execute": ["read_summary", "draft_weekly_review"],
  "require_confirmation": ["modify_goal", "delete_record", "external_dispatch"]
}`,
        },
      },
    ],
    edges: [
      {
        from: 'pai-capture',
        to: 'pai-postgres',
        label: { zh: '结构化事实', en: 'Facts' },
        kind: 'primary',
      },
      {
        from: 'pai-capture',
        to: 'pai-qdrant',
        label: { zh: '语义向量化', en: 'Embed text' },
        kind: 'branch',
      },
      {
        from: 'pai-postgres',
        to: 'pai-reasoner',
        label: { zh: '目标状态', en: 'SQL truth' },
        kind: 'primary',
      },
      {
        from: 'pai-qdrant',
        to: 'pai-reasoner',
        label: { zh: '历史召回', en: 'Vector recall' },
        kind: 'branch',
      },
      {
        from: 'pai-reasoner',
        to: 'pai-gate',
        label: { zh: '复盘草案', en: 'Draft & plan' },
        kind: 'primary',
      },
      {
        from: 'pai-gate',
        to: 'pai-postgres',
        label: { zh: '确认后写回', en: 'Approved write' },
        kind: 'feedback',
      },
    ],
  },

  hermes: {
    projectId: 'hermes',
    title: {
      zh: 'Hermes 多智能体网络与 Vless 云端运维拓扑',
      en: 'Hermes Multi-Agent Network & Vless Cloud Ops Topology',
    },
    subtitle: {
      zh: 'Debian VPS 18 路 Cron 调度 → 四核职责隔离矩阵 → 正常静默 / 异常报警 & Vless 加密链路',
      en: 'Debian VPS 18 Cron pipelines → Quad-core role isolation → Zero-noise alerting & Vless encrypted tunnel',
    },
    schematicId: 'hermes',
    columns: 4,
    rows: 2,
    layers: [
      {
        id: 'schedule',
        label: { zh: 'VPS 调度层', en: 'VPS Scheduler' },
        colStart: 1,
        colSpan: 1,
      },
      {
        id: 'matrix',
        label: { zh: '四核职责矩阵', en: 'Quad-Core Matrix' },
        colStart: 2,
        colSpan: 2,
      },
      {
        id: 'transport',
        label: { zh: '传输与报警层', en: 'Transport & Alert' },
        colStart: 4,
        colSpan: 1,
      },
    ],
    nodes: [
      {
        id: 'hermes-cron',
        col: 1,
        row: 1,
        layer: { zh: 'VPS 调度层', en: 'VPS Scheduler' },
        iconKey: 'terminal',
        title: {
          zh: 'Debian Systemd & 18 路 Cron',
          en: 'Debian Systemd & 18 Cron Jobs',
        },
        summary: {
          zh: '24/7 托管晨报抓取、持仓监控与健康巡检',
          en: '24/7 cloud scheduler running 18 automated monitoring tasks',
        },
        detail: {
          zh: '在 Debian 云端 VPS 上通过 Systemd 与 Cron 统一编排 18 个日常自动化管线，覆盖财经晨报聚合、资产异动观察、磁盘/进程巡检与日志轮转。',
          en: 'Orchestrates 18 recurring pipelines via Systemd and Cron on a Debian VPS—covering morning digests, portfolio tracking, disk/process health probes, and log maintenance.',
        },
        realArtifact: {
          label: { zh: '守护调度示例', en: 'Systemd & Cron Schedule' },
          language: 'ini',
          code: `[Unit]
Description=Hermes Ops Supervisor (Debian VPS)
After=network-online.target

[Service]
ExecStart=/opt/hermes/run_supervisor.sh
Restart=on-failure`,
        },
      },
      {
        id: 'hermes-intel',
        col: 2,
        row: 1,
        layer: { zh: '四核职责矩阵', en: 'Quad-Core Matrix' },
        iconKey: 'globe',
        title: {
          zh: 'Intel & Ops 执行核',
          en: 'Intel & Ops Execution Cores',
        },
        summary: {
          zh: '分离情报抓取与服务器基础巡检',
          en: 'Separates external intelligence polling from server health checks',
        },
        detail: {
          zh: 'Intel 核专注外部资讯与持仓数据拉取，Ops 核负责本机磁盘容量、进程存活与网络连通性探针，避免单脚本耦合导致故障扩散。',
          en: 'The Intel core handles external digest and market polling while the Ops core checks disk, service liveness, and network reachability in isolated modules.',
        },
        realArtifact: {
          label: { zh: '四核职责边界', en: 'Quad-Core Role Map' },
          language: 'yaml',
          code: `roles:
  main: "strategic synthesis & escalation routing"
  ops: "systemd health, disk & timeout probes"
  intel: "morning digests & market anomaly feeds"
  innovate: "sandboxed experimental workflows"`,
        },
      },
      {
        id: 'hermes-main',
        col: 3,
        row: 1,
        layer: { zh: '四核职责矩阵', en: 'Quad-Core Matrix' },
        iconKey: 'cpu',
        title: {
          zh: 'Main & Innovate 决策核',
          en: 'Main & Innovate Decision Cores',
        },
        summary: {
          zh: '执行静默守则，区分常规成功与异常中断',
          en: 'Enforces zero-noise policy between routine passes and failures',
        },
        detail: {
          zh: 'Main 核汇总状态并严格遵守“无异常绝对静默”约束，不向用户发送无意义心跳废话以节省 Token 与注意力；Innovate 核隔离承接实验性任务。',
          en: 'The Main core evaluates probe outputs under a strict zero-noise constraint—suppressing routine success chatter—while Innovate isolates experimental pipelines.',
        },
        realArtifact: {
          label: { zh: '静默门禁规则', en: 'Zero-Noise Gate' },
          language: 'python',
          code: `def dispatch_policy(job_result):
    if job_result.exit_code == 0 and not job_result.anomaly:
        return "SILENT_OK"  # no token waste or alert fatigue
    return "ALERT_FULL_CONTEXT"`,
        },
      },
      {
        id: 'hermes-alert',
        col: 4,
        row: 1,
        layer: { zh: '传输与报警层', en: 'Transport & Alert' },
        iconKey: 'bot',
        title: {
          zh: 'Telegram Webhook 异常报警',
          en: 'Telegram Webhook Incident Alert',
        },
        summary: {
          zh: '任务截断、超时或磁盘越限时全量推送',
          en: 'Dispatches full diagnostics only on failure or threshold breach',
        },
        detail: {
          zh: '仅当晨报就绪、行情异动越界或服务器发生异常截断时，通过 Telegram Webhook 立即推送完整错误堆栈与恢复上下文。',
          en: 'Triggers Telegram Webhook messages only for scheduled digests, market anomaly thresholds, or genuine task failures with full error traces.',
        },
        realArtifact: {
          label: { zh: 'Webhook 报警体', en: 'Webhook Alert Payload' },
          language: 'json',
          code: `{
  "event": "job_interrupted",
  "core": "ops",
  "exit_code": 124,
  "policy": "immediate_full_alert"
}`,
        },
      },
      {
        id: 'hermes-vless',
        col: 4,
        row: 2,
        layer: { zh: '传输与报警层', en: 'Transport & Alert' },
        iconKey: 'network',
        title: {
          zh: 'Vless 加密通信节点',
          en: 'Vless Encrypted Transport Node',
        },
        summary: {
          zh: '复杂网络环境下的稳定抗审查远程传输',
          en: 'Resilient encrypted transport across restrictive network paths',
        },
        detail: {
          zh: '在 VPS 上配置 Vless 加密通道，保障跨网络环境的远程管理与外网情报采集链路稳定可达。',
          en: 'Maintains a hardened Vless transport node on the Debian VPS so remote administration and external feed collection remain reachable.',
        },
        realArtifact: {
          label: { zh: '节点基建声明', en: 'Node Transport Spec' },
          language: 'json',
          code: `{
  "host_os": "Debian Linux",
  "protocol": "VLESS + TLS",
  "purpose": "resilient_remote_admin_and_fetch"
}`,
        },
      },
    ],
    edges: [
      {
        from: 'hermes-cron',
        to: 'hermes-intel',
        label: { zh: '18 路定时作业', en: '18 cron jobs' },
        kind: 'primary',
      },
      {
        from: 'hermes-intel',
        to: 'hermes-main',
        label: { zh: '状态上报', en: 'Probe status' },
        kind: 'primary',
      },
      {
        from: 'hermes-main',
        to: 'hermes-alert',
        label: { zh: '仅异常报警', en: 'On anomaly' },
        kind: 'branch',
      },
      {
        from: 'hermes-main',
        to: 'hermes-vless',
        label: { zh: '安全中继', en: 'Encrypted link' },
        kind: 'branch',
      },
      {
        from: 'hermes-alert',
        to: 'hermes-cron',
        label: { zh: '故障重启', en: 'Recover job' },
        kind: 'feedback',
      },
    ],
  },

  afterimage: {
    projectId: 'afterimage',
    title: {
      zh: 'Afterimage (残影) Wayland 认知遥测与复盘管线',
      en: 'Afterimage Wayland Cognitive Telemetry & Retrospective Pipeline',
    },
    subtitle: {
      zh: 'KWin 6 + 盲计数 evdev (<20MB RAM) → 隐私脱敏与 SQLite WAL → 只读快照 AI 启发式分析 → Obsidian / CLI',
      en: 'KWin 6 + blind evdev (<20MB RAM) → regex sanitizer & SQLite WAL → ro snapshot AI heuristics → Obsidian / CLI',
    },
    schematicId: 'afterimage',
    columns: 4,
    rows: 2,
    layers: [
      {
        id: 'telemetry',
        label: { zh: '零截屏采集层', en: 'Wayland Telemetry' },
        colStart: 1,
        colSpan: 1,
      },
      {
        id: 'sanitize',
        label: { zh: '脱敏与 WAL 层', en: 'Sanitize & WAL' },
        colStart: 2,
        colSpan: 1,
      },
      {
        id: 'analysis',
        label: { zh: '只读快照分析层', en: 'Snapshot & AI' },
        colStart: 3,
        colSpan: 1,
      },
      {
        id: 'sink',
        label: { zh: '知识沉淀层', en: 'Knowledge Sinks' },
        colStart: 4,
        colSpan: 1,
      },
    ],
    nodes: [
      {
        id: 'ai-kwin',
        col: 1,
        row: 1,
        layer: { zh: '零截屏采集层', en: 'Wayland Telemetry' },
        iconKey: 'eye',
        title: {
          zh: 'KWin 6 事件驱动 + 5s 心跳',
          en: 'KWin 6 Event Hook + 5s Heartbeat',
        },
        summary: {
          zh: '零截屏捕获窗口焦点与锁屏状态，常驻 <20MB RAM',
          en: 'Zero-screenshot focus & idle capture in <20MB RAM',
        },
        detail: {
          zh: '注入 KDE Plasma 6 KWin 脚本监听 workspace.windowActivated 与 5 秒定时器，并对接 org.freedesktop.ScreenSaver 判定锁屏闲置；守护进程常驻内存 <20MB，CPU <0.1%。',
          en: 'Hooks into KDE Plasma 6 via KWin script (windowActivated + 5s QTimer) and ScreenSaver D-Bus without taking screenshots; daemon footprint stays <20MB RAM and <0.1% CPU.',
        },
        realArtifact: {
          label: { zh: '真实 KWin 脚本片段 (afterimage_kwin.js)', en: 'Real KWin Script (afterimage_kwin.js)' },
          language: 'javascript',
          code: `workspace.windowActivated.connect(notifyActiveWindow);
var timer = new QTimer();
timer.interval = 5000;
timer.timeout.connect(notifyActiveWindow);
timer.start();`,
        },
      },
      {
        id: 'ai-evdev',
        col: 1,
        row: 2,
        layer: { zh: '零截屏采集层', en: 'Wayland Telemetry' },
        iconKey: 'keyboard',
        title: {
          zh: 'Linux evdev 盲计数活力探测',
          en: 'Blind Linux evdev Cadence Tracker',
        },
        summary: {
          zh: '仅统计击键速率 KPM 与鼠标位移米数，绝不存键码',
          en: 'Counts KPM & mouse meters irreversibly; zero keylogging',
        },
        detail: {
          zh: '纯 Python 读取 evdev 硬件输入流，仅累计按键频次与鼠标位移向量能量，绝不记录具体按键内容或屏幕坐标，保护输入隐私。',
          en: 'Reads Linux evdev events purely to aggregate keystrokes-per-minute and mouse distance meters—never recording key codes or pointer coordinates.',
        },
        realArtifact: {
          label: { zh: '隐私边界声明', en: 'Privacy Boundary Spec' },
          language: 'json',
          code: `{
  "capture_keycodes": false,
  "capture_coordinates": false,
  "capture_screenshots": false,
  "stored_metrics": ["kpm_count", "mouse_meters", "session_seconds"]
}`,
        },
      },
      {
        id: 'ai-wal',
        col: 2,
        row: 1,
        layer: { zh: '脱敏与 WAL 层', en: 'Sanitize & WAL' },
        iconKey: 'database',
        title: {
          zh: '正则脱敏与 SQLite WAL 缓冲',
          en: 'Regex Sanitizer & SQLite WAL',
        },
        summary: {
          zh: '剔除 Token/密码路径，内存缓冲批量落盘',
          en: 'Strips secrets/paths and batches buffered ticks into WAL DB',
        },
        detail: {
          zh: '在标题入库或送入模型前用正则过滤 Bearer Token、ghp_/sk- 密钥与个人路径；内存聚合会话后批量写入开启 WAL 模式的 SQLite，并定期执行 checkpoint(TRUNCATE) 抑制膨胀。',
          en: 'Strips Bearer tokens, ghp_/sk- keys, and home paths via regex before persistence; aggregates ticks in memory and flushes to WAL-mode SQLite with periodic TRUNCATE checkpoints.',
        },
        realArtifact: {
          label: { zh: '真实脱敏正则 (ai_config.json.example)', en: 'Real Privacy Regex (ai_config.json.example)' },
          language: 'json',
          code: `"strip_regex_patterns": [
  "(?i)bearer\\\\s+[a-z0-9_\\\\-\\\\.]+",
  "ghp_[a-zA-Z0-9]{20,}",
  "sk-[a-zA-Z0-9]{20,}",
  "/home/[a-zA-Z0-9_\\\\-]+/"
]`,
        },
      },
      {
        id: 'ai-engine',
        col: 3,
        row: 1,
        layer: { zh: '只读快照分析层', en: 'Snapshot & AI' },
        iconKey: 'brain',
        title: {
          zh: '只读快照与多后端 AI 分析',
          en: 'Read-Only Snapshot & LLM Engine',
        },
        summary: {
          zh: '基于 /tmp 只读副本计算行为启发式专注指标',
          en: 'Queries /tmp mode=ro copy; runs local Ollama or cloud LLM',
        },
        detail: {
          zh: 'analyze 与 ask 命令绝不直接锁住守护进程库文件，而是先复制只读快照到 /tmp/afterimage_snapshot_* (mode=ro)；可调用本地 Ollama (qwen2.5:7b) 或 Gemini/DeepSeek 输出深度工作与注意力残留启发式审计（非医学/临床测量）。',
          en: 'Analysis commands spawn a temporary mode=ro copy in /tmp/afterimage_snapshot_* so daemon writes never contend. Supports offline Ollama (qwen2.5:7b) or Gemini/DeepSeek for behavioral focus heuristics (explicitly not medical/clinical metrics).',
        },
        realArtifact: {
          label: { zh: '多后端模型配置 (ai_config.json.example)', en: 'LLM Provider Config (ai_config.json.example)' },
          language: 'json',
          code: `{
  "default_provider": "ollama",
  "ollama": { "base_url": "http://localhost:11434", "model": "qwen2.5:7b" },
  "cloud_fallbacks": ["gemini-2.5-flash", "deepseek-chat"]
}`,
        },
      },
      {
        id: 'ai-sink',
        col: 4,
        row: 1,
        layer: { zh: '知识沉淀层', en: 'Knowledge Sinks' },
        iconKey: 'file-text',
        title: {
          zh: 'Markdown 简报 / Obsidian / CLI',
          en: 'Markdown Reports / Obsidian / CLI',
        },
        summary: {
          zh: '输出每日复盘至笔记库并支持自然语言追溯',
          en: 'Writes daily retrospectives & powers afterimage ask RAG CLI',
        },
        detail: {
          zh: '将结构化总结导出至 ~/Documents/AfterimageReports/ 与 Obsidian Daily Notes，同时提供 rich 终端看板与 afterimage ask 自然语言历史追溯命令。',
          en: 'Exports daily briefings to ~/Documents/AfterimageReports/ and Obsidian Daily Notes, plus a rich terminal dashboard and natural-language afterimage ask CLI.',
        },
        realArtifact: {
          label: { zh: 'CLI 复盘与追溯命令', en: 'CLI Commands' },
          language: 'bash',
          code: `afterimage status
afterimage analyze --provider ollama --model qwen2.5:7b
afterimage ask "What did I spend the most time on yesterday?"
afterimage report --date today --output ~/Documents/AfterimageReports/`,
        },
      },
    ],
    edges: [
      {
        from: 'ai-kwin',
        to: 'ai-wal',
        label: { zh: '5s 窗口心跳', en: '5s window tick' },
        kind: 'primary',
      },
      {
        from: 'ai-evdev',
        to: 'ai-wal',
        label: { zh: 'KPM / 位移', en: 'KPM / meters' },
        kind: 'branch',
      },
      {
        from: 'ai-wal',
        to: 'ai-engine',
        label: { zh: 'mode=ro 快照', en: 'mode=ro snapshot' },
        kind: 'primary',
      },
      {
        from: 'ai-engine',
        to: 'ai-sink',
        label: { zh: '复盘输出', en: 'Retrospective' },
        kind: 'primary',
      },
      {
        from: 'ai-sink',
        to: 'ai-engine',
        label: { zh: 'afterimage ask', en: 'afterimage ask' },
        kind: 'feedback',
      },
    ],
  },

  'linux-whisper': {
    projectId: 'linux-whisper',
    title: {
      zh: 'Linux Whisper Input 本地显存常驻听写流水线',
      en: 'Linux Whisper Input VRAM-Resident Dictation Pipeline',
    },
    subtitle: {
      zh: 'Meta+H 全局热键 + PipeWire 音频 → VAD 静音裁切 & UDS 隔离 → CUDA 常驻推理 (~300ms) → Wayland 虚拟键注入',
      en: 'Meta+H hotkey + PipeWire audio → VAD trim & UDS IPC → VRAM-resident CUDA (~300ms) → Wayland keystroke injection',
    },
    schematicId: 'linux-whisper',
    columns: 4,
    rows: 2,
    layers: [
      {
        id: 'audio-in',
        label: { zh: '热键与音频捕获', en: 'Hotkey & Audio' },
        colStart: 1,
        colSpan: 1,
      },
      {
        id: 'ipc-vad',
        label: { zh: '静音裁切与隔离', en: 'VAD & UDS IPC' },
        colStart: 2,
        colSpan: 1,
      },
      {
        id: 'infer',
        label: { zh: '显存常驻推理', en: 'VRAM Inference' },
        colStart: 3,
        colSpan: 1,
      },
      {
        id: 'inject',
        label: { zh: '焦点窗口上屏', en: 'Wayland Inject' },
        colStart: 4,
        colSpan: 1,
      },
    ],
    nodes: [
      {
        id: 'whisper-hotkey',
        col: 1,
        row: 1,
        layer: { zh: '热键与音频捕获', en: 'Hotkey & Audio' },
        iconKey: 'keyboard',
        title: {
          zh: 'Meta+H 全局快捷键监听',
          en: 'Meta+H Global Hotkey Daemon',
        },
        summary: {
          zh: 'Systemd 用户守护进程即时响应唤醒信号',
          en: 'Systemd user service toggles capture with zero cold boot',
        },
        detail: {
          zh: '常驻后台的 Systemd 用户级守护进程监听全局热键 Meta+H，按下即刻开始采样，松开或二次触发立即送入转写，消除传统脚本每次重新加载模型的数秒卡顿。',
          en: 'A systemd user daemon continuously listens for Meta+H so recording starts immediately without waiting seconds for a cold Python/model launch.',
        },
        realArtifact: {
          label: { zh: '热键与服务配置', en: 'Daemon Trigger Config' },
          language: 'ini',
          code: `[Service]
Type=simple
ExecStart=%h/.local/bin/linux-whisper-daemon
# Global shortcut: Meta+H -> UDS control signal`,
        },
      },
      {
        id: 'whisper-pipewire',
        col: 1,
        row: 2,
        layer: { zh: '热键与音频捕获', en: 'Hotkey & Audio' },
        iconKey: 'mic',
        title: {
          zh: 'PipeWire 低延迟音频采集',
          en: 'PipeWire Audio Stream Capture',
        },
        summary: {
          zh: '直接从系统音频管道捕获麦克风 PCM 流',
          en: 'Captures local microphone PCM stream directly via PipeWire',
        },
        detail: {
          zh: '直接对接现代 Linux 音频总线 PipeWire 抓取单声道语音流，全程本地运行，没有任何语音数据包上传至云端 API。',
          en: 'Reads microphone PCM audio straight from PipeWire locally—no audio frames ever leave the machine.',
        },
        realArtifact: {
          label: { zh: '音频总线参数', en: 'Audio Bus Spec' },
          language: 'json',
          code: `{
  "audio_backend": "PipeWire",
  "sample_rate_hz": 16000,
  "channels": 1,
  "cloud_upload": false
}`,
        },
      },
      {
        id: 'whisper-vad',
        col: 2,
        row: 1,
        layer: { zh: '静音裁切与隔离', en: 'VAD & UDS IPC' },
        iconKey: 'waveform',
        title: {
          zh: 'VAD 静音裁切 & UDS 进程隔离',
          en: 'VAD Trimming & Unix Domain Socket',
        },
        summary: {
          zh: '切除首尾静音防幻觉，UDS 隔离录音与推理',
          en: 'Trims leading/trailing silence; isolates capture via UDS',
        },
        detail: {
          zh: '通过语音活动检测（VAD）精准裁切首尾空白静音段，抑制 Whisper 常见的尾音重复幻觉；并通过 Unix Domain Socket 将音频采集进程与 GPU 推理服务解耦隔离。',
          en: 'Voice Activity Detection trims silence at segment boundaries to curb trailing repetition hallucinations, while a Unix Domain Socket separates audio capture from GPU inference.',
        },
        realArtifact: {
          label: { zh: 'UDS 进程间通信', en: 'UDS IPC Boundary' },
          language: 'python',
          code: `SOCKET_PATH = "/run/user/1000/whisper-input.sock"
# Client sends trimmed PCM buffer over AF_UNIX socket
# Resident worker returns decoded UTF-8 text`,
        },
      },
      {
        id: 'whisper-cuda',
        col: 3,
        row: 1,
        layer: { zh: '显存常驻推理', en: 'VRAM Inference' },
        iconKey: 'cpu',
        title: {
          zh: '显存常驻 CTranslate2 CUDA',
          en: 'VRAM-Resident CTranslate2 CUDA',
        },
        summary: {
          zh: 'large-v3-turbo (float16) 驻留显存，端到端 ~300ms',
          en: 'large-v3-turbo float16 pinned in GPU VRAM (~300ms latency)',
        },
        detail: {
          zh: '将 CTranslate2 引擎加载的 large-v3-turbo (float16) 模型权重与 CUDA 上下文永久驻留于 NVIDIA GPU 显存，热键触发至推理返回实测延迟约 ~300ms。',
          en: 'Keeps CTranslate2 large-v3-turbo (float16) weights and CUDA context permanently resident in NVIDIA VRAM for ~300ms end-to-end latency.',
        },
        realArtifact: {
          label: { zh: '推理引擎初始化', en: 'Resident Engine Spec' },
          language: 'python',
          code: `from faster_whisper import WhisperModel

model = WhisperModel(
    "large-v3-turbo",
    device="cuda",
    compute_type="float16",
)`,
        },
      },
      {
        id: 'whisper-inject',
        col: 4,
        row: 1,
        layer: { zh: '焦点窗口上屏', en: 'Wayland Inject' },
        iconKey: 'terminal',
        title: {
          zh: 'Wayland 虚拟键盘注入',
          en: 'Wayland Virtual Keyboard Inject',
        },
        summary: {
          zh: '将识别文字直接输入当前任意聚焦应用窗口',
          en: 'Types recognized text directly into active focused window',
        },
        detail: {
          zh: '通过 Wayland 虚拟键盘事件接口（ydotool）将转写文本即时注入当前光标所在的编辑器、终端或浏览器，不破坏剪贴板内容。',
          en: 'Dispatches synthesized keyboard events via Wayland virtual keyboard tooling (ydotool) directly into the focused editor, terminal, or browser.',
        },
        realArtifact: {
          label: { zh: '输出注入路径', en: 'Injection Contract' },
          language: 'json',
          code: `{
  "compositor": "Wayland",
  "injector": "virtual_keyboard_ydotool",
  "measured_e2e_latency": "~300ms"
}`,
        },
      },
    ],
    edges: [
      {
        from: 'whisper-hotkey',
        to: 'whisper-vad',
        label: { zh: 'Meta+H 触发', en: 'Meta+H trigger' },
        kind: 'primary',
      },
      {
        from: 'whisper-pipewire',
        to: 'whisper-vad',
        label: { zh: 'PCM 音频流', en: 'PCM stream' },
        kind: 'branch',
      },
      {
        from: 'whisper-vad',
        to: 'whisper-cuda',
        label: { zh: 'UDS IPC', en: 'UDS IPC' },
        kind: 'primary',
      },
      {
        from: 'whisper-cuda',
        to: 'whisper-inject',
        label: { zh: '约 300ms 上屏', en: '~300ms text' },
        kind: 'primary',
      },
    ],
  },

  'desktop-timetracker': {
    projectId: 'desktop-timetracker',
    title: {
      zh: 'Desktop TimeTracker (timetrack) Wayland 零依赖追踪架构',
      en: 'Desktop TimeTracker (timetrack) Zero-Dependency Wayland Architecture',
    },
    subtitle: {
      zh: 'KWin 脚本 + D-Bus & 盲活跃探测 (~13MB RAM) → 三级窗口识别 → SQLite WAL 检查点 → 夜间 Markdown 日报',
      en: 'KWin script + D-Bus & blind input probe (~13MB RAM) → 3-tier classifier → SQLite WAL → nightly Markdown review',
    },
    schematicId: 'desktop-timetracker',
    columns: 4,
    rows: 2,
    layers: [
      {
        id: 'compositor',
        label: { zh: 'Wayland 与活跃探测', en: 'Compositor & Idle' },
        colStart: 1,
        colSpan: 1,
      },
      {
        id: 'classify',
        label: { zh: '三级识别层', en: '3-Tier Classifier' },
        colStart: 2,
        colSpan: 1,
      },
      {
        id: 'storage',
        label: { zh: 'WAL 本地存储', en: 'WAL Storage' },
        colStart: 3,
        colSpan: 1,
      },
      {
        id: 'report',
        label: { zh: '离线日报生成', en: 'Nightly Review' },
        colStart: 4,
        colSpan: 1,
      },
    ],
    nodes: [
      {
        id: 'tt-kwin',
        col: 1,
        row: 1,
        layer: { zh: 'Wayland 与活跃探测', en: 'Compositor & Idle' },
        iconKey: 'activity',
        title: {
          zh: 'KWin 脚本 & qdbus6 IPC',
          en: 'KWin Script & qdbus6 IPC',
        },
        summary: {
          zh: '纯 Python 标准库监听 Plasma 6 窗口切换，~13MB 内存',
          en: 'Pure Python stdlib listens to Plasma 6 focus events (~13MB RAM)',
        },
        detail: {
          zh: '绕过 Wayland 对传统 X11 抓窗工具的沙箱隔离，仅用 Python 3 标准库（sqlite3, json, qdbus6）与 KWin 内置脚本通信，后台常驻内存实测约 ~13MB，CPU <0.1%。',
          en: 'Works inside KDE Plasma 6 Wayland security boundaries via internal KWin scripts and qdbus6 IPC using zero pip dependencies (~13MB resident RAM, <0.1% CPU).',
        },
        realArtifact: {
          label: { zh: '零依赖运行时契约', en: 'Zero-Dep Runtime Spec' },
          language: 'json',
          code: `{
  "runtime": "Python 3 stdlib (sqlite3, json, subprocess/qdbus6)",
  "pip_dependencies": 0,
  "measured_memory": "~13MB RAM",
  "measured_cpu": "<0.1%"
}`,
        },
      },
      {
        id: 'tt-input',
        col: 1,
        row: 2,
        layer: { zh: 'Wayland 与活跃探测', en: 'Compositor & Idle' },
        iconKey: 'keyboard',
        title: {
          zh: '零痕迹键鼠活跃探测',
          en: 'Zero-Trace Hardware Input Probe',
        },
        summary: {
          zh: '区分真实专注操作与离开电脑挂机状态',
          en: 'Separates active focus from unattended screen idle time',
        },
        detail: {
          zh: '通过硬件级无痕迹活跃状态检测判断键鼠是否有持续交互，避免用户离开座位未锁屏时将挂机时间误算入工作时长，绝不记录输入内容。',
          en: 'Checks hardware keyboard/mouse activity state without recording keystrokes so unattended open windows are not miscounted as active work.',
        },
        realArtifact: {
          label: { zh: '活跃状态枚举', en: 'Activity State Contract' },
          language: 'python',
          code: `STATE_ACTIVE = "active"
STATE_IDLE = "idle"
STATE_LOCKED = "locked"  # zero keystrokes logged`,
        },
      },
      {
        id: 'tt-classify',
        col: 2,
        row: 1,
        layer: { zh: '三级识别层', en: '3-Tier Classifier' },
        iconKey: 'layers',
        title: {
          zh: '三级渐进窗口识别',
          en: '3-Tier Progressive Classifier',
        },
        summary: {
          zh: '自定义规则 → XDG .desktop 元数据 → 进程名兜底',
          en: 'User rules → XDG .desktop metadata → process fallback',
        },
        detail: {
          zh: '先匹配用户自定义窗口映射规则，未命中则查询系统 XDG .desktop 应用程序桌面元数据，最后再以进程名与资源类名兜底分类，提升归类准确率。',
          en: 'Resolves window identity through three ordered tiers: custom user rules first, then XDG .desktop app metadata, and finally process/resource-class fallback.',
        },
        realArtifact: {
          label: { zh: '三级识别逻辑', en: '3-Tier Resolution Order' },
          language: 'python',
          code: `def resolve_app(window):
    return (
        match_user_rules(window)
        or lookup_xdg_desktop(window.desktop_file)
        or fallback_process_name(window.resource_class)
    )`,
        },
      },
      {
        id: 'tt-sqlite',
        col: 3,
        row: 1,
        layer: { zh: 'WAL 本地存储', en: 'WAL Storage' },
        iconKey: 'database',
        title: {
          zh: 'SQLite WAL 与防抖范围查询',
          en: 'SQLite WAL & Debounced Indexing',
        },
        summary: {
          zh: 'WAL 检查点隔离读写锁争用，全本地存储',
          en: 'WAL checkpointing avoids lock contention; 100% local',
        },
        detail: {
          zh: '采用 SQLite WAL 日志模式配合定期检查点机制与防抖动索引范围查询，保障高频切窗写入与 CLI 统计查询互不阻塞，且无任何网络外传。',
          en: 'Uses SQLite WAL mode with periodic checkpoints and debounced indexed range queries so continuous tracking never locks summary reads.',
        },
        realArtifact: {
          label: { zh: 'SQLite WAL 约束', en: 'SQLite WAL Pragmas' },
          language: 'sql',
          code: `PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA wal_checkpoint(TRUNCATE);`,
        },
      },
      {
        id: 'tt-report',
        col: 4,
        row: 1,
        layer: { zh: '离线日报生成', en: 'Nightly Review' },
        iconKey: 'file-text',
        title: {
          zh: '夜间离线 Markdown 复盘日报',
          en: 'Nightly Offline Markdown Report',
        },
        summary: {
          zh: '按应用类别汇总每日时长与切换分布',
          en: 'Generates daily Markdown time & focus breakdowns offline',
        },
        detail: {
          zh: '夜间定时汇总当日窗口序列、活跃时段与类别占比，直接输出干净的 Markdown 复盘报告，并可根据未归类窗口反馈微调映射规则。',
          en: 'Compiles daily app categories, active blocks, and focus summaries into clean Markdown files offline, feeding uncategorized apps back into rule refinement.',
        },
        realArtifact: {
          label: { zh: '日报 CLI 命令', en: 'Report CLI Usage' },
          language: 'bash',
          code: `timetrack status          # current session & ~13MB daemon footprint
timetrack report --today  # export offline Markdown review`,
        },
      },
    ],
    edges: [
      {
        from: 'tt-kwin',
        to: 'tt-classify',
        label: { zh: 'qdbus6 窗口事件', en: 'qdbus6 window event' },
        kind: 'primary',
      },
      {
        from: 'tt-input',
        to: 'tt-classify',
        label: { zh: '活跃判定', en: 'Active/Idle state' },
        kind: 'branch',
      },
      {
        from: 'tt-classify',
        to: 'tt-sqlite',
        label: { zh: '结构化会话', en: 'Classified span' },
        kind: 'primary',
      },
      {
        from: 'tt-sqlite',
        to: 'tt-report',
        label: { zh: '夜间聚合', en: 'Nightly rollup' },
        kind: 'primary',
      },
      {
        from: 'tt-report',
        to: 'tt-classify',
        label: { zh: '补充映射规则', en: 'Refine app rules' },
        kind: 'feedback',
      },
    ],
  },

  'smart-language': {
    projectId: 'smart-language',
    title: {
      zh: 'Smart-Language-Learning (Praat 声学纠音) 工作台架构',
      en: 'Smart-Language-Learning (Praat Acoustic Shadowing) Architecture',
    },
    subtitle: {
      zh: 'Anki 快捷键 P + 本地跟读录音 → Praat 基频 F0 / 共振峰 F1·F2 提取 → TextGrid 音素对齐 → FSRS 复训闭环',
      en: 'Anki shortcut P + local audio → Praat F0 & F1/F2 extraction → TextGrid phoneme alignment → FSRS drill loop',
    },
    schematicId: 'smart-language',
    columns: 4,
    rows: 2,
    layers: [
      {
        id: 'anki-trigger',
        label: { zh: 'Anki 触发与录音', en: 'Anki & Audio' },
        colStart: 1,
        colSpan: 1,
      },
      {
        id: 'praat-core',
        label: { zh: 'Praat 声学与对齐层', en: 'Praat & TextGrid' },
        colStart: 2,
        colSpan: 2,
      },
      {
        id: 'fsrs-loop',
        label: { zh: '可视化与 FSRS 闭环', en: 'Overlay & FSRS' },
        colStart: 4,
        colSpan: 1,
      },
    ],
    nodes: [
      {
        id: 'sll-anki',
        col: 1,
        row: 1,
        layer: { zh: 'Anki 触发与录音', en: 'Anki & Audio' },
        iconKey: 'book-open',
        title: {
          zh: 'Anki 卡片快捷键 P 联动',
          en: 'Anki Card Shortcut P Hook',
        },
        summary: {
          zh: '复习卡片时按 P 一键唤出声学对比工作台',
          en: 'Pressing P inside Anki launches the shadowing workbench',
        },
        detail: {
          zh: '深度嵌入日常 Anki 英语复习流程：遇到发音不准或语调存疑的词句时，按下快捷键 P 即可直接把当前卡片的原声音频与音素上下文送入本地声学工作台。',
          en: 'Embedded directly into daily Anki review: pressing P passes the active card reference audio and sentence context to the local acoustic backend.',
        },
        realArtifact: {
          label: { zh: 'Anki 快捷键钩子', en: 'Anki Hook Contract' },
          language: 'json',
          code: `{
  "anki_shortcut": "P",
  "local_backend": "http://127.0.0.1:8000",
  "cloud_telemetry": false
}`,
        },
      },
      {
        id: 'sll-record',
        col: 1,
        row: 2,
        layer: { zh: 'Anki 触发与录音', en: 'Anki & Audio' },
        iconKey: 'mic',
        title: {
          zh: '本地跟读与原声音频',
          en: 'Learner & Reference Audio',
        },
        summary: {
          zh: '采集用户跟读 WAV 并与母语原声并排比对',
          en: 'Captures learner WAV alongside native reference audio locally',
        },
        detail: {
          zh: '在纯本地 Python/FastAPI 服务下采集跟读录音，与母语示范音频同步传入信号处理管道，全程无云端上传隐私风险。',
          en: 'Records learner pronunciation locally via the FastAPI workbench alongside the native reference track with zero cloud audio upload.',
        },
        realArtifact: {
          label: { zh: '音频对接口', en: 'Audio Pair Input' },
          language: 'json',
          code: `{
  "reference_wav": "native_sample.wav",
  "learner_wav": "shadowing_take.wav",
  "processing_mode": "local_only"
}`,
        },
      },
      {
        id: 'sll-praat',
        col: 2,
        row: 1,
        layer: { zh: 'Praat 声学与对齐层', en: 'Praat & TextGrid' },
        iconKey: 'waveform',
        title: {
          zh: 'Praat / Parselmouth 声学提取',
          en: 'Praat / Parselmouth Extractor',
        },
        summary: {
          zh: '毫秒级提取基频 F0、共振峰 F1/F2、音强与语速',
          en: 'Extracts pitch F0, formants F1/F2, intensity & speech rate',
        },
        detail: {
          zh: '摒弃商业软件黑盒打分，直接调用语音学标准引擎 Praat (Parselmouth) 提取基频曲线 F0（语调起伏）与前两阶共振峰 F1/F2（元音舌位前后高低），给出可解释物理指标。',
          en: 'Replaces opaque commercial scores with standard Praat/Parselmouth phonetics extraction: F0 pitch contours (intonation) and F1/F2 formants (vowel tongue height/backness).',
        },
        realArtifact: {
          label: { zh: 'Praat 特征提取管线', en: 'Praat Extraction Snippet' },
          language: 'python',
          code: `import parselmouth

snd = parselmouth.Sound(learner_wav)
pitch = snd.to_pitch()                  # F0 contour
formants = snd.to_formant_burg()        # F1 / F2 vowel space
intensity = snd.to_intensity()          # stress envelope`,
        },
      },
      {
        id: 'sll-align',
        col: 3,
        row: 1,
        layer: { zh: 'Praat 声学与对齐层', en: 'Praat & TextGrid' },
        iconKey: 'git-branch',
        title: {
          zh: 'TextGrid 音素级时间对齐',
          en: 'TextGrid Phoneme Alignment',
        },
        summary: {
          zh: '把跟读与原声按音素边界切分对齐比对',
          en: 'Aligns learner & native segments along TextGrid phoneme boundaries',
        },
        detail: {
          zh: '结合 TextGrid 音素时间边界标定，使学习者能定位到具体某个音节或元音上的共振峰偏移与时长差异，而非笼统看整句平均值。',
          en: 'Uses TextGrid phoneme intervals so deviations in F1/F2 vowel position or duration are pinpointed to exact syllables and phonemes.',
        },
        realArtifact: {
          label: { zh: 'TextGrid 区间结构', en: 'TextGrid Interval Contract' },
          language: 'text',
          code: `tier = "phones"
intervals [1]: xmin = 0.12  xmax = 0.24  text = "iː"
intervals [2]: xmin = 0.24  xmax = 0.35  text = "t"`,
        },
      },
      {
        id: 'sll-fsrs',
        col: 4,
        row: 1,
        layer: { zh: '可视化与 FSRS 闭环', en: 'Overlay & FSRS' },
        iconKey: 'activity',
        title: {
          zh: '频谱叠加对比 & Anki FSRS 复训',
          en: 'Acoustic Overlay & FSRS Drill Loop',
        },
        summary: {
          zh: '可视化叠绘声学差异，薄弱发音进入 FSRS 间隔复训',
          en: 'Overlays F0/formants visually & feeds weak items to Anki FSRS',
        },
        detail: {
          zh: '在本地 Web 前端叠加渲染原声与跟读的 F0 曲线及 F1/F2 元音空间偏移，并将纠音难点回流 Anki FSRS 记忆调度算法进行长周期靶向复训。',
          en: 'Renders overlaid F0 pitch tracks and F1/F2 comparisons in a lightweight local Web UI, routing persistent pronunciation errors back into Anki FSRS intervals.',
        },
        realArtifact: {
          label: { zh: '比对输出契约', en: 'Overlay Output Contract' },
          language: 'json',
          code: `{
  "metrics": ["F0_pitch_contour", "F1_F2_formants", "intensity_db", "duration_ratio"],
  "spaced_repetition": "Anki FSRS"
}`,
        },
      },
    ],
    edges: [
      {
        from: 'sll-anki',
        to: 'sll-praat',
        label: { zh: '快捷键 P 唤起', en: 'Shortcut P' },
        kind: 'primary',
      },
      {
        from: 'sll-record',
        to: 'sll-praat',
        label: { zh: '跟读 WAV', en: 'Shadowing WAV' },
        kind: 'branch',
      },
      {
        from: 'sll-praat',
        to: 'sll-align',
        label: { zh: 'F0 / F1 / F2', en: 'F0 / F1 / F2' },
        kind: 'primary',
      },
      {
        from: 'sll-align',
        to: 'sll-fsrs',
        label: { zh: '音素偏差', en: 'Phoneme delta' },
        kind: 'primary',
      },
      {
        from: 'sll-fsrs',
        to: 'sll-anki',
        label: { zh: 'FSRS 靶向复训', en: 'FSRS rescheduling' },
        kind: 'feedback',
      },
    ],
  },

  'bank-exam': {
    projectId: 'bank-exam',
    title: {
      zh: '2026 银行从业全真机考模拟系统 & Anki 工具包架构',
      en: 'Bank Exam 2026 ATA Simulator & Anki Toolkit Architecture',
    },
    subtitle: {
      zh: '1003 题合规矩阵 → Fisher-Yates 防记位洗牌 → 1:1 ATA 考场 & TVM/四大系数表 → 瞬时判分 & Anki FSRS 闭环',
      en: '1003-question matrix → Fisher-Yates shuffle → 1:1 ATA UI & TVM/4-factor tables → instant grading & Anki FSRS',
    },
    schematicId: 'bank-exam',
    columns: 4,
    rows: 2,
    layers: [
      {
        id: 'bank',
        label: { zh: '1003 合规题库', en: '1003-Item Matrix' },
        colStart: 1,
        colSpan: 1,
      },
      {
        id: 'engine',
        label: { zh: 'ATA 机考内核', en: 'ATA Simulator Core' },
        colStart: 2,
        colSpan: 2,
      },
      {
        id: 'retention',
        label: { zh: '判分与 FSRS 闭环', en: 'Grading & FSRS' },
        colStart: 4,
        colSpan: 1,
      },
    ],
    nodes: [
      {
        id: 'be-matrix',
        col: 1,
        row: 1,
        layer: { zh: '1003 合规题库', en: '1003-Item Matrix' },
        iconKey: 'database',
        title: {
          zh: '全量 1003 题校准矩阵',
          en: 'Calibrated 1003-Question Matrix',
        },
        summary: {
          zh: '2 套全国统考真题 + 110 张反过拟合卡 + 时限记忆包 + 回忆/改编自编题',
          en: '2 past exam papers + 110 anti-overfitting cards + statutory deck + recalled/adapted items',
        },
        detail: {
          zh: '严格标注来源口径：2 套全国统考真题 + 反过拟合特训包 (110 张一题多变/混淆挖空对比卡) + 规定数字时限记忆包 + 历年考场回忆版 / 改编题 / 知识点自编题，全部按 2026 金监总局 (NFRA) 规章与央行 M1 统计新口径校准。',
          en: 'Explicitly labeled composition: 2 national past-paper sets + anti-overfitting pack (110 variation & cloze contrast cards) + statutory timeframe deck + recalled/adapted/authored items calibrated to 2026 NFRA and PBOC M1 standards.',
        },
        realArtifact: {
          label: { zh: '题库来源组成清单', en: 'Question Matrix Breakdown' },
          language: 'json',
          code: `{
  "total_questions": 1003,
  "sources": [
    "2 套全国统考真题",
    "反过拟合特训包 (110 张一题多变/混淆挖空对比卡)",
    "规定数字时限记忆包",
    "历年考场回忆版 / 改编题 / 知识点自编题"
  ],
  "regulatory_baseline": ["2026 NFRA", "PBOC M1 (Jan 2025)"]
}`,
        },
      },
      {
        id: 'be-shuffle',
        col: 2,
        row: 1,
        layer: { zh: 'ATA 机考内核', en: 'ATA Simulator Core' },
        iconKey: 'sliders',
        title: {
          zh: 'Fisher-Yates 防背位置洗牌',
          en: 'Fisher-Yates Anti-Cheat Shuffle',
        },
        summary: {
          zh: '浏览器端动态打乱选项顺序，阻断肌肉记忆作弊',
          en: 'Shuffles option order in browser to prevent position memorization',
        },
        detail: {
          zh: '零外部框架依赖，在纯原生 JS 加载试卷时对每道选择题的选项执行 Fisher-Yates 原地随机洗牌并重映射正确答案索引，确保刷题靠理解而非背 A/B/C/D 位置。',
          en: 'Zero-dependency Vanilla JS applies in-place Fisher-Yates shuffling to answer choices on every run and remaps answer keys, blocking position memorization.',
        },
        realArtifact: {
          label: { zh: '选项洗牌算法 (Vanilla JS)', en: 'Fisher-Yates Shuffle (JS)' },
          language: 'javascript',
          code: `for (let i = options.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [options[i], options[j]] = [options[j], options[i]];
}`,
        },
      },
      {
        id: 'be-ata',
        col: 3,
        row: 1,
        layer: { zh: 'ATA 机考内核', en: 'ATA Simulator Core' },
        iconKey: 'calculator',
        title: {
          zh: '1:1 ATA 考场与双模计算器',
          en: '1:1 ATA UI, TVM & Alt+T Factors',
        },
        summary: {
          zh: '120 分钟倒计时 + 科学/TVM 计算器 + Alt+T 四大系数表',
          en: '120min timer + scientific/TVM calculators + Alt+T 4-factor modal',
        },
        detail: {
          zh: '还原 ATA 蓝调题号矩阵与 120 分钟倒计时；内置考场科学计算器与 TVM 货币时间价值五键计算器 (N, I/Y, PV, PMT, FV，支持 END/BGN 模式切换)，按 Alt+T/T 秒开官方四大系数表 (P/F, F/P, P/A, F/A) 与 KaTeX 四步推导。',
          en: 'Replicates the ATA exam palette and 120-minute countdown; embeds scientific and 5-key TVM calculators (END/BGN modes), Alt+T floating 4-factor tables (P/F, F/P, P/A, F/A), and KaTeX 4-step derivations.',
        },
        realArtifact: {
          label: { zh: '四大系数表与快捷键契约', en: 'ATA 4-Factor & TVM Contract' },
          language: 'json',
          code: `{
  "exam_duration_minutes": 120,
  "tvm_keys": ["N", "I/Y", "PV", "PMT", "FV"],
  "tvm_modes": ["END", "BGN"],
  "factor_tables_shortcut": "Alt+T",
  "factor_tables": ["P/F", "F/P", "P/A", "F/A"]
}`,
        },
      },
      {
        id: 'be-grade',
        col: 4,
        row: 1,
        layer: { zh: '判分与 FSRS 闭环', en: 'Grading & FSRS' },
        iconKey: 'file-text',
        title: {
          zh: '瞬时判分与错题归因',
          en: 'Instant Grading & Error Breakdown',
        },
        summary: {
          zh: '单选/多选/判断自动阅卷并展示 KaTeX 解析',
          en: 'Auto-scores all item types with KaTeX step-by-step explanations',
        },
        detail: {
          zh: '交卷后瞬时计算得分、标出漏选/错选与未答矩阵位置，并呈现法规条文校准说明或货币时间价值四步公式推导。',
          en: 'Immediately grades single, multiple-choice, and true/false sections, highlighting missed items alongside updated NFRA rules or KaTeX math steps.',
        },
        realArtifact: {
          label: { zh: '判分规则摘要', en: 'Scoring Output' },
          language: 'json',
          code: `{
  "item_types": ["single_choice", "multi_choice", "true_false"],
  "math_renderer": "KaTeX_4_step_derivation",
  "offline_capable": true
}`,
        },
      },
      {
        id: 'be-anki',
        col: 4,
        row: 2,
        layer: { zh: '判分与 FSRS 闭环', en: 'Grading & FSRS' },
        iconKey: 'book-open',
        title: {
          zh: 'Anki FSRS 错题记忆导出',
          en: 'One-Click Anki FSRS Export',
        },
        summary: {
          zh: '错题与 110 张对比卡导入 Anki 执行科学间隔复习',
          en: 'Exports missed items & 110 contrast cards to Anki FSRS',
        },
        detail: {
          zh: '将模拟考场中暴露的错题与易混规定数字一键导出为 Anki FSRS 卡包格式，结合 110 张一题多变对比卡消除死记硬背过拟合。',
          en: 'Exports exam mistakes and statutory number traps into Anki FSRS decks, pairing with the 110 anti-overfitting contrast cards for spaced repetition.',
        },
        realArtifact: {
          label: { zh: 'Anki FSRS 导出字段', en: 'Anki FSRS Export Fields' },
          language: 'csv',
          code: `#separator:tab
#html:true
#deck:BankExam2026::Mistakes
Front\tBack\tRegBaseline\tTags`,
        },
      },
    ],
    edges: [
      {
        from: 'be-matrix',
        to: 'be-shuffle',
        label: { zh: '1003 题矩阵', en: '1003 items' },
        kind: 'primary',
      },
      {
        from: 'be-shuffle',
        to: 'be-ata',
        label: { zh: '防记位组卷', en: 'Shuffled exam' },
        kind: 'primary',
      },
      {
        from: 'be-ata',
        to: 'be-grade',
        label: { zh: '交卷批改', en: 'Submit' },
        kind: 'primary',
      },
      {
        from: 'be-grade',
        to: 'be-anki',
        label: { zh: '导出错题', en: 'Export mistakes' },
        kind: 'branch',
      },
      {
        from: 'be-anki',
        to: 'be-matrix',
        label: { zh: 'FSRS 巩固', en: 'FSRS drill' },
        kind: 'feedback',
      },
    ],
  },
};
