import type { ProjectItem } from '../types/portfolio';

export const PROJECTS_DATA: readonly ProjectItem[] = [
  // =========================================================================
  // TOP 8 FLAGSHIP SYSTEMS (tier: 'flagship')
  // =========================================================================
  {
    id: 'afterimage',
    index: '01',
    tier: 'flagship',
    diagramId: 'afterimage',
    categories: ['linux', 'ai'],
    title: {
      zh: 'Afterimage (残影)',
      en: 'Afterimage (Wayland Cognitive Telemetry)',
    },
    summary: {
      zh: '已交付、每天在用：不截图、不记按键，KWin 记窗口焦点、evdev 只统计打字速度与鼠标位移，脱敏存本地后生成日报。常驻内存 <20MB。',
      en: 'Shipped and used daily: no screenshots, no keystroke logging. KWin tracks window focus, evdev counts typing speed and mouse distance, redacted local data becomes a daily review. <20MB resident.',
    },
    tags: ['Python', 'KWin 6', 'evdev', 'SQLite WAL', 'Ollama'],
    miniFlow: [
      { zh: 'KWin + 盲 evdev', en: 'KWin + Blind evdev' },
      { zh: '正则脱敏 + WAL', en: 'Sanitize + WAL DB' },
      { zh: 'AI 复盘 & Ask CLI', en: 'AI Digest & Ask' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/Afterimage',
        kind: 'github',
      },
    ],
    specs: [
      {
        label: { zh: '实测资源', en: 'Measured Footprint' },
        value: {
          zh: '守护进程常驻内存 <20MB RAM，CPU 占用 <0.1%，零截屏',
          en: 'Daemon <20MB RAM, <0.1% CPU, zero screenshots',
        },
      },
      {
        label: { zh: '隐私与隔离', en: 'Privacy & Isolation' },
        value: {
          zh: '正则脱敏密钥 + 只读 /tmp 快照查询；指标属行为启发式，非医学测量',
          en: 'Regex secret scrubbing + mode=ro /tmp snapshot; behavioral heuristics only, non-medical',
        },
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '传统时间统计工具仅输出生硬时长数字且常依赖高耗能截屏，无法反映专注连续性、打断碎裂度与注意力残留成本。',
          en: 'Conventional time trackers only report raw hour counts or rely on heavy screenshot polling without capturing focus streaks or context-switch fragmentation.',
        },
      },
      {
        label: { zh: '架构设计与硬性约束', en: 'Architecture & Constraints' },
        value: {
          zh: 'KWin 6 事件驱动脚本（5s 心跳，零截屏）+ Linux evdev 盲计数（只统计 KPM 击键速率与鼠标位移米数，绝不存键码坐标）+ 内存缓冲合并写入 SQLite WAL（定期 TRUNCATE）。分析前经正则剔除 API Key 与路径，通过 /tmp 只读副本隔离查询。',
          en: 'Event-driven KWin 6 script (5s heartbeat, zero screenshots) + blind evdev counters (KPM & mouse meters only, zero keycodes) + buffered SQLite WAL with TRUNCATE checkpoints. Regex strips secrets/paths before analysis via read-only /tmp snapshots.',
        },
      },
      {
        label: { zh: '验证与边界声明', en: 'Verification & Disclaimer' },
        value: {
          zh: '仓库内建 65 项单元测试覆盖脱敏、会话聚类与只读快照隔离；支持 100% 本地 Ollama (qwen2.5:7b) 离线复盘。注：精力与疲劳指标严格属于行为数据启发式估算，绝非医学或心理临床测量。',
          en: 'Backed by 65 unit tests covering sanitization, clustering, and snapshot isolation; supports 100% offline Ollama analysis. Note: focus/fatigue scores are behavioral heuristics only, not clinical or psychological measurements.',
        },
      },
    ],
  },
  {
    id: 'poi',
    index: '02',
    tier: 'flagship',
    diagramId: 'poi',
    categories: ['ai', 'data'],
    title: {
      zh: 'Personal Opportunity Intelligence (POI) — MVP',
      en: 'Personal Opportunity Intelligence (POI) — MVP',
    },
    summary: {
      zh: 'MVP，个人使用中：每天从 9 大维度官方源筛机会，规则加权打分（不用模型打分，每条推送可解释入选原因），达标推手机。召回率尚未系统测量，资格与截止以官网为准。',
      en: 'MVP in personal use: polls 9 official feed dimensions daily, rule-weighted scoring (no model scoring, so every push explains why it qualified). Recall not systematically measured; official pages remain authoritative.',
    },
    tags: ['Python', 'RSS / Atom', '7D Scoring', 'Telegram', 'Notion API'],
    miniFlow: [
      { zh: '9 维并发抓取', en: '9D Feed Poll' },
      { zh: '7D 公式打分 (≥ 8.0)', en: '7D Gate (≥ 8.0)' },
      { zh: 'TG / Notion 推送', en: 'TG / Notion Sync' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/personal-opportunity-agent',
        kind: 'github',
      },
    ],
    specs: [
      {
        label: { zh: '抓取维度', en: 'Coverage' },
        value: {
          zh: '9 大维度官方数据源（DAAD / Erasmus / LFX / 黑客松 / 远程岗位）',
          en: '9 official source dimensions (DAAD / Erasmus / LFX / hackathons / remote)',
        },
      },
      {
        label: { zh: '核心约束', en: 'Core Gate' },
        value: {
          zh: '7D 权重 (收益正向 +1.5/+1.0，时间与风险 -0.8)，总分 ≥ 8.0 触发推送',
          en: '7D weights (+1.5/+1.0 upside vs -0.8 time/risk); threshold ≥ 8.0 triggers push',
        },
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '全球官方奖学金（DAAD/Erasmus Mundus）、带薪开源导师（LFX）、黑客松与远程兼职岗位信息极度分散碎片化，人工搜集信噪比低，容易因信息过载陷入决策内耗。',
          en: 'Global grants (DAAD/Erasmus Mundus), paid open-source mentorships (LFX), hackathons, and remote jobs are scattered across noisy portals, causing cognitive overload.',
        },
      },
      {
        label: { zh: '方法策略与硬性约束', en: 'Approach & Constraints' },
        value: {
          zh: 'Python 原生轻量 HTTP 服务 (server.py) + 并发多源 RSS/Atom 抓取引擎 (fetch_feeds.py) + Vanilla CSS/JS 响应式单页 + SVG 蛛网雷达图。独创 7 维加权决策评估公式 (value 1.5, skill 1.5, future 1.5, network 1.0, income 1.0, time -0.8, risk -0.8)，仅加权得分 ≥ 8.0 的机会触发 Telegram/Notion 推送。',
          en: 'Native Python server (server.py) + concurrent RSS/Atom poller (fetch_feeds.py) + SVG spider radar. Constrained by the 7D formula (value 1.5, skill 1.5, future 1.5, network 1.0, income 1.0 vs time -0.8, risk -0.8); threshold ≥ 8.0 triggers Telegram/Notion delivery.',
        },
      },
      {
        label: { zh: '事实边界与后续演进', en: 'Scope & Roadmap' },
        value: {
          zh: '属于规则初筛系统，最终申请资格与截止日期仍需以官方原页面为准；尚未开展严格统计召回率测试前不虚夸命中率。后续计划增加 AI Agent/LLM 实习岗位定向抓取与轻量语义重排。',
          en: 'Functions as a rule-based initial filter; eligibility and deadlines must be verified on official pages, with no unsupported recall claims. Roadmap adds targeted AI Agent/LLM internship feeds and lightweight LLM reranking.',
        },
      },
    ],
  },
  {
    id: 'pai',
    index: '03',
    tier: 'flagship',
    diagramId: 'pai',
    categories: ['ai', 'data'],
    title: {
      zh: 'Personal LifeOS (Project PAI) — 构想/原型',
      en: 'Personal LifeOS (Project PAI) — Vision/Prototype',
    },
    summary: {
      zh: '构想/原型，未完整交付：验证 PostgreSQL 存事实、Qdrant 存向量、定时复盘能否让 AI 跨会话记住长期目标。已在用的子系统是 LifeOS（项目与知识库管理）。',
      en: 'Vision/prototype, not shipped: testing whether PostgreSQL facts plus Qdrant vectors plus scheduled reviews give AI cross-session memory of long-term goals. The subsystem in daily use is LifeOS.',
    },
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Qdrant', 'MCP'],
    miniFlow: [
      { zh: 'Telegram 日志接入', en: 'Telegram Capture' },
      { zh: '双轨记忆检索', en: 'PG + Qdrant Recall' },
      { zh: '人工门禁复盘', en: 'Approval & Review' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/project-pai',
        kind: 'github',
      },
    ],
    specs: [
      {
        label: { zh: '架构模式', en: 'Architecture' },
        value: {
          zh: 'FastAPI 模块化单体 + Next.js + PostgreSQL + Qdrant + OpenRouter',
          en: 'FastAPI modular monolith + Next.js + PostgreSQL + Qdrant + OpenRouter',
        },
      },
      {
        label: { zh: '安全约束', en: 'Safety Gate' },
        value: {
          zh: 'Retrieval before reasoning；高影响变更必须人类确认',
          en: 'Retrieval before reasoning; human confirmation for high-impact actions',
        },
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '传统对话式 AI 随会话结束而遗忘，长期对话会产生上下文漂移、历史割裂与幻觉，缺乏对用户真实目标的持续跟踪。',
          en: 'Conventional chatbots suffer from session amnesia, context drift, and hallucination without persistent modeling of user goals over time.',
        },
      },
      {
        label: { zh: '架构设计与硬性约束', en: 'Architecture & Constraints' },
        value: {
          zh: 'FastAPI 模块化单体 + Next.js 前端 + PostgreSQL (规范事实) + Qdrant (语义向量) + OpenRouter/LLM。践行 Retrieval before reasoning（检索先于推理，先读取结构化记忆再推理），高影响动作强制人类确认，并严格限制内存开销。',
          en: 'FastAPI monolith + Next.js + PostgreSQL (canonical facts) + Qdrant (semantic vectors) + OpenRouter. Enforces Retrieval before reasoning, human confirmation gates on high-impact mutations, and bounded memory usage.',
        },
      },
      {
        label: { zh: '局限权衡与后续演进', en: 'Trade-offs & Roadmap' },
        value: {
          zh: '现状：LifeOS 子系统在日常使用，PAI 整体仍是构想/原型。未解决的问题很具体：跨领域数据没有统一评估方法，模型建议缺少可复现评测判断对错。下一步先补评测，再谈扩展。',
          en: 'Status: LifeOS subsystem in daily use; PAI overall remains concept/prototype. Open problems: no unified cross-domain evaluation, no reproducible way to judge model advice. Next step is evaluation, not expansion.',
        },
      },
    ],
  },
  {
    id: 'hermes',
    index: '04',
    tier: 'flagship',
    diagramId: 'hermes',
    categories: ['ai', 'linux'],
    title: {
      zh: 'Hermes 定时任务与云端运维',
      en: 'Hermes Scheduled Jobs & Cloud Ops',
    },
    summary: {
      zh: '24 小时在线的 Debian 云服务器运维矩阵，托管 18 个定时任务（抓晨报、盯持仓、巡检），仅在异常时实时报警。',
      en: '24/7 Debian VPS ops matrix orchestrating 18 scheduled jobs (digests, portfolio watch, server checks) with zero-noise alerting.',
    },
    tags: ['Debian', 'Systemd / Cron', 'Telegram Webhook', 'Ops'],
    miniFlow: [
      { zh: '18 路 Cron 调度', en: '18 Cron Pipelines' },
      { zh: '四核职责矩阵', en: 'Quad-Core Matrix' },
      { zh: '静默 / 异常报警', en: 'Zero-Noise Alert' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/hermes',
        kind: 'github',
      },
    ],
    specs: [
      {
        label: { zh: '托管作业', en: 'Workload' },
        value: {
          zh: '24/7 连续运行 18 个定时监控与情报管线',
          en: '18 scheduled monitoring & intelligence pipelines running 24/7',
        },
      },
      {
        label: { zh: '分工边界', en: 'Role Split' },
        value: {
          zh: 'Main (战略) / Ops (运维) / Innovate (实验) / Intel (情报)',
          en: 'Main (strategy) / Ops (infra) / Innovate (experiments) / Intel (feeds)',
        },
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '云端定时任务（晨报抓取、资产异动监控、健康巡检）繁杂，单脚本缺乏容错与状态管理，失败了没人知道。',
          en: 'Cloud cron routines lacked unified supervision and failure reporting; silent failures went unnoticed.',
        },
      },
      {
        label: { zh: '架构设计与硬性约束', en: 'Architecture & Constraints' },
        value: {
          zh: 'Debian VPS + Systemd/Cron + Telegram Webhook。任务按 Main / Ops / Innovate / Intel 四类分工；常规成功静默，异常时全量告警并附错误信息。',
          en: 'Debian VPS + Systemd/Cron + Telegram Webhook. Jobs split into Main / Ops / Innovate / Intel; silent on routine success, full alerts with error details on anomalies.',
        },
      },
      {
        label: { zh: '局限权衡与后续演进', en: 'Trade-offs & Roadmap' },
        value: {
          zh: '当前节点间主要通过本地文件系统与消息钩子协作，后续计划沉淀更统一的轻量跨节点事件总线。',
          en: 'Cores currently coordinate through filesystem state and webhook hooks; a unified lightweight event bus is planned.',
        },
      },
    ],
  },
  {
    id: 'linux-whisper',
    index: '05',
    tier: 'flagship',
    diagramId: 'linux-whisper',
    categories: ['linux', 'ai'],
    title: {
      zh: 'Linux Whisper Input',
      en: 'Linux Whisper Input',
    },
    summary: {
      zh: 'Linux 全局本地语音输入法：模型与 CUDA 上下文常驻 GPU 显存，按快捷键说话即上屏，端到端实测延迟约 ~300ms。',
      en: 'System-wide offline voice input for Linux: keeps Whisper & CUDA resident in GPU VRAM for ~300ms end-to-end hotkey-to-text injection.',
    },
    tags: ['Python', 'CTranslate2', 'Wayland', 'PipeWire', 'CUDA'],
    miniFlow: [
      { zh: 'Meta+H + PipeWire', en: 'Hotkey + PipeWire' },
      { zh: '显存常驻 CUDA', en: 'VRAM Resident CUDA' },
      { zh: 'Wayland 注入上屏', en: 'Wayland Key Inject' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/linux-whisper-input',
        kind: 'github',
      },
    ],
    specs: [
      {
        label: { zh: '实测延迟', en: 'Measured Latency' },
        value: {
          zh: '快捷键呼出至文字上屏端到端延迟约 ~300ms（本地 Arch + NVIDIA GPU）',
          en: '~300ms end-to-end hotkey-to-text latency (local Arch + NVIDIA GPU)',
        },
      },
      {
        label: { zh: '推理配置', en: 'Model Engine' },
        value: {
          zh: 'CTranslate2 large-v3-turbo (float16) 显存常驻 + VAD + UDS 隔离',
          en: 'CTranslate2 large-v3-turbo (float16) resident in VRAM + VAD + UDS IPC',
        },
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '云端听写存在网络往返延迟（>1s）与隐私风险；传统本地脚本每次按快捷键都要冷启动加载数 GB 模型，等待数秒严重打断输入心流。',
          en: 'Cloud dictation adds >1s network round-trip latency and privacy exposure; naive local scripts reload multi-GB models per keypress, breaking flow.',
        },
      },
      {
        label: { zh: '方法策略与关键约束', en: 'Implementation & Constraints' },
        value: {
          zh: 'Python + CTranslate2 (large-v3-turbo float16) + PipeWire 音频流捕获 + Wayland 虚拟键盘事件注入 + Systemd 用户守护。模型权重与 CUDA 上下文常驻显存，VAD 裁切首尾静音防止尾音幻觉，UDS 隔离监听与推理，端到端延迟 ~300ms。',
          en: 'Python daemon + CTranslate2 (large-v3-turbo float16) + PipeWire capture + Wayland virtual keyboard injection + Systemd. Keeps CUDA context resident (~300ms latency), trims silence via VAD to avoid hallucinations, and isolates processes via UDS.',
        },
      },
      {
        label: { zh: '局限权衡与后续演进', en: 'Trade-offs & Roadmap' },
        value: {
          zh: '硬件依赖 NVIDIA GPU 显存常驻，且高噪声环境下的能量阈值 VAD 与超长语音分段参数仍需持续调优。',
          en: 'Requires dedicated NVIDIA GPU VRAM; energy-based VAD in noisy rooms and long-speech pause chunking need continued tuning.',
        },
      },
    ],
  },
  {
    id: 'desktop-timetracker',
    index: '06',
    tier: 'flagship',
    diagramId: 'desktop-timetracker',
    categories: ['linux', 'data'],
    title: {
      zh: 'Desktop TimeTracker (timetrack)',
      en: 'Desktop TimeTracker (timetrack)',
    },
    summary: {
      zh: 'KDE Plasma 6 Wayland 轻量窗口时间追踪器：KWin + D-Bus + SQLite WAL + 零痕迹硬件活跃探测，常驻内存实测约 ~13MB。',
      en: 'KDE Plasma 6 Wayland window activity tracker using KWin, D-Bus, SQLite WAL, and zero-trace input probing in ~13MB RAM.',
    },
    tags: ['Python', 'KWin', 'D-Bus', 'SQLite WAL', 'Wayland'],
    miniFlow: [
      { zh: 'KWin + qdbus6 监听', en: 'KWin + qdbus6 Hook' },
      { zh: '三级窗口归类', en: '3-Tier Classifier' },
      { zh: 'WAL 存储 & 日报', en: 'WAL DB & Report' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/desktop-timetracker',
        kind: 'github',
      },
    ],
    specs: [
      {
        label: { zh: '实测资源', en: 'Measured Footprint' },
        value: {
          zh: '后台常驻内存实测 ~13MB RAM，CPU <0.1%，零外部 pip 依赖',
          en: '~13MB resident RAM, <0.1% CPU, zero external pip dependencies',
        },
      },
      {
        label: { zh: '存储与隐私', en: 'Storage & Privacy' },
        value: {
          zh: 'SQLite WAL 检查点 + 零痕迹键鼠活跃检测，全本地无云端请求',
          en: 'SQLite WAL checkpointing + zero-trace input probe; 100% local',
        },
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: 'KDE Plasma 6 Wayland 安全沙箱阻断传统 X11 抓窗工具；商业方案多基于臃肿的 Electron 进程（动辄数百 MB 内存）并上传隐私数据至云端。',
          en: 'Plasma 6 Wayland sandboxing breaks X11 window loggers, while commercial tools run heavy Electron daemons and upload private logs to the cloud.',
        },
      },
      {
        label: { zh: '方法策略与关键约束', en: 'Implementation & Constraints' },
        value: {
          zh: '纯 Python 3 标准库（sqlite3, json, qdbus6）+ KWin 内部脚本，零 pip 依赖；三级渐进识别（自定义映射 → XDG .desktop 元数据 → 进程兜底）；集成 SQLite WAL 检查点、防抖索引查询与零痕迹键鼠活跃探测，夜间离线生成 Markdown 日报。',
          en: 'Pure Python 3 stdlib + KWin script with zero pip packages; 3-tier classification (user rules → XDG .desktop metadata → process fallback); SQLite WAL checkpoints, debounced range queries, and zero-trace input probe generating nightly Markdown reports.',
        },
      },
      {
        label: { zh: '局限权衡与后续演进', en: 'Trade-offs & Roadmap' },
        value: {
          zh: '深度绑定 KDE Plasma 6 Wayland 的 KWin 接口，迁移至 GNOME 或 Sway 等合成器需编写对应 IPC 适配器。',
          en: 'Tightly coupled to KDE Plasma 6 KWin scripting APIs; supporting GNOME or Sway requires compositor-specific IPC bridges.',
        },
      },
    ],
  },
  {
    id: 'smart-language',
    index: '07',
    tier: 'flagship',
    diagramId: 'smart-language',
    categories: ['ai', 'web'],
    title: {
      zh: 'Smart-Language-Learning (Praat 声学纠音)',
      en: 'Smart-Language-Learning (Praat Acoustic Shadowing)',
    },
    summary: {
      zh: '英语口语纠音工作台：基于 Praat 提取基频 F0 与共振峰 F1/F2，结合 TextGrid 音素对齐，在 Anki 内按 P 一键可视化比对。',
      en: 'Acoustic pronunciation workbench extracting F0 & F1/F2 formants via Praat with TextGrid phoneme alignment, triggered from Anki via shortcut P.',
    },
    tags: ['Python', 'Praat / Parselmouth', 'TextGrid', 'FastAPI', 'Anki FSRS'],
    miniFlow: [
      { zh: 'Anki 快捷键 P', en: 'Anki Shortcut P' },
      { zh: 'Praat F0/F1/F2 提取', en: 'Praat F0/F1/F2' },
      { zh: 'TextGrid & FSRS', en: 'TextGrid & FSRS' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/Smart-Language-Learning',
        kind: 'github',
      },
    ],
    specs: [
      {
        label: { zh: '声学指标', en: 'Acoustic Features' },
        value: {
          zh: '基频 F0 曲线、元音共振峰 F1/F2、音强与 TextGrid 音素时长对齐',
          en: 'Pitch F0 contour, vowel formants F1/F2, intensity & TextGrid alignment',
        },
      },
      {
        label: { zh: '运行环境', en: 'Runtime' },
        value: {
          zh: '纯本地 Python/FastAPI 后端 + Web 前端 + Anki FSRS，零云端上传',
          en: 'Pure local Python/FastAPI daemon + Web UI + Anki FSRS; zero telemetry',
        },
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '英语口语实训缺乏客观声学量化依据；商业软件多给出黑盒综合打分，无法指出元音共振峰（F1/F2）偏移或基频（F0）语调曲线问题。',
          en: 'Pronunciation practice lacks objective acoustic evidence; commercial apps give opaque scores without pinpointing F1/F2 vowel shifts or F0 pitch deviations.',
        },
      },
      {
        label: { zh: '方法策略与关键约束', en: 'Implementation & Constraints' },
        value: {
          zh: '基于 Praat/Parselmouth 与 TextGrid 音素对齐提取跟读与原声的 F0、F1/F2、音强和语速；在 Anki 卡片内通过快捷键 P 一键呼出本地频谱对比工作台，并联动 Anki FSRS 对薄弱发音做长周期科学复训。',
          en: 'Uses Praat/Parselmouth and TextGrid alignment to compare F0, F1/F2, intensity, and duration against native audio; shortcut P opens the local spectrogram workbench inside Anki, feeding weak phonemes back to FSRS.',
        },
      },
      {
        label: { zh: '局限权衡与后续演进', en: 'Trade-offs & Roadmap' },
        value: {
          zh: '当前依赖本地 Python 与 Praat/Parselmouth 运行环境，后续规划将核心声学计算编译为 WebAssembly，实现纯浏览器零安装运行。',
          en: 'Currently requires a local Python/Praat runtime; future roadmap targets WebAssembly compilation for zero-install in-browser execution.',
        },
      },
    ],
  },
  {
    id: 'bank-exam',
    index: '08',
    tier: 'flagship',
    diagramId: 'bank-exam',
    categories: ['web', 'data'],
    title: {
      zh: '2026 银行从业全真机考模拟系统 & Anki 工具包',
      en: 'Bank Exam 2026 ATA Simulator & Anki Toolkit',
    },
    summary: {
      zh: '1:1 还原 ATA 机考环境：全量 1003 题矩阵，集成官方四大系数表与科学/TVM 双计算器，错题一键导出 Anki FSRS。',
      en: 'Zero-dependency browser exam simulator replicating the ATA interface: 1003-question matrix, 4-factor tables, TVM calculators, and Anki FSRS export.',
    },
    tags: ['JavaScript', 'HTML/CSS', 'Anki / FSRS', 'KaTeX', '1003 Matrix'],
    miniFlow: [
      { zh: '1003 题合规矩阵', en: '1003-Item Matrix' },
      { zh: 'ATA 考场 & TVM', en: 'ATA UI & TVM' },
      { zh: '判分 & Anki 导出', en: 'Grade & Anki FSRS' },
    ],
    links: [
      {
        label: { zh: '在线演示', en: 'Live Demo' },
        url: 'https://lyf266.github.io/bank-exam-2026-toolkit/',
        kind: 'demo',
      },
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/bank-exam-2026-toolkit',
        kind: 'github',
      },
    ],
    specs: [
      {
        label: { zh: '题库组成口径', en: 'Question Bank Scope' },
        value: {
          zh: '2 套全国统考真题 + 反过拟合特训包 (110 张一题多变/混淆挖空对比卡) + 规定数字时限记忆包 + 历年考场回忆版 / 改编题 / 知识点自编题',
          en: '2 national past-paper sets + anti-overfitting pack (110 variation/cloze contrast cards) + statutory timeframe deck + recalled / adapted / authored items',
        },
      },
      {
        label: { zh: '内置机考工具', en: 'Exam Utilities' },
        value: {
          zh: '120 分钟倒计时 · Fisher-Yates 洗牌 · 科学/TVM (END/BGN) 计算器 · Alt+T 四大系数表 (P/F, F/P, P/A, F/A)',
          en: '120min timer · Fisher-Yates shuffle · Scientific & TVM (END/BGN) calcs · Alt+T 4-factor tables (P/F, F/P, P/A, F/A)',
        },
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '备考初级《法律法规》与《个人理财》时，商业刷题软件广告多、存在旧银保监会过时条文，且缺失真实考场的 120 分钟倒计时、ATA 题号矩阵与专用计算器交互。',
          en: 'Commercial prep tools suffer from ads, outdated regulatory baselines, and no accurate simulation of the 120-minute ATA exam UI or specialized financial calculators.',
        },
      },
      {
        label: { zh: '题库口径与硬性约束', en: 'Fact Scope & Constraints' },
        value: {
          zh: '全量 1003 题矩阵由“2 套全国统考真题 + 反过拟合特训包 (110 张一题多变/混淆挖空对比卡) + 规定数字时限记忆包 + 历年考场回忆版 / 改编题 / 知识点自编题”构成，按 2026 金监总局 NFRA 规章与央行 M1 统计新口径校准；纯原生 JS 执行 Fisher-Yates 洗牌防背选项位置，Alt+T/T 唤出官方四大系数表 (P/F, F/P, P/A, F/A) 与 KaTeX 四步推导。',
          en: 'The 1003-question matrix comprises 2 national past-paper sets + anti-overfitting pack (110 variation/cloze contrast cards) + statutory timeframe deck + recalled/adapted/authored items calibrated to 2026 NFRA and PBOC M1 rules. Pure JS Fisher-Yates shuffling blocks position memorization; Alt+T opens official 4-factor tables (P/F, F/P, P/A, F/A) alongside KaTeX 4-step math.',
        },
      },
      {
        label: { zh: '局限权衡与后续演进', en: 'Trade-offs & Roadmap' },
        value: {
          zh: '官方不公开全部历年原卷，题库基于统考母题与考点提炼自编并经人工核对，不具备官方 IRT 难度标定。后续规划加入自适应薄弱点评测与针对性出题闭环。',
          en: 'Official exams do not release full past-paper archives; synthesized items are manually checked against textbooks but lack official IRT calibration. Adaptive weak-spot quizzing is on the roadmap.',
        },
      },
    ],
  },

  // =========================================================================
  // REMAINING 15 REAL TOOLS & ARCHIVED PROJECTS (tier: 'tool' | 'archived')
  // =========================================================================
  {
    id: 'finance-intel',
    tier: 'tool',
    categories: ['data', 'ai'],
    title: {
      zh: 'Finance-Intel 市场情报管线',
      en: 'Finance-Intel Market Intelligence Pipeline',
    },
    summary: {
      zh: '每天开盘前自动采集多源财经数据，在 60 秒内生成结构化市场早报，并在行情异动时发送 Webhook 提醒。',
      en: 'Polls multi-source market feeds before trading hours, compiling a structured Markdown brief in under 60s with anomaly alerts.',
    },
    tags: ['Python', 'TradingView', 'Freqtrade', 'Webhook'],
    miniFlow: [
      { zh: '多源行情拉取', en: 'Multi-Source Poll' },
      { zh: '60s 晨报合成', en: '<60s Brief Build' },
      { zh: '异动 Webhook', en: 'Anomaly Webhook' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/finance-intel',
        kind: 'github',
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '每日清晨需手动逐个打开各大金融终端与资讯网站核对宏观订单流、大宗商品与指数走势，耗时且信噪比低。',
          en: 'Manual morning checks across fragmented financial terminals for macro order flows and indices were slow and noisy.',
        },
      },
      {
        label: { zh: '方法策略与约束', en: 'Implementation & Scope' },
        value: {
          zh: '单进程无头 Python 管线整合 Yahoo Finance、新浪财经、金十数据与 TradingView，在 <60 秒内输出纯 Markdown 晨报；仅为信息监控与异常告警工具，不含自动交易决策。',
          en: 'Headless single-process Python pipeline polling Yahoo Finance, Jin10, and TradingView to output Markdown briefs in <60s; strictly an information tool without automated trading execution.',
        },
      },
      {
        label: { zh: '局限权衡与演进', en: 'Trade-offs & Roadmap' },
        value: {
          zh: '目前主要实现盯盘报警与新闻严重程度初筛，缺乏金融垂直评测 Harness；后续计划引入高阶意图分级与评测校验。',
          en: 'Currently focused on price alerts and news severity filtering without a formal financial eval harness; deeper macro attribution requires domain eval suites.',
        },
      },
    ],
  },
  {
    id: 'knowledge-bridge',
    tier: 'tool',
    categories: ['ai', 'web'],
    title: {
      zh: '知识库同步桥与双智能体工作流 (Knowledge Bridge)',
      en: 'Knowledge Bridge & Dual-Agent Workflow',
    },
    summary: {
      zh: '打通本地 Obsidian 笔记与云端 Notion 看板：软件运行时走 REST API 无刷新更新，关闭时自动降级为文件写入。',
      en: 'Bridges local Obsidian vaults and cloud Notion boards via a hybrid write strategy—live REST API when open, safe file fallback when closed.',
    },
    tags: ['Python', 'Obsidian', 'Notion API', 'REST API'],
    miniFlow: [
      { zh: '状态探测路由', en: 'Process Probe' },
      { zh: 'REST / 文件双写', en: 'Hybrid Write' },
      { zh: '双端智能体同步', en: 'Dual-Agent Sync' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/obsidian-notebooklm-bridge',
        kind: 'github',
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '本地 Obsidian 双链知识库与云端 Notion 项目看板及智能体工作流彼此割裂，手动搬运同步容易引起版本脱节。',
          en: 'Local Obsidian notes, cloud Notion boards, and agent tools operated in silos, causing manual sync friction and version drift.',
        },
      },
      {
        label: { zh: '混合写入架构', en: 'Hybrid Write Strategy' },
        value: {
          zh: 'Obsidian 运行时调用本地 REST API 触发毫秒级无刷新重载，未运行时安全降级为直接写入 Markdown 文件，确保本地索引不损坏，隔离本地与云端 Agent 职责边界。',
          en: 'Uses Obsidian Local REST API for zero-reload editor updates when running, falling back safely to direct filesystem writes when closed while isolating local/cloud agent boundaries.',
        },
      },
      {
        label: { zh: '局限权衡与演进', en: 'Trade-offs & Roadmap' },
        value: {
          zh: '两端并发修改同一文件时仍缺少 AST 级三方合并；早期 NotebookLM CLI 脚本正逐步演进为统一的本地+云端协同流。',
          en: 'Concurrent edits across endpoints lack AST-level 3-way merge; transitioning legacy NotebookLM scripts into a unified local-cloud pipeline.',
        },
      },
    ],
  },
  {
    id: 'obs-studio',
    tier: 'tool',
    categories: ['linux'],
    title: {
      zh: 'OBS Studio 推流与摄像头驱动加固',
      en: 'OBS Studio Stream & V4L2 Driver Hardening',
    },
    summary: {
      zh: '解决 Linux 下 USB 摄像头 MJPG 解码崩溃与 WebM 透明通道黑屏问题，内置 Lua 定时器在画面叠加实时待办与时钟。',
      en: 'Fixes Linux V4L2 webcam MJPG crash loops and WebM alpha stripping via YUYV raw capture, udev rules, libvpx, and in-process Lua overlays.',
    },
    tags: ['V4L2', 'OBS', 'Lua', 'udev', 'libvpx'],
    miniFlow: [
      { zh: 'YUYV 原始直采', en: 'YUYV Raw Capture' },
      { zh: 'udev 禁休眠', en: 'udev No-Suspend' },
      { zh: 'Lua 透明叠加', en: 'Lua Live Overlay' },
    ],
    links: [],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: 'Linux 下 USB 摄像头 MJPG 遇到总线坏包触发 FFmpeg 解码死循环；NVDEC 硬解 WebM 会剥离 alpha 通道导致抠像全黑；场景重载时相对坐标漂移。',
          en: 'USB webcam MJPG dropouts triggered FFmpeg crash loops, NVDEC stripped WebM alpha channels, and pos_rel coordinates drifted on OBS scene reload.',
        },
      },
      {
        label: { zh: '工程加固方案', en: 'Hardening Implementation' },
        value: {
          zh: '锁定未压缩 YUYV 4:2:2 原始像素直采绕过软解；配置 udev 规则禁用 USB autosuspend；WebM 强制 libvpx 软解保留 32 位透明通道；双向校准 pos/pos_rel 坐标并用进程内 Lua 驱动动态时钟。',
          en: 'Locked uncompressed YUYV 4:2:2 raw capture, disabled USB autosuspend via udev, forced libvpx decode for 32-bit WebM alpha, synchronized pos/pos_rel, and added an in-process Lua clock.',
        },
      },
      {
        label: { zh: '适用边界', en: 'Scope & Limits' },
        value: {
          zh: '配置规则针对特定摄像头 VID/PID 与本地工作站验证，更换硬件型号需重新探测支持的像素格式并更新 udev 规则。',
          en: 'Tuned for a specific webcam VID/PID and workstation; swapping hardware requires re-probing pixel formats and adapting udev rules.',
        },
      },
    ],
  },
  {
    id: 'wtf-cockpit',
    tier: 'tool',
    categories: ['linux'],
    title: {
      zh: 'WTF 终端看板组件定制',
      en: 'WTF Terminal Cockpit Widgets (Fork)',
    },
    summary: {
      zh: '基于 Go 语言 wtfutil 二次开发，在 tmux 终端窗格内直接聚合显示 PAI 今日目标进度与 POI 高分机会榜单。',
      en: 'Custom Go widgets for wtfutil rendering local PAI goal progress and top POI opportunities directly inside a tmux pane.',
    },
    tags: ['Go', 'TUI', 'tview', 'tmux'],
    miniFlow: [
      { zh: '轮询 PAI / POI API', en: 'Poll Local APIs' },
      { zh: 'Go 解析过滤', en: 'Go Parse & Rank' },
      { zh: 'tmux 窗格渲染', en: 'tmux TUI Render' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/wtf',
        kind: 'github',
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '编码期间频繁切去浏览器查看 PAI 目标进度与 POI 机会榜单会打断终端心流。',
          en: 'Switching out to browser dashboards to inspect PAI targets and POI opportunities broke terminal coding flow.',
        },
      },
      {
        label: { zh: '工程实现', en: 'Implementation' },
        value: {
          zh: '基于 Go tview 框架定制 WTF 模块，消费本地 PAI 与 POI REST 端点，编译为单一静态二进制运行于 tmux 窗格，无额外 GUI 渲染开销。',
          en: 'Extended Go wtfutil (tview) with custom modules polling local PAI/POI REST APIs, compiled into a single static binary inside tmux with zero GUI overhead.',
        },
      },
      {
        label: { zh: '局限权衡', en: 'Trade-offs' },
        value: {
          zh: '当前为只读信息展示卡片，尚未实现终端快捷键直接勾选修改目标状态。',
          en: 'Currently read-only; interactive keybindings to toggle task status are not yet added.',
        },
      },
    ],
  },
  {
    id: 'passive-ai-notes',
    tier: 'archived',
    categories: ['ai', 'archived'],
    title: {
      zh: '被动式 AI 笔记系统 (已归档)',
      en: 'Passive AI Note-Taking System (Archived)',
    },
    summary: {
      zh: '2025 年初早期原型：给 Telegram 机器人发消息，由 Gemini 识别意图并分流写入 Notion 待办或 Obsidian 日记。',
      en: 'Early 2025 prototype: send thoughts to a Telegram bot, let Gemini classify intent, and route tasks to Notion or journals to Obsidian.',
    },
    tags: ['Python', 'Docker', 'Telegram', 'Gemini'],
    miniFlow: [
      { zh: 'Telegram 碎念输入', en: 'TG Voice/Text' },
      { zh: 'Gemini 意图分流', en: 'Gemini Classifier' },
      { zh: 'Notion / Obsidian', en: 'Notion / Obsidian' },
    ],
    links: [],
    detailRows: [
      {
        label: { zh: '核心痛点与目标', en: 'Core Problem & Goal' },
        value: {
          zh: '降低随手记录灵感与临时任务的启动阻力，通过单次轻量分类把待办注入 Notion 看板、把反思写入 Obsidian 每日日记。',
          en: 'Reduced capture initiation friction via single-shot LLM intent routing: tasks dispatched to Notion, reflections appended to Obsidian daily logs.',
        },
      },
      {
        label: { zh: '归档说明', en: 'Archival Status' },
        value: {
          zh: '本项目为 2025 年初探索被动记录与自动分流的原型实践；后续随着移动端更成熟生态方案普及，功能已被替代，正式标记为已归档。',
          en: 'Served as an early 2025 proof-of-concept for zero-friction capture; formally archived after mature mobile and cloud alternatives superseded the workflow.',
        },
      },
    ],
  },
  {
    id: 'vitals-skill',
    tier: 'tool',
    categories: ['data', 'web'],
    title: {
      zh: 'Vitals-Skill 家庭健康数据管理',
      en: 'Vitals-Skill Family Health Data Tracker',
    },
    summary: {
      zh: '将家人历年纸质体检报告通过 OCR 与正则清洗转为结构化 Markdown 档案，高亮异常指标并对比跨年度变化。',
      en: 'Normalizes OCR-scanned family paper medical checkups into structured Markdown records in Obsidian, highlighting out-of-range biomarkers.',
    },
    tags: ['Python', 'OCR', 'Obsidian', 'Markdown'],
    miniFlow: [
      { zh: '纸质报告 OCR', en: 'Report OCR' },
      { zh: '正则指标归一化', en: 'Regex Normalize' },
      { zh: '异常红线比对', en: 'Trend & Flagging' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/vitals-skill',
        kind: 'github',
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '长辈纸质体检报告分散、用药记录零碎，跨年度追踪血压、血脂、血糖变化趋势困难。',
          en: 'Family members’ paper medical reports were scattered across years, making multi-year biomarker comparison difficult.',
        },
      },
      {
        label: { zh: '实现与演进边界', en: 'Implementation & Boundaries' },
        value: {
          zh: 'Python 数据清洗管线 + 正则归一化 + Obsidian Health Vault 联动标红异常阈值。当前缺乏医疗垂直模型与 Medical Harness 校验，健康建议仍需对接权威指南并由人工核验。',
          en: 'Python regex normalization pipeline writing into an Obsidian Health Vault with threshold highlighting. Currently lacks a medical eval harness; clinical decisions require authoritative references and human verification.',
        },
      },
    ],
  },
  {
    id: 'mc118-cloud-suite',
    tier: 'tool',
    categories: ['linux'],
    title: {
      zh: 'mc118-cloud-suite 部署与低带宽优化',
      en: 'mc118-cloud-suite Low-Bandwidth Cloud Deployment',
    },
    summary: {
      zh: '针对 20GB/月流量限制的 1C2G 云主机调优 Paper 1.18.1，月流量由 30GB+ 压降至 5GB~9GB（降幅超 75%），配零信任反向拉取备份。',
      en: 'Tuned Paper 1.18.1 on a 1C2G VPS under a 20GB/mo cap, cutting monthly egress from 30GB+ to 5–9GB (>75% drop) with reverse SSH pull backups.',
    },
    tags: ['Docker', 'Debian 12', 'BBR', 'UFW / Fail2ban'],
    miniFlow: [
      { zh: '视距/实体裁剪', en: 'View/Entity Cap' },
      { zh: 'BBR + UFW 加固', en: 'BBR + UFW Shield' },
      { zh: '反向 SSH 拉取备份', en: 'Reverse SSH Pull' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/mc118-cloud-suite',
        kind: 'github',
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与问题', en: 'Core Problem' },
        value: {
          zh: '轻量云实例受限于每月 20GB 出网流量上限，默认参数极易超额产生额外费用，且公网端口暴露存在暴力扫描风险。',
          en: 'Cloud VPS free tiers enforce strict 20GB/month egress caps while public game ports face scanning and brute-force traffic.',
        },
      },
      {
        label: { zh: '工程调优与安全设计', en: 'Tuning & Security' },
        value: {
          zh: 'Debian 12 + Docker CE + Paper 1.18.1 + BBR + UFW + Fail2ban。压低 view-distance 至 4 并限制实体追踪半径（怪物 24、动物 16、玩家 32），将月流量降至 5GB~9GB；云端不存私钥，由备份端反向 SSH pull 快照。',
          en: 'Debian 12 + Docker + Paper 1.18.1 + BBR + UFW + Fail2ban. Tightened view-distance to 4 and entity tracking ranges (24/16/32) to hold monthly traffic to 5–9GB; zero-trust reverse SSH pull keeps backup keys off the VPS.',
        },
      },
    ],
  },
  {
    id: 'lecture-whisper',
    tier: 'archived',
    categories: ['linux', 'ai', 'archived'],
    title: {
      zh: '课程录音批量切分与 Whisper 转录 (已归档)',
      en: 'Lecture Audio Batch Chunking & Whisper (Archived)',
    },
    summary: {
      zh: '用 FFmpeg 与 faster-whisper 自动按文件名分类切分课堂长录音并生成带时间戳的文字讲义，现已被现代云端速记取代。',
      en: 'FFmpeg + faster-whisper batch script routing lecture recordings by filename keywords into timestamped notes; superseded by modern meeting tools.',
    },
    tags: ['Python', 'faster-whisper', 'FFmpeg', 'Shell'],
    miniFlow: [
      { zh: 'FFmpeg 切片路由', en: 'FFmpeg Chunking' },
      { zh: 'faster-whisper 转写', en: 'faster-whisper' },
      { zh: '时间戳讲义归档', en: 'Transcript Export' },
    ],
    links: [],
    detailRows: [
      {
        label: { zh: '工程实现', en: 'Implementation' },
        value: {
          zh: 'Python 3 + faster-whisper (CTranslate2) + FFmpeg + Shell，支持 GPU/CPU 自动降级探测、关键字课程分流表与 JSONL 运行日志。',
          en: 'Python 3 + faster-whisper + FFmpeg + Shell with automatic GPU/CPU fallback detection, keyword course routing, and JSONL run logs.',
        },
      },
      {
        label: { zh: '归档说明', en: 'Archival Status' },
        value: {
          zh: '随着通义千问等现代会议速记工具普及，该本地离线批处理脚本已完成使命并归档，工作重心转向导出文本的知识库沉淀与 Agent 管理。',
          en: 'Formally archived after modern cloud meeting transcribers surpassed local batch runs; workflow shifted to vault archiving and agent curation.',
        },
      },
    ],
  },
  {
    id: 'linux-vps-infra',
    tier: 'tool',
    categories: ['linux'],
    title: {
      zh: 'Linux 工作站与 VPS 网络搭建 (工程积累)',
      en: 'Linux Workstation & VPS Network Infrastructure',
    },
    summary: {
      zh: '从零配置 Arch Linux 主力开发环境与 Debian 云端 VPS，打通 Cloudflare DNS/CDN 与 Let’s Encrypt TLS 证书自动化。',
      en: 'Self-built Arch Linux daily workstation and Debian cloud VPS wired with Cloudflare DNS/CDN and automated Let’s Encrypt TLS certificates.',
    },
    tags: ['Arch Linux', 'Debian', 'Cloudflare', 'SSL/TLS'],
    miniFlow: [
      { zh: 'Arch 主力工作站', en: 'Arch Workstation' },
      { zh: 'Cloudflare DNS/CDN', en: 'Cloudflare Edge' },
      { zh: 'TLS 证书自动续期', en: 'Auto TLS Renew' },
    ],
    links: [],
    detailRows: [
      {
        label: { zh: '基础设施架构', en: 'Infrastructure Stack' },
        value: {
          zh: '主力机采用 Arch Linux + Zen 内核 + Systemd 用户服务，云端运维 Debian VPS + UFW 防火墙 + Cloudflare + Let’s Encrypt 全链路加密。',
          en: 'Workstation running Arch Linux (Zen kernel, pacman/yay, systemd user services) paired with Debian VPS, UFW firewall, Cloudflare CDN, and Let’s Encrypt TLS.',
        },
      },
      {
        label: { zh: '人机协同演进', en: 'Agent-Assisted Evolution' },
        value: {
          zh: '从早期手工逐行调优演进为结合 AI Agent 自动生成配置、排查依赖冲突与编写验证巡检脚本的日常运维流程。',
          en: 'Evolved from manual CLI configuration into agent-assisted config generation, dependency diagnostics, and automated verification checks.',
        },
      },
    ],
  },
  {
    id: 'browser-privacy',
    tier: 'tool',
    categories: ['linux', 'web'],
    title: {
      zh: '浏览器反指纹与网络隐私防护套件',
      en: 'Browser Anti-Fingerprinting & Privacy Hardening Suite',
    },
    summary: {
      zh: '系统化加固浏览器隐私边界：封堵 WebRTC IP 泄漏、重写时区偏移并对 Canvas/WebGL 指纹注入微量扰动噪音。',
      en: 'Hardens browser privacy by blocking WebRTC IP leaks, spoofing timezone/geolocation offsets, and adding subtle noise to Canvas/WebGL fingerprints.',
    },
    tags: ['WebRTC', 'Canvas', 'Privacy', 'Profile Isolation'],
    miniFlow: [
      { zh: 'WebRTC 泄漏封堵', en: 'Block WebRTC' },
      { zh: '时区与定位重写', en: 'TZ / Geo Spoof' },
      { zh: 'Canvas 噪音隔离', en: 'Canvas Noise' },
    ],
    links: [],
    detailRows: [
      {
        label: { zh: '核心痛点与约束', en: 'Problem & Constraints' },
        value: {
          zh: '浏览器通过 JS、WebRTC、Canvas 与地理位置接口暴露指纹；方案在阻断跨站关联追踪的同时，确保不破坏现代 Web 应用的正常渲染与计算。',
          en: 'Browsers expose hardware/system traits via JS, WebRTC, and Canvas; hardening blocks cross-site correlation without breaking normal web app rendering.',
        },
      },
      {
        label: { zh: '演进方向', en: 'Roadmap' },
        value: {
          zh: '针对音频上下文与字体枚举等深层探测，配合 Firefox Profile Isolation 独立配置文件隔离进一步加固。',
          en: 'Paired with Firefox Profile Isolation and containerized profiles to counter deeper audio-context and font-enumeration probes.',
        },
      },
    ],
  },
  {
    id: 'writemap',
    tier: 'tool',
    categories: ['web', 'ai'],
    title: {
      zh: 'WriteMap (Visual Writing Coach)',
      en: 'WriteMap (Visual Writing Coach)',
    },
    summary: {
      zh: '英语议论文多维批改教练：基于结构化 Prompt 规则输出标准化 JSON 评分，以五维雷达图与结构树直观反馈写作短板。',
      en: 'Full-stack ESL essay coach using structured rubric prompts to render standardized JSON scores as 5-axis radar charts and discourse trees.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Prisma', 'Recharts'],
    miniFlow: [
      { zh: '议论文文本提交', en: 'Essay Input' },
      { zh: 'Rubric JSON 评分', en: 'Rubric JSON Eval' },
      { zh: '雷达图 & 结构树', en: 'Radar & Tree UI' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/WriteMap',
        kind: 'github',
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与实现', en: 'Problem & Stack' },
        value: {
          zh: '针对英语专业写作反馈周期长、缺乏量化维度的痛点，采用 Next.js App Router + TypeScript + Recharts + Prisma + SQLite，从词汇广度、语法多样性、连贯性与任务完成度输出可视化反馈。',
          en: 'Built with Next.js App Router, TypeScript, Recharts, Prisma, and SQLite to give ESL writers immediate multi-axis radar scoring on vocabulary, syntax, and coherence.',
        },
      },
      {
        label: { zh: '局限权衡', en: 'Trade-offs' },
        value: {
          zh: '当前聚焦单篇作文即时批改，后续规划加入历次写作纵向演进追踪与同义词替换库。',
          en: 'Currently evaluates single essays per pass; longitudinal progress tracking and synonym banks are planned.',
        },
      },
    ],
  },
  {
    id: 'gaokao',
    tier: 'tool',
    categories: ['data'],
    title: {
      zh: 'Gaokao 高考志愿填报数据系统',
      en: 'Gaokao College Admission Data Scraper',
    },
    summary: {
      zh: '爬取 gaokao.cn 接口并清洗各高校专业历年最低分、位次与招生配额，输出多维 CSV 便于志愿交叉对比。',
      en: 'Python scraper parsing gaokao.cn endpoints to clean historical university cutoff scores, percentile ranks, and quotas into structured CSVs.',
    },
    tags: ['Python', 'Requests', 'Pandas', 'CSV'],
    miniFlow: [
      { zh: '接口分页抓取', en: 'API Scraping' },
      { zh: 'Pandas 位次清洗', en: 'Pandas Cleaning' },
      { zh: '多维 CSV 对比', en: 'Multi-Dim CSV' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/Gaokao',
        kind: 'github',
      },
    ],
    detailRows: [
      {
        label: { zh: '实现与边界', en: 'Implementation & Scope' },
        value: {
          zh: 'Python + Requests + Pandas 清洗管线，建立位次换算与历年分数差比对逻辑；属静态单年度抓取脚本，上游接口调整时需人工维护解析字段。',
          en: 'Python + Requests + Pandas pipeline normalizing percentile ranks and cutoff differentials; static annual scraper requiring field updates if upstream APIs change.',
        },
      },
    ],
  },
  {
    id: 'freelance-design',
    tier: 'tool',
    categories: ['web'],
    title: {
      zh: '商业演示文稿排版外包',
      en: 'Freelance Information Design',
    },
    summary: {
      zh: '承接商业 PPT 信息降噪与网格排版外包设计，践行思源黑体与高密度视觉层级规范；并有校园即时跑腿兼职实践。',
      en: 'Freelance commercial slide-deck information design built on Source Han Sans grids and clear visual hierarchy, alongside campus errand work.',
    },
    tags: ['Information Design', 'Grid Typography', 'Slides'],
    miniFlow: [
      { zh: '业务文稿降噪', en: 'Content Denoise' },
      { zh: '网格视觉层级', en: 'Grid Hierarchy' },
      { zh: '商业 Deck 交付', en: 'Deck Delivery' },
    ],
    links: [],
    detailRows: [
      {
        label: { zh: '实践内容', en: 'Practice Summary' },
        value: {
          zh: '针对商业汇报文稿信息冗余痛点，遵循思源黑体排版规范与网格系统进行信息降噪重构，积累了早期产品表达与需求沟通经验。',
          en: 'Restructured cluttered commercial slide decks using Source Han Sans typography and modular grid hierarchies.',
        },
      },
    ],
  },
  {
    id: 'mc-community',
    tier: 'tool',
    categories: ['linux'],
    title: {
      zh: '百人 Minecraft 联机社区网络打通与社群运维',
      en: '100-Player Minecraft Server Network & Community Ops',
    },
    summary: {
      zh: '10 岁时自学宽带 PPPoE 拨号与路由器 NAT 端口映射解决零预算公网联机，并在论坛招募运维起 100+ 人活跃玩家社区。',
      en: 'At age 10, self-taught PPPoE broadband and router NAT port forwarding for zero-budget hosting, growing a 100+ active-player community.',
    },
    tags: ['PPPoE', 'NAT Port Forward', 'Community Ops'],
    miniFlow: [
      { zh: 'PPPoE 公网拨号', en: 'PPPoE Public IP' },
      { zh: '路由器 NAT 映射', en: 'Router NAT Forward' },
      { zh: '百人社区运维', en: '100+ Player Ops' },
    ],
    links: [],
    detailRows: [
      {
        label: { zh: '早期网络启蒙 (2014~2015)', en: 'Early Practice (2014–2015)' },
        value: {
          zh: '在没有云服务器预算的小学阶段，通过动态公网 IP 嗅探与光猫/路由器多端口映射打通联机网络，并在游戏论坛招募组织 100+ 人社区与节假日活动，奠定了计算机网络基础直觉。',
          en: 'Without cloud hosting budget, solved multiplayer connectivity via dynamic public IP routing and router NAT forwarding while moderating 100+ players and forum events.',
        },
      },
    ],
  },
  {
    id: 'qianwen-export-helper',
    tier: 'tool',
    categories: ['web'],
    title: {
      zh: '通义千问导出助手 (qianwen-export-helper)',
      en: 'Qianwen Export Helper',
    },
    summary: {
      zh: '面向通义千问音视频速读的油猴自动化脚本：拦截跳转实现 GM_download 静默下载，自动按文档标题重命名大音频并守卫三文件落盘。',
      en: 'Tampermonkey userscript for Tongyi Qianwen recordings: intercepts redirects via GM_download, renames audio to match document title, and guards 3-file completion.',
    },
    tags: ['JavaScript', 'Tampermonkey', 'GM_download', 'DOM Automation'],
    miniFlow: [
      { zh: '监听弹窗自动勾选', en: 'Modal Auto-Check' },
      { zh: '拦截跳转静默下载', en: 'GM_download Stream' },
      { zh: '同名重命名 & 守卫', en: 'Rename & 3-File Guard' },
    ],
    links: [
      {
        label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
        url: 'https://github.com/lyf266/qianwen-export-helper',
        kind: 'github',
      },
    ],
    detailRows: [
      {
        label: { zh: '核心痛点与实现', en: 'Problem & Implementation' },
        value: {
          zh: '解决导出弹窗重复点选、音频直链跳转中断大文件传输及 OSS 哈希乱码命名问题。纯原生 JS 监听 Hydrate 挂载自动配置三项格式，劫持 window.open 转交 GM_download，同名重命名并通过悬浮面板守卫原文、纪要与音频全量落盘。',
          en: 'Eliminates repetitive modal clicks, tab-redirect download failures, and UUID filenames. Pure JS watches hydration, routes window.open into GM_download streams, renames audio by title, and tracks 3-artifact completion in a floating guard.',
        },
      },
      {
        label: { zh: '局限权衡', en: 'Trade-offs' },
        value: {
          zh: '强依赖通义千问 Web 端 DOM 结构与 Tampermonkey API，上游页面改版时需同步调整选择器。',
          en: 'Coupled to Qianwen Web DOM selectors and Tampermonkey APIs; UI redesigns require selector updates.',
        },
      },
    ],
  },
];
