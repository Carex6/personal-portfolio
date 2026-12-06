/**
 * 个人资料与全站双语文案配置（修改这里即可替换你的真实姓名、联系方式、履历和优势）
 * 将你的 PDF 简历放入 public/resume.pdf 即可让顶栏「下载 PDF」按钮生效。
 */

export const siteMeta = {
  brand: 'Portfolio',
  title: {
    zh: 'Design Engineer · AI 驱动 UI/UX 设计师作品集',
    en: 'Design Engineer · AI-Driven UI/UX Portfolio',
  },
  footerLabel: {
    zh: 'Design Engineer & AI-Driven UI/UX Portfolio',
    en: 'Design Engineer & AI-Driven UI/UX Portfolio',
  },
  copyright: '© 2026',
};

export const navItems = [
  { href: '#about', label: { zh: '经历', en: 'About' } },
  { href: '#projects', label: { zh: '项目', en: 'Work' } },
  { href: '#lab', label: { zh: '实验室', en: 'Lab' } },
  { href: '#strengths', label: { zh: '优势', en: 'Capabilities' } },
  { href: '#contact', label: { zh: '联系', en: 'Contact' } },
];

export const headerUi = {
  navAriaLabel: { zh: '主导航', en: 'Primary navigation' },
  mobileNavAriaLabel: { zh: '移动端导航菜单', en: 'Mobile navigation' },
  homeAriaLabel: { zh: '返回首页', en: 'Back to top' },
  downloadPdf: { zh: '下载 PDF', en: 'Resume PDF' },
  downloadPdfMobile: { zh: '下载 PDF 简历', en: 'Download Resume PDF' },
  downloadPdfAria: { zh: '下载 PDF 简历', en: 'Download PDF Resume' },
  contact: { zh: '联系我', en: 'Contact' },
  langSwitchAria: { zh: '切换为英文', en: 'Switch to Chinese' },
  toggleMenuOpen: { zh: '打开导航菜单', en: 'Open navigation menu' },
  toggleMenuClose: { zh: '关闭导航菜单', en: 'Close navigation menu' },
};

export const statusBadge = {
  available: true,
  text: {
    zh: '求职中 · Design Engineer / 高级 UI/UX · 上海 / Remote',
    en: 'Open to Roles · Design Engineer / Senior UI/UX · Shanghai / Remote',
  },
};

export const heroData = {
  eyebrow: {
    zh: 'Design Engineer · AI-Driven Product Experience',
    en: 'Design Engineer · AI-Driven Product Experience',
  },
  title: {
    zh: 'Designing & shipping calm, intelligent interfaces.',
    en: 'Designing & shipping calm, intelligent interfaces.',
  },
  lead: {
    zh: '我是一名专注于 AI 产品体验与设计工程的 UI/UX 设计师，擅长将复杂信息架构压缩为克制清晰的系统，并用代码与 AI 工作流直接把高保真交互落到生产级体验。',
    en: 'I am a UI/UX & Design Engineer crafting calm, legible systems for complex AI and B2B products — bridging product strategy, interaction craft, and production-grade frontend prototypes.',
  },
  primaryCta: { zh: '查看精选项目', en: 'Selected Work' },
  secondaryCta: { zh: '体验 AI 交互实验室', en: 'Try AI Craft Lab' },
  metaAriaLabel: { zh: '核心领域摘要', en: 'Core focus areas' },
  pillars: [
    'AI Product UX',
    'Design Engineering',
    'Design Systems',
    'Interactive Prototyping',
  ],
};

export const contactInfo = {
  email: 'hello@example.com',
  wechat: 'Designer_WeChat_ID',
  portfolioUrl: 'https://github.com/Carex6',
  portfolioLabel: { zh: 'GitHub / 代码与作品', en: 'GitHub / Code & Work' },
  resumeFile: 'resume.pdf',
  resumeDownloadName: 'Design-Engineer-Resume.pdf',
};

export const aboutData = {
  kicker: { zh: 'Profile', en: 'Profile' },
  title: {
    zh: '从信息架构到代码原型，让设计意图 1:1 真实落地。',
    en: 'From information architecture to working code — shipping intent with zero translation loss.',
  },
  bio: {
    zh: '你可以在这里补充你的真实背景：服务过的业务域、主导过的 AI 与 B 端产品形态、如何在日常工作中使用 Figma + React / AI 辅助构建可测试的高保真原型，以及推动产研落地的核心方法。',
    en: 'Replace this bio with your real background: industries served, core AI/SaaS product surfaces owned, how you pair Figma systems with React & AI-assisted prototyping, and the measurable outcomes you delivered.',
  },
  portraitAria: { zh: '个人形象占位区', en: 'Designer portrait panel' },
  portraitStatus: {
    zh: '可入职 / 接受核心产研团队机会',
    en: 'Available for product & design eng roles',
  },
  portraitRole: {
    zh: 'Design Engineer · UI/UX',
    en: 'Design Engineer · UI/UX',
  },
  contactAria: { zh: '快捷联系方式', en: 'Quick contact actions' },
  emailLabel: { zh: '点击复制邮箱', en: 'Copy Email' },
  wechatLabel: { zh: '微信', en: 'WeChat' },
  copyHint: { zh: '点击复制', en: 'Copy' },
  copiedEmail: { zh: '已复制邮箱：', en: 'Email copied: ' },
  copiedWechat: { zh: '已复制微信号：', en: 'WeChat ID copied: ' },
  timelineAria: { zh: '工作与履历时间轴', en: 'Experience timeline' },
};

export const experiences = [
  {
    period: '2023 - Now',
    title: {
      zh: 'Senior Product Designer / Design Engineer',
      en: 'Senior Product Designer / Design Engineer',
    },
    place: {
      zh: 'AI & SaaS Product Studio',
      en: 'AI & SaaS Product Studio',
    },
    detail: {
      zh: '主导企业级 AI 工作台与数据产品体验，用 React + LLM 工具链直接搭建可交互原型并参与前端设计走查与 Token 落地。',
      en: 'Led UX architecture and production design tokens for AI workspace & data products, building interactive React prototypes to validate streaming & multi-step workflows.',
    },
  },
  {
    period: '2020 - 2023',
    title: {
      zh: 'Product Designer',
      en: 'Product Designer',
    },
    place: {
      zh: 'Growth & Fintech Consumer Apps',
      en: 'Growth & Fintech Consumer Apps',
    },
    detail: {
      zh: '负责移动端核心交易、资产总览与增长漏斗重构，建立跨端组件规范并显著缩短关键路径完成耗时。',
      en: 'Redesigned core mobile asset overview and transaction flows, establishing cross-platform component specs and lifting critical task completion.',
    },
  },
  {
    period: '2016 - 2020',
    title: {
      zh: 'Visual / Interaction Designer',
      en: 'Visual / Interaction Designer',
    },
    place: {
      zh: 'Design Foundation',
      en: 'Design Foundation',
    },
    detail: {
      zh: '打磨视觉叙事、微交互动效与多端栅格规范，为复杂系统的设计工程化打下基础。',
      en: 'Built visual language, motion timing specs, and responsive layout foundations across web and mobile products.',
    },
  },
];

export const strengthsSection = {
  kicker: { zh: 'Capabilities', en: 'Capabilities' },
  title: { zh: '核心竞争力', en: 'Core Capabilities' },
  subtitle: {
    zh: '将复杂系统的抽象力、AI 交互范式设计与前端工程化交付整合在同一工作流中。',
    en: 'Combining complex-system clarity, AI interaction patterns, and frontend engineering craft in one loop.',
  },
};

export const strengths = [
  {
    title: { zh: '复杂系统信息抽象', en: 'Complex Systems Clarity' },
    text: {
      zh: '把高密度业务规则与多角色诉求压缩为秩序清晰、低认知负担的信息架构。',
      en: 'Distilling dense workflows and multi-role requirements into calm, legible information architecture.',
    },
  },
  {
    title: { zh: 'AI 交互范式与原型', en: 'AI UX & Code Prototyping' },
    text: {
      zh: '擅长设计流式生成、思考链透明化、引用溯源与人机协同中断/纠错体验，并用代码直出可测原型。',
      en: 'Designing streaming, reasoning traces, citation grounding, and interruptible human-in-the-loop flows directly in code.',
    },
  },
  {
    title: { zh: 'Design Token 与工程还原', en: 'Tokenized Design Systems' },
    text: {
      zh: '通过语义化 Token、状态机规范与组件走查机制，将研发设计还原损耗降到最低。',
      en: 'Bridging Figma variables and CSS/React tokens with explicit state specs so shipped UI matches design intent 1:1.',
    },
  },
  {
    title: { zh: 'AI 赋能端到端提效', en: 'AI-Assisted End-to-End Delivery' },
    text: {
      zh: '将 AI 工具深度融入调研归纳、交互探索、代码组件验证与多端适配，显著压缩从创意到上线周期。',
      en: 'Using AI workflows across synthesis, interaction exploration, and component engineering to ship polished products faster.',
    },
  },
];

export const contactSection = {
  kicker: { zh: 'Contact', en: 'Contact' },
  title: {
    zh: '让我们把下一个复杂产品，做得清晰又可落地。',
    en: 'Let’s design and ship your next complex product with clarity.',
  },
  subtitle: {
    zh: '欢迎联系交流 Design Engineer、AI 产品体验或高级 UI/UX 职位机会。',
    en: 'Open for Design Engineer, AI Product UX, and Senior UI/UX conversations.',
  },
  copyEmailBtn: { zh: '复制邮箱', en: 'Copy Email' },
  copyWechatBtn: { zh: '复制微信号', en: 'Copy WeChat' },
  sendEmailBtn: { zh: '直接发邮件', en: 'Send Email' },
  backToTopBtn: { zh: '回到顶部', en: 'Back to Top' },
};
