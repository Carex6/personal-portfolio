/**
 * Interactive Craft Lab（可交互设计实验室）配置与数据
 * - 架构预留扩展槽位：在 `labExperiments` 中追加新实验对象并在 CraftLab.jsx 中挂载即可。
 */

export const labUi = {
  kicker: { zh: 'Interactive Craft Lab', en: 'Interactive Craft Lab' },
  title: { zh: 'AI 交互状态机实验室', en: 'AI Interaction Craft Lab' },
  subtitle: {
    zh: '设计工程师的价值不只是静态稿——在这里可以直接体验我为复杂 AI 产品设计的全链路状态机、流式防抖、引用溯源与可恢复交互。',
    en: 'Beyond static mocks: interact directly with the production state machine, streaming ergonomics, citation grounding, and recovery patterns I engineer for AI products.',
  },
  extensibleSlotLabel: { zh: '+ 后续实验预留槽位', en: '+ Slot for Next Experiment' },
  canvasBadge: { zh: 'Live Interactive Canvas', en: 'Live Interactive Canvas' },
  inspectorBadge: { zh: 'State Machine & UX Inspector', en: 'State Machine & UX Inspector' },
  promptLabel: { zh: 'USER PROMPT', en: 'USER PROMPT' },
  runBtn: { zh: '运行 / 重播', en: 'Run / Replay' },
  stopBtn: { zh: '停止生成', en: 'Stop' },
  continueBtn: { zh: '继续生成', en: 'Continue' },
  restartBtn: { zh: '重新生成', en: 'Restart' },
  retryBtn: { zh: '一键重试恢复', en: 'Retry Recovery' },
  acceptBtn: { zh: '采纳方案', en: 'Accept' },
  acceptedBtn: { zh: '已采纳 ✓', en: 'Accepted ✓' },
  copyBtn: { zh: '复制输出', en: 'Copy Output' },
  copiedToast: { zh: '已复制 AI 沙盒输出内容', en: 'Copied sandbox response' },
  acceptedToast: { zh: '已标记采纳该交互方案', en: 'Response marked as accepted' },
  reasoningLabel: { zh: '思考过程 (Reasoning Trace)', en: 'Reasoning Trace' },
  reasoningDoneLabel: { zh: '已完成思考与检索', en: 'Reasoning complete' },
  toolLabel: { zh: '工具调用 (Tool Execution)', en: 'Tool Execution' },
  citationsTitle: { zh: '引用溯源依据 (点击正文角标高亮对应证据)', en: 'Source Grounding (Click inline citations to inspect)' },
  confidenceLabel: { zh: '置信度', en: 'Confidence' },
  interruptedBanner: {
    zh: '生成已由用户中断 — 已保留全部前序思考与部分输出，可随时继续或调整条件。',
    en: 'Generation paused by user — prior reasoning and partial output preserved safely.',
  },
  errorTitle: {
    zh: '上游检索超时，未丢失当前上下文',
    en: 'Upstream retrieval timed out — context preserved',
  },
  errorDesc: {
    zh: '检测到工具响应超过预设阈值。为避免界面卡死，状态机已自动降级为可恢复错误态，点击下方按钮将切换至本地缓存兜底继续完成回答。',
    en: 'Tool execution exceeded threshold. The FSM transitioned to a recoverable error state; retrying engages local fallback context cleanly.',
  },
  telemetry: {
    state: { zh: '当前状态', en: 'Current State' },
    ttft: { zh: '首字延迟 TTFT', en: 'Simulated TTFT' },
    speed: { zh: '流式速率', en: 'Stream Speed' },
    tokens: { zh: '已输出字符', en: 'Chars Streamed' },
  },
  controls: {
    title: { zh: '交互参数与故障注入', en: 'UX Tuning & Fault Injection' },
    ttftLabel: { zh: '模拟首字思考延迟 (TTFT)', en: 'Simulated TTFT Delay' },
    speedLabel: { zh: 'Token 流式输出速率', en: 'Streaming Rate' },
    autoCollapseLabel: { zh: '生成完成后自动折叠思考链（减少视觉噪音）', en: 'Auto-collapse reasoning trace on completion' },
    simulateInterruptBtn: { zh: '模拟中途打断', en: 'Simulate Interrupt' },
    simulateTimeoutBtn: { zh: '模拟超时异常', en: 'Simulate Timeout' },
  },
  rationaleHeading: { zh: '当前状态的 UX 设计意图', en: 'UX Design Rationale for Active State' },
  focusMetricHeading: { zh: '核心体验指标：', en: 'Key UX Metric: ' },
  stateLabels: {
    idle: 'Idle',
    reasoning: 'Reasoning',
    tooling: 'Tooling',
    streaming: 'Streaming',
    complete: 'Complete',
    interrupted: 'Interrupted',
    error: 'Error',
  },
};

export const labExperiments = [
  {
    id: 'ai-state-machine',
    index: '01',
    name: { zh: 'AI 交互状态机沙盒', en: 'AI Interaction State Machine' },
    tag: { zh: 'Flagship Demo', en: 'Flagship Demo' },
  },
];

export const aiScenarios = [
  {
    id: 'design-review',
    label: { zh: '场景 01 · 设计评审 Agent（思考链 + 溯源）', en: '01 · Design Review Agent (Trace + Citations)' },
    prompt: {
      zh: '审查新版结算抽屉的交互结构，指出可能导致移动端误触或认知过载的风险点。',
      en: 'Audit the new checkout drawer UX for mobile mis-tap risks and cognitive overload.',
    },
    reasoningSteps: [
      {
        text: {
          zh: '解析移动端拇指热区范围与抽屉底部主操作间距（当前仅 8px）。',
          en: 'Measuring bottom-sheet thumb reachability and CTA spacing (currently 8px).',
        },
        duration: '240ms',
      },
      {
        text: {
          zh: '检索近 30 天移动端交易撤回埋点与无障碍点击热区标准。',
          en: 'Querying 30-day mobile cancellation telemetry and WCAG tap-target specs.',
        },
        duration: '310ms',
      },
      {
        text: {
          zh: '交叉比对历史版本 A/B 测试结果，生成可落地的 Token 与布局修正建议。',
          en: 'Cross-referencing A/B test lift data to formulate token & spacing fixes.',
        },
        duration: '210ms',
      },
    ],
    toolCall: {
      name: 'query_ux_telemetry("checkout_drawer_v3")',
      summary: {
        zh: '命中 3 条组件规范与埋点证据 · 耗时 320ms',
        en: 'Matched 3 component & telemetry sources · 320ms',
      },
    },
    segments: [
      {
        text: {
          zh: '已完成结构扫描，发现 2 个高优先级体验阻塞点：\n\n1. **主次按钮间距过窄引发误触**：当前「确认支付」与「取消订单」之间仅保留 8px 间距且视觉权重接近，导致移动端误触撤回率偏高 ',
          en: 'Scan complete. Identified 2 high-priority UX friction points:\n\n1. **Tight Action Spacing Risks Mis-taps**: Only 8px separates "Confirm" and "Cancel" with similar visual contrast, driving accidental mobile cancellations ',
        },
        citationId: null,
      },
      { text: { zh: '[1]', en: '[1]' }, citationId: 1 },
      {
        text: {
          zh: '。\n2. **费用明细折叠策略不合理**：税费与优惠券抵扣默认折叠在二级面板中，用户在确认前需要额外两次点击才能核对最终金额 ',
          en: '.\n2. **Hidden Fee Breakdown**: Tax and discount lines are collapsed by default, forcing two extra taps before price verification ',
        },
        citationId: null,
      },
      { text: { zh: '[2]', en: '[2]' }, citationId: 2 },
      {
        text: {
          zh: '。\n\n**推荐工程级改动**：将底部操作区垂直间距提升至 `--space-4 (16px)` 并将次级取消降级为幽灵文字链；同时在确认按钮上方常驻单行总价拆解条，预计可降低误操作率约 45% ',
          en: '.\n\n**Recommended Fix**: Increase action gap to `--space-4 (16px)`, demote Cancel to a text link, and pin a 1-line price summary above the primary CTA — projected to cut mis-taps by ~45% ',
        },
        citationId: null,
      },
      { text: { zh: '[3]', en: '[3]' }, citationId: 3 },
      { text: { zh: '。', en: '.' }, citationId: null },
    ],
    citations: [
      {
        id: 1,
        source: 'Telemetry · Mobile Funnel Q4',
        confidence: '96%',
        excerpt: {
          zh: '390px 宽度设备上，紧邻主按钮 8px 内的次按钮误触占比达 18.4%，建议触控隔离间距 >= 16px。',
          en: 'On 390px screens, secondary buttons within 8px of primary CTAs account for 18.4% of accidental taps; >=16px isolation recommended.',
        },
      },
      {
        id: 2,
        source: 'Usability Session #14 · User Quote',
        confidence: '92%',
        excerpt: {
          zh: '12 名测试用户中有 9 名在点击「支付」前反复展开费用弹窗确认是否已扣减优惠券。',
          en: '9 of 12 test participants reopened the collapsed fee drawer to verify coupon deduction right before paying.',
        },
      },
      {
        id: 3,
        source: 'Design System · ActionBar Spec v2.4',
        confidence: '99%',
        excerpt: {
          zh: '高风险不可逆操作区必须区分 Fill 与 Ghost 层级，并保留单行关键摘要防止确认盲区。',
          en: 'High-stakes drawers must pair one filled CTA with a ghost link and keep a pinned 1-line summary.',
        },
      },
    ],
  },
  {
    id: 'token-migration',
    label: { zh: '场景 02 · Token 迁移助手（工具执行 + 采纳）', en: '02 · Token Migration Copilot (Tools + Diff)' },
    prompt: {
      zh: '把旧版卡片组件的硬编码深色色值自动映射为最新语义化 Design Token。',
      en: 'Map legacy hardcoded dark-mode hex colors in Card components to semantic Design Tokens.',
    },
    reasoningSteps: [
      {
        text: {
          zh: '扫描 Card.module.css 中的 6 个硬编码 hex / rgba 颜色值。',
          en: 'Scanning 6 hardcoded hex/rgba color literals in Card.module.css.',
        },
        duration: '190ms',
      },
      {
        text: {
          zh: '匹配语义 Token 词典中的 Surface Elevation 与 Border 层级规则。',
          en: 'Matching surface elevation and border contrast rules in the semantic dictionary.',
        },
        duration: '260ms',
      },
    ],
    toolCall: {
      name: 'map_semantic_tokens("Card.module.css", { mode: "dark" })',
      summary: {
        zh: '已生成 3 组零视觉偏差 Token Diff · 耗时 280ms',
        en: 'Generated 3 zero-drift token diffs · 280ms',
      },
    },
    segments: [
      {
        text: {
          zh: '已完成语义化映射，替换后深色对比度完全一致且自动兼容亮色主题 ',
          en: 'Semantic mapping ready. Contrast stays identical in dark mode while unlocking automatic light-mode support ',
        },
        citationId: null,
      },
      { text: { zh: '[1]', en: '[1]' }, citationId: 1 },
      {
        text: {
          zh: '：\n\n• `background: #0d111d` → `var(--surface-elevated-1)`\n• `border: 1px solid rgba(255,255,255,0.08)` → `1px solid var(--border-subtle)`\n• `color: #9ba6bd` → `var(--text-muted)` ',
          en: ':\n\n• `background: #0d111d` → `var(--surface-elevated-1)`\n• `border: 1px solid rgba(255,255,255,0.08)` → `1px solid var(--border-subtle)`\n• `color: #9ba6bd` → `var(--text-muted)` ',
        },
        citationId: null,
      },
      { text: { zh: '[2]', en: '[2]' }, citationId: 2 },
      {
        text: {
          zh: '\n\n点击下方「采纳方案」即可将映射结果写入 PR 变更清单。',
          en: '\n\nClick "Accept" below to stage these token mappings into the PR checklist.',
        },
        citationId: null,
      },
    ],
    citations: [
      {
        id: 1,
        source: 'Tokens v3 · Surface Elevation Map',
        confidence: '99%',
        excerpt: {
          zh: '--surface-elevated-1 在深色模式下解析为 #0d111d（对比度 Delta-E < 0.3），可直接无损替换。',
          en: '--surface-elevated-1 resolves to #0d111d in dark theme (Delta-E < 0.3), allowing lossless migration.',
        },
      },
      {
        id: 2,
        source: 'WCAG AA · Contrast Audit',
        confidence: '95%',
        excerpt: {
          zh: '--text-muted 在 --surface-elevated-1 背景上实测对比度为 6.4:1，满足 AA 级正文阅读标准。',
          en: '--text-muted on --surface-elevated-1 achieves 6.4:1 contrast, passing WCAG AA.',
        },
      },
    ],
  },
  {
    id: 'fallback-recovery',
    label: { zh: '场景 03 · 弱网降级演练（超时与无损恢复）', en: '03 · Timeout & Graceful Recovery' },
    autoTriggerTimeoutOnce: true,
    prompt: {
      zh: '拉取线上实时埋点并生成过去 7 天新用户漏斗流失诊断报告。',
      en: 'Fetch live analytics and diagnose 7-day onboarding funnel drop-off.',
    },
    reasoningSteps: [
      {
        text: {
          zh: '解析时间窗口（最近 7 天）与新用户首次激活关键节点。',
          en: 'Parsing 7-day window and first-activation funnel checkpoints.',
        },
        duration: '220ms',
      },
      {
        text: {
          zh: '尝试连接远程实时埋点仓库，若超时则切换本地最新离线快照兜底。',
          en: 'Querying live warehouse with graceful fallback to verified local snapshot.',
        },
        duration: '340ms',
      },
    ],
    toolCall: {
      name: 'fetch_funnel_snapshot("onboarding_7d", { fallback: "local_cache" })',
      summary: {
        zh: '已切换本地安全快照恢复上下文 · 耗时 290ms',
        en: 'Recovered cleanly via verified local snapshot · 290ms',
      },
    },
    segments: [
      {
        text: {
          zh: '已通过本地离线快照无损恢复分析，未丢失任何前置上下文 ',
          en: 'Recovered cleanly from local snapshot with zero lost prompt context ',
        },
        citationId: null,
      },
      { text: { zh: '[1]', en: '[1]' }, citationId: 1 },
      {
        text: {
          zh: '：\n\n• 最大流失点出现在「第 2 步授权引导」：**34% 用户因权限说明过长而直接退出**。\n• **建议优化**：把整屏法律条款拆成场景触发式微文案，先展示体验价值再请求权限 ',
          en: ':\n\n• Largest drop-off occurs at **Step 2 Permission Gate (34% exit)** due to dense upfront copy.\n• **Recommended Fix**: Defer full terms into progressive disclosure and show immediate preview value before requesting access ',
        },
        citationId: null,
      },
      { text: { zh: '[2]', en: '[2]' }, citationId: 2 },
      { text: { zh: '。', en: '.' }, citationId: null },
    ],
    citations: [
      {
        id: 1,
        source: 'Resilience Pattern · Cached Fallback',
        confidence: '97%',
        excerpt: {
          zh: '当远程工具调用超时时，保留用户 Prompt 与已完成的思考链并明确提示离线快照来源，可将重试放弃率降低 58%。',
          en: 'Preserving user prompt & reasoning trace on timeout while disclosing fallback snapshot cuts retry abandonment by 58%.',
        },
      },
      {
        id: 2,
        source: 'Funnel Snapshot · 2h Ago',
        confidence: '91%',
        excerpt: {
          zh: 'Step 1 完成率 88% → Step 2 授权页跌至 54%，平均停留 6.2 秒后跳出。',
          en: 'Step 1 completion 88% drops to 54% at Step 2 permission modal after 6.2s median dwell.',
        },
      },
    ],
  },
];

export const stateRationales = {
  idle: {
    title: { zh: '待命态 (Idle) — 清晰的入口与零噪音', en: 'Idle — Clear affordance, zero visual clutter' },
    rationale: {
      zh: '在等待用户触发前保持界面克制，仅通过预设业务场景提示 AI 能力边界，避免「空白输入框不知从何问起」的冷启动门槛。',
      en: 'Avoids cold-start paralysis by pairing a calm canvas with concrete domain scenarios that telegraph exact AI capabilities.',
    },
    metricFocus: { zh: '首次交互启动时间 < 3s', en: 'Time-to-First-Prompt < 3s' },
  },
  reasoning: {
    title: { zh: '思考态 (Reasoning) — 用过程透明化消除等待焦虑', en: 'Reasoning — Turning opaque latency into trust' },
    rationale: {
      zh: '当首字延迟 TTFT 超过 800ms 时，单纯的旋转 Loading 会让用户怀疑卡死并反复点击重试。分步暴露当前正在分析的维度，可把感知等待时间缩短约 40%。',
      en: 'Past 800ms TTFT, bare spinners trigger double-clicks. Streaming structured thinking checkpoints cuts perceived latency by ~40%.',
    },
    metricFocus: { zh: '感知延迟与焦虑抑制', en: 'Perceived Latency Reduction' },
  },
  tooling: {
    title: { zh: '工具调用态 (Tooling) — 展示真实数据源头', en: 'Tool Execution — Grounding actions in real data' },
    rationale: {
      zh: '明确展示正在调用的外部工具名与检索动作，向用户传达「回答基于真实工程/埋点数据而非幻觉」，为后续信任采纳奠定基础。',
      en: 'Surfacing active tool invocations signals that outputs are grounded in live telemetry and specs rather than hallucinated guesses.',
    },
    metricFocus: { zh: '结果可信度感知', en: 'Perceived Grounding Trust' },
  },
  streaming: {
    title: { zh: '流式生成态 (Streaming) — 防抖排版与随时可控', en: 'Streaming — Layout stability & user control' },
    rationale: {
      zh: '流式逐字输出不仅降低首字等待，更关键的是必须配套随时可触发的「Stop 停止按钮」和稳定容器高度，防止长文本跳动造成阅读迷失。',
      en: 'Token streaming must pair with an unmistakable Stop control and stable container geometry so text never jumps under the reader’s eyes.',
    },
    metricFocus: { zh: '阅读流畅度 & 可控感', en: 'Reading Ergonomics & Agency' },
  },
  complete: {
    title: { zh: '完成态 (Complete) — 溯源核对与工作流闭环', en: 'Complete — Verifiable citations & next actions' },
    rationale: {
      zh: '生成完成不是终点：自动折叠冗余思考链、保留可点击的角标溯源 [1][2]，并提供「采纳 / 复制 / 重试」直接把 AI 输出接入实际工作流。',
      en: 'Completion auto-folds noisy traces, highlights clickable [1][2] evidence citations, and surfaces Accept / Copy actions to close the workflow loop.',
    },
    metricFocus: { zh: '一次采纳率与核对耗时', en: 'Acceptance Rate & Verification Speed' },
  },
  interrupted: {
    title: { zh: '中断态 (Interrupted) — 绝不丢失已生成上下文', en: 'Interrupted — Lossless pause & steering' },
    rationale: {
      zh: '用户点击 Stop 往往是因为方向偏了或已看到想要的结论。必须完整保留已输出内容，并提供「从断点继续」或「重新生成」的无损分支。',
      en: 'Users hit Stop when they see enough or want to steer. Partial outputs stay intact with one-click Continue or Restart recovery.',
    },
    metricFocus: { zh: '纠偏成本与上下文保留', en: 'Steering Cost & Context Retention' },
  },
  error: {
    title: { zh: '异常恢复态 (Error) — 冷静兜底与一键恢复', en: 'Recoverable Error — Graceful degradation' },
    rationale: {
      zh: '遇到工具超时或弱网时，绝不清空用户输入或只抛冷冰冰的 500 报错；应保留前序思考记录，清晰告知降级策略并提供单步一键重试。',
      en: 'Timeouts never wipe user prompts or show raw stack errors; prior reasoning stays visible alongside a calm, one-click fallback retry.',
    },
    metricFocus: { zh: '异常后留存与重试成功率', en: 'Post-Error Recovery Rate' },
  },
};
