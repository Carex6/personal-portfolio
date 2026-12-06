/**
 * 精选项目与全屏案例详情抽屉数据配置
 * - 替换真实项目时：修改 title / type / summary / metrics / overview / challenge / solutionSteps / engineeringNote / outcome。
 * - 如需展示真实截图：将图片放入 public/images/ 下，并在对应项目或步骤中填写 coverImage / image（例如 `${import.meta.env.BASE_URL}images/work-01.png`）。
 * - 如需开启或关闭 NDA 密码保护：设置 `isProtected: true/false` 并修改 `ndaPassword`。
 */

export const projectsUi = {
  kicker: { zh: 'Selected Work', en: 'Selected Work' },
  title: { zh: '精选项目', en: 'Selected Work' },
  subtitle: {
    zh: '向下滚动鼠标即可横向浏览全部项目，点击任意激活卡片可展开完整案例研究与数据复盘。',
    en: 'Scroll vertically to glide through selected projects horizontally. Click the active card to open the full case study drawer.',
  },
  scrollHint: { zh: '上下滚动横向切换', en: 'Scroll to glide horizontally' },
  prevBtn: { zh: 'Prev', en: 'Prev' },
  nextBtn: { zh: 'Next', en: 'Next' },
  viewCase: { zh: '查看完整案例', en: 'Open Case Study' },
  protectedTag: { zh: 'NDA 案例', en: 'NDA Protected' },
  unlockedTag: { zh: '已解锁', en: 'Unlocked' },
  drawer: {
    closeLabel: { zh: '关闭案例抽屉', en: 'Close case study' },
    roleLabel: { zh: '担任角色', en: 'Role' },
    timelineLabel: { zh: '项目周期', en: 'Timeline' },
    toolsLabel: { zh: '核心工具栈', en: 'Stack & Tools' },
    prototypeCta: { zh: '前往交互原型实验', en: 'Open Interactive Prototype' },
    copyLinkCta: { zh: '复制项目标题', en: 'Copy Case Title' },
    copiedTitle: { zh: '已复制案例名称：', en: 'Copied case title: ' },
    overviewTitle: { zh: '项目背景与摘要', en: 'Overview & Context' },
    challengeTitle: { zh: '核心痛点与设计挑战', en: 'Problem & Constraints' },
    solutionTitle: { zh: '关键架构与解决方案', en: 'Architecture & Solution' },
    engineeringTitle: { zh: '设计工程与 AI 落地细节', en: 'Design Engineering & AI Workflow' },
    outcomeTitle: { zh: '项目结果与复盘', en: 'Outcome & Reflection' },
    prevProject: { zh: '上一个项目', en: 'Previous Case' },
    nextProject: { zh: '下一个项目', en: 'Next Case' },
    visualPlaceholder: { zh: '高保真界面视觉槽位 · 支持替换为真实产品截图', en: 'Visual Frame · Ready for high-res product screenshot' },
    nda: {
      badge: { zh: '受 NDA 保密协议保护 · 完整详情需密码访问', en: 'NDA Protected · Full breakdown requires access key' },
      title: { zh: '该商业项目已展示公开摘要与脱敏指标', en: 'Public summary & metrics shown above' },
      desc: {
        zh: '架构细节、内部 Token 流转图与完整验收复盘已开启访问保护。面试官可使用投递简历上的访问密码解锁，或直接点击下方预览按钮体验。',
        en: 'Internal architecture diagrams and full handoff details are password-gated. Use the passcode from my PDF resume, or click the demo button below to preview.',
      },
      inputPlaceholder: { zh: '输入访问密码（示例：demo2026）', en: 'Enter passcode (demo: demo2026)' },
      unlockBtn: { zh: '解锁完整案例', en: 'Unlock Case Study' },
      demoFillBtn: { zh: '预览模式：一键填入 demo2026 解锁', en: 'Preview Mode: Unlock with demo2026' },
      wrongCode: { zh: '密码不正确，请输入 demo2026 体验', en: 'Incorrect passcode — try demo2026 for preview' },
      unlockSuccess: { zh: '已解锁完整案例详情', en: 'Case study unlocked' },
    },
  },
};

export const projects = [
  {
    id: 'ai-workspace',
    index: '01',
    title: { zh: 'AI Workspace Dashboard', en: 'AI Workspace Dashboard' },
    type: { zh: 'AI SaaS / Design Engineering', en: 'AI SaaS / Design Engineering' },
    summary: {
      zh: '面向企业产研团队的 AI 协作工作台，重构多步推理透明度、流式输出交互与人机协同采纳流。',
      en: 'An enterprise AI workspace engineered for product teams, unifying transparent reasoning traces, streaming ergonomics, and human-in-the-loop review.',
    },
    imageClass: 'projectVisualOne',
    coverImage: null,
    isProtected: false,
    role: { zh: 'Lead Product Designer & Design Engineer', en: 'Lead Product Designer & Design Engineer' },
    timeline: { zh: '2025 · 4 个月', en: '2025 · 4 Months' },
    tools: ['Figma Variables', 'React 19', 'Streaming FSM', 'Design Tokens'],
    prototypeUrl: '#lab',
    metrics: [
      { value: '-42%', label: { zh: '复杂任务平均决策耗时', en: 'Avg. Task Decision Time' } },
      { value: '+31%', label: { zh: 'AI 生成结果一次采纳率', en: 'First-Pass Acceptance Rate' } },
      { value: '98%', label: { zh: '前端组件与设计走查还原度', en: 'UI Engineering Fidelity' } },
    ],
    overview: {
      zh: '团队原有的 AI 助手只是一个线性对话框，面对多文档检索与长链路分析时，用户不知道模型正在查什么、为什么慢，也无法在不丢失上下文的情况下中途纠偏。我主导了整个工作台的信息架构重构，并用代码原型直接验证流式状态机交互。',
      en: 'The legacy AI assistant relied on a bare chat thread. During multi-source analysis, users could not see what the model was inspecting, why latency spiked, or how to steer outputs mid-flight. I led the end-to-end UX architecture and validated the streaming state machine in React.',
    },
    challenge: {
      zh: '核心矛盾在于「模型推理的不确定性」与「企业工作流对确定性的要求」之间的冲突：超过 1.2 秒的首字等待会引发反复点击重试；同时，长段落流式输出容易造成页面抖动与阅读疲劳。',
      en: 'The core tension lay between non-deterministic model latency and enterprise workflow rigor: TTFT delays over 1.2s triggered redundant retries, while raw token streaming caused layout shifts and reading fatigue.',
    },
    solutionSteps: [
      {
        tag: '01 · Transparency',
        title: { zh: '三段式可折叠思考与工具遥测流', en: 'Collapsible Reasoning & Tool Telemetry' },
        desc: {
          zh: '把黑盒等待拆解为「检索源 → 推理步骤 → 工具执行」实时状态条，完成生成后支持自动折叠，既消解等待焦虑又保持阅读主视觉安静。',
          en: 'Turned opaque waiting into a live trace of retrieval, reasoning steps, and tool calls that auto-collapses on completion to keep the answer canvas calm.',
        },
        image: null,
      },
      {
        tag: '02 · Trust & Grounding',
        title: { zh: '内联角标溯源与双栏证据抽屉', en: 'Inline Citation Grounding & Evidence Tray' },
        desc: {
          zh: '所有关键结论绑定可点击角标 [1][2]，点击即在下方证据托盘高亮原始依据与置信度，省去用户来回切窗口核对的成本。',
          en: 'Bound key claims to interactive [1][2] citations that highlight exact source snippets and confidence scores on click, eliminating manual tab switching.',
        },
        image: null,
      },
      {
        tag: '03 · Interruptibility',
        title: { zh: '无损打断、局部重试与结构化采纳', en: 'Lossless Interrupt & Structured Adoption' },
        desc: {
          zh: '支持在流式输出任意时刻点击停止并保留已生成上下文，提供「继续」「换维度重试」「一键采纳进文档」三种轻量动作。',
          en: 'Enabled mid-stream pause while preserving partial context, paired with instant Continue, Retry, and one-click Apply actions.',
        },
        image: null,
      },
    ],
    engineeringNote: {
      zh: '我直接用 React 编写了完整的 AI 交互状态机原型（可在下方「AI 交互实验室」实时体验同款状态机），将 idle / reasoning / tooling / streaming / interrupted / error 七种状态与动效时间曲线直接交付给前端团队，省去了 60% 的文档沟通成本。',
      en: 'I built the working React FSM prototype myself (live in the Craft Lab section below), handing off exact state transitions (idle / reasoning / tooling / streaming / interrupted / error) and motion timings directly to engineering, cutting spec handoff overhead by ~60%.',
    },
    outcome: {
      zh: '新版工作台上线后 6 周内覆盖全部 14 个产品小组，AI 建议一次采纳率提升 31%，用户因焦虑重复发送请求的比例下降 64%。',
      en: 'Adopted by all 14 internal product pods within 6 weeks of launch, lifting first-pass AI adoption by 31% and cutting redundant retry requests by 64%.',
    },
  },
  {
    id: 'finance-mobile',
    index: '02',
    title: { zh: 'Fintech Mobile Experience', en: 'Fintech Mobile Experience' },
    type: { zh: 'Mobile App / UX Strategy', en: 'Mobile App / UX Strategy' },
    summary: {
      zh: '重构多币种资产总览、大额交易二次确认与风险分层提示，在不打扰常规操作的前提下筑牢资金安全防线。',
      en: 'Redesigned multi-currency portfolio overview and tiered risk confirmation flows to cut cognitive friction while safeguarding high-stakes transfers.',
    },
    imageClass: 'projectVisualTwo',
    coverImage: null,
    isProtected: false,
    role: { zh: 'Senior Product Designer', en: 'Senior Product Designer' },
    timeline: { zh: '2024 · 3 个月', en: '2024 · 3 Months' },
    tools: ['Figma', 'Interactive Motion', 'User Testing', 'Accessibility'],
    prototypeUrl: null,
    metrics: [
      { value: '+24%', label: { zh: '首屏关键路径转化率', en: 'Core Flow Conversion' } },
      { value: '-53%', label: { zh: '交易误操作撤回率', en: 'Mis-tap & Cancel Rate' } },
      { value: '4.9★', label: { zh: '版本迭代后用户满意度', en: 'Post-Release CSAT' } },
    ],
    overview: {
      zh: '旧版金融 App 把行情波动、资产净值、营销弹窗和风控警告堆在同一个滚动首屏中，导致新用户看不懂资产结构，老用户在高频转账时又被过度弹窗打断。',
      en: 'The prior mobile experience stacked market tickers, net worth cards, promos, and compliance alerts in one noisy feed—overwhelming new users while slowing down power traders.',
    },
    challenge: {
      zh: '金融产品需要在「操作流畅度」与「合规风险感知」之间取得微妙平衡：提示太弱容易误转，提示太重则让每笔日常转账都像填表。',
      en: 'Financial UX demands balancing effortless daily transfers with unmistakable risk signals: subtle warnings get ignored, while heavy modals degrade trust and speed.',
    },
    solutionSteps: [
      {
        tag: '01 · Hierarchy',
        title: { zh: '基于任务频次重构首页视觉权重', en: 'Frequency-Driven Visual Hierarchy' },
        desc: {
          zh: '将资产可用余额与净收益解耦，建立冷静的深色数字排版规范，让用户在 2 秒内定位可支配资金与当日波动归因。',
          en: 'Separated spendable balance from total yield attribution with calm tabular typography so users parse portfolio health in under 2 seconds.',
        },
        image: null,
      },
      {
        tag: '02 · Tiered Friction',
        title: { zh: '三级动态风险阻力模型', en: 'Dynamic 3-Tier Friction Model' },
        desc: {
          zh: '按金额阈值与收款人历史信誉自动匹配确认形式：常规熟人小额快捷确认，首次大额转账触发滑动确认 + 风险要点摘要卡片。',
          en: 'Matched confirmation weight to risk score: instant pass for trusted small transfers, and slide-to-confirm with contextual risk digest for unfamiliar high-value wires.',
        },
        image: null,
      },
    ],
    engineeringNote: {
      zh: '制定了完整的数据脱敏显示模式、数字等宽对齐规范（tabular-nums）与触觉反馈节奏表，联合客户端工程师通过微交互走查将转账手势误触率降低一半以上。',
      en: 'Delivered tabular-numeric formatting specs, privacy blur tokens, and haptic timing curves alongside iOS/Android engineers to halve mis-tap cancellations.',
    },
    outcome: {
      zh: '核心转账流程平均完成时长从 38 秒缩短至 21 秒，风控二次确认页的有效阅读率提升至 87%。',
      en: 'Reduced median transfer completion time from 38s to 21s while raising meaningful risk-digest engagement to 87%.',
    },
  },
  {
    id: 'design-system',
    index: '03',
    title: { zh: 'Enterprise Design System', en: 'Enterprise Design System' },
    type: { zh: 'Design System / Design Ops', en: 'Design System / Design Ops' },
    summary: {
      zh: '构建跨 5 条业务线的深浅双主题 Design Token 体系与无障碍组件库，打通 Figma 到 React 代码仓库的自动化同步。',
      en: 'Architected a dual-theme semantic token architecture and accessible React component system serving 5 product lines with automated Figma-to-code sync.',
    },
    imageClass: 'projectVisualThree',
    coverImage: null,
    isProtected: true,
    ndaPassword: 'demo2026',
    role: { zh: 'Design System Lead & Design Engineer', en: 'Design System Lead & Design Engineer' },
    timeline: { zh: '2024 · 6 个月', en: '2024 · 6 Months' },
    tools: ['Figma Variables', 'Style Dictionary', 'React + CSS Tokens', 'Storybook'],
    prototypeUrl: null,
    metrics: [
      { value: '68+', label: { zh: '生产级原子与复合组件', en: 'Production Components' } },
      { value: '3.2x', label: { zh: '新页面研发交付提速', en: 'UI Delivery Velocity' } },
      { value: '-75%', label: { zh: '跨端样式回归 Bug 率', en: 'Visual Regression Bugs' } },
    ],
    overview: {
      zh: '多业务线并进导致前端仓库中存在 4 套不兼容的灰色阶与按钮状态，深色模式更是完全靠临时覆盖 CSS 实现。我主导设计并落地了三层语义化 Token 架构与自动化同步流水线。（完整内部架构细节已启用 NDA 示例门控，可输入 demo2026 解锁查看）',
      en: 'Rapid growth across five product lines left four incompatible gray scales and brittle dark-mode overrides. I led a three-tier semantic token architecture and automated CI pipeline. (Deep-dive specs are NDA-gated as a demo — unlock with demo2026.)',
    },
    challenge: {
      zh: '既不能推翻现有业务页面重写导致上线停滞，又要解决「设计稿改色值 → 研发手动抄写 → 两端不同步」的长期割裂问题。',
      en: 'We needed zero-downtime adoption across legacy pages while eliminating manual hex-copying drift between Figma and React repositories.',
    },
    solutionSteps: [
      {
        tag: '01 · Token Pipeline',
        title: { zh: '基础色板 → 语义别名 → 组件 Token 三层架构', en: '3-Tier Semantic Token Architecture' },
        desc: {
          zh: '以表面层级（Surface Elevation）和状态语义重构全部变量，一套组件代码无需额外覆写即可原生支持高对比度深色模式。',
          en: 'Modeled tokens around surface elevation and interaction states so every component adapts seamlessly across dark and light modes with zero overrides.',
        },
        image: null,
      },
      {
        tag: '02 · Code Sync',
        title: { zh: 'Figma Webhook 自动提 PR 同步 CSS 变量', en: 'Automated Figma-to-GitHub Token PRs' },
        desc: {
          zh: '设计师在 Figma 发布变量变更后，自动经 Style Dictionary 编译为 CSS Custom Properties 与 TS 类型定义，提交至研发仓库审核合并。',
          en: 'Figma variable releases automatically compile via Style Dictionary into CSS custom properties and TypeScript definitions via GitHub Pull Requests.',
        },
        image: null,
      },
    ],
    engineeringNote: {
      zh: '亲自参与编写了 Style Dictionary 转换脚本与核心交互组件（Dialog / Drawer / Combobox）的键盘焦点管理与 ARIA 无障碍规范，在 Storybook 中建立视觉基线测试。',
      en: 'Authored the Style Dictionary transform pipeline and keyboard/ARIA focus primitives for core overlays in React, backed by Storybook visual regression checks.',
    },
    outcome: {
      zh: '上线半年内 5 条产线全部接入统一 Token 规范，常规需求前端 UI 开发时间缩减为原来的 1/3，设计走查一次通过率从 58% 跃升至 96%。',
      en: 'Adopted across all 5 product lines in 6 months, cutting routine UI build time by >65% and raising first-pass design QA approval from 58% to 96%.',
    },
  },
];
