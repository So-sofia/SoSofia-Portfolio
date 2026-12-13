export interface AnnouncementLink {
  id: string;
  label: string;
  source: string;
  date: string;
  url: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  location: string;
  summary: string;
  highlights: string[];
  badgeColor: '#4072F4' | '#5E4AF4' | '#F66C78' | '#F7C644';
  iconType: 'rocket' | 'layers' | 'code' | 'compass';
  announcements: AnnouncementLink[];
}

export interface WorkItem {
  id: string;
  brandName: string;
  platform: string;
  handle: string;
  category: '设计系统' | '视频创作' | '图文专栏' | '开源项目';
  title: string;
  description: string;
  metrics: string;
  accentBg: '#5E4AF4' | '#4072F4' | '#F66C78' | '#F7C644';
  illustrationType: 'studio' | 'venture' | 'bilibili' | 'xiaohongshu';
  accountUrl: string;
  actionLabel: string;
}

export interface SocialChannel {
  id: string;
  name: string;
  handle: string;
  followers: string;
  description: string;
  url: string;
  color: '#4072F4' | '#F66C78' | '#5E4AF4' | '#F7C644';
  platformKey: 'bilibili' | 'xiaohongshu' | 'github' | 'youtube' | 'zhihu';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  illustrationType: 'web' | 'uiux' | 'product' | 'research' | 'motion';
}

export interface ProfileData {
  name: string;
  avatarUrl: string;
  brandTitle: string;
  roleTitle: string;
  city: string;
  heroBio: string;
  email: string;
  phoneOrWechat: string;
  aboutHeadline: string;
  aboutHighlight: string;
  aboutBio: string;
  yearsExp: string;
  yearsDesc: string;
  projectsCount: string;
  projectsDesc: string;
  education: {
    school: string;
    degree: string;
    period: string;
  }[];
  skills: string[];
  services: ServiceItem[];
  experiences: ExperienceItem[];
  works: WorkItem[];
  socialChannels: SocialChannel[];
}

export const DEFAULT_PROFILE_DATA: ProfileData = {
  name: '索菲亚',
  avatarUrl:
    'https://core-normal.traeapi.us/api/ide/v1/text_to_image?prompt=flat%20design%20illustration%20of%20a%20young%20woman%20with%20long%20wavy%20dark%20hair%2C%20friendly%20expression%2C%20wearing%20a%20red%20crew%20neck%20shirt%2C%20solid%20yellow%20background%2C%20bold%20outlines%2C%20neo-brutalism%20style&image_size=square_hd',
  brandTitle: 'SofiaStudio',
  roleTitle: '项目经理 & AI 探索者',
  city: '上海',
  heroBio:
    '专注于项目全过程咨询与运行，AI结合行业落地实操。从业八年+，主导超过三百个项目采购流程。同时在全网分享职场新人进阶、效率工具与个人成长。',
  email: 'sofia.studio@outlook.com',
  phoneOrWechat: '微信号：Sofia_Design',
  aboutHeadline: '谁在打造这些',
  aboutHighlight: '高效的运行体系？',
  aboutBio:
    '我坚信高效的项目运行既需要严密的流程管控，也需要前瞻的技术赋能。从 0 到 1 构建项目咨询体系，到 AI 工具深度集成，我致力于将复杂的采购流程转化为标准化的数字资产。',
  yearsExp: '8+ 年项目全过程咨询与运行经验',
  yearsDesc: '深耕项目管理、咨询服务与采购流程管控，擅长将 AI 技术与传统行业深度结合，实现业务增效。',
  projectsCount: '300+ 主导完成的项目采购流程',
  projectsDesc: '覆盖多行业大型采购与咨询项目，主导全生命周期管理，确保项目合规高效落地。',
  education: [
    {
      school: '同济大学 · 设计创意学院',
      degree: '交互设计与数字媒体 · 硕士',
      period: '2017 - 2020',
    },
    {
      school: '浙江大学 · 计算机与工业设计双学位',
      degree: '数字媒体技术 · 本科',
      period: '2013 - 2017',
    },
  ],
  skills: [
    '项目全生命周期管理与咨询',
    '政府与企业采购流程管控',
    'AI 工具辅助业务提效实操',
    '数字化招投标系统设计与运行',
    '职场进阶与团队成长辅导',
    '效率工具集成与自动化工作流',
  ],
  services: [
    {
      id: 'srv-consulting',
      title: '项目全过程咨询与运行管控',
      description: '主导项目立项、执行、监控至收尾的全生命周期，确保项目目标的精准达成。',
      illustrationType: 'web',
    },
    {
      id: 'srv-procurement',
      title: '数字化采购与招投标体系建设',
      description: '设计并优化企业级招投标流程，通过数字化手段实现合规性与效率的双重提升。',
      illustrationType: 'uiux',
    },
    {
      id: 'srv-ai-solution',
      title: 'AI 行业落地与提效方案部署',
      description: '结合生成式 AI 技术，为传统业务流程设计自动化提效工具与智能化解决方案。',
      illustrationType: 'product',
    },
    {
      id: 'srv-mentoring',
      title: '职场新人进阶与成长培训',
      description: '分享八年从业实战经验，助力职场新人快速建立专业壁垒与通用管理能力。',
      illustrationType: 'research',
    },
    {
      id: 'srv-efficiency',
      title: '效率工具集成与知识库构建',
      description: '搭建高度自动化的团队协作环境，通过工具链整合实现组织知识的沉淀与复用。',
      illustrationType: 'motion',
    },
  ],
  experiences: [
    {
      id: 'exp-1',
      period: '2024.01 - 至今',
      company: '星云数字咨询团队 / CloudNebula',
      role: '高级项目经理 & AI 业务负责人',
      location: '上海',
      summary:
        '主导新一代政企项目咨询平台与招投标自动化系统升级，推动 AI 代理（AI Agents）在采购审批流程中的深度集成，显著提升项目周转效率。',
      highlights: [
        '重构项目咨询核心工作流，审批流程节点缩短 42%',
        '建立覆盖 300+ 项目的合规性管理与数据回溯标准规范',
      ],
      badgeColor: '#4072F4',
      iconType: 'rocket',
      announcements: [
        {
          id: 'ann-1',
          label: 'AI 辅助招投标合规性检查技术白皮书（业务参考依据）',
          source: 'cloud.nebula',
          date: '2024.12',
          url: 'https://react.dev/blog/2024/12/05/react-19',
        },
        {
          id: 'ann-2',
          label: '项目管理自动化工作流最佳实践指南',
          source: 'pmp.org',
          date: '2024.11',
          url: 'https://vite.dev/blog/announcing-vite6',
        },
        {
          id: 'ann-3',
          label: '2025 全过程工程咨询数字化转型行业研究报告',
          source: 'consulting.cn',
          date: '2025.01',
          url: 'https://tailwindcss.com/blog/tailwindcss-v4',
        },
      ],
    },
    {
      id: 'exp-2',
      period: '2022.03 - 2023.12',
      company: '智绘协同 / PixelFlow SaaS',
      role: '设计系统与协作体验主设计师',
      location: '上海',
      summary:
        '负责多端在线协作白板与组件工作台的产品设计，深度对齐现代设计工具的变量规范与实时协同机制，助力企业客户采纳率翻倍。',
      highlights: [
        '主导企业级 Design Tokens 自动化同步工具上线',
        '重构任务看板与实时批注体系，客户续费率提升至 94%',
      ],
      badgeColor: '#5E4AF4',
      iconType: 'layers',
      announcements: [
        {
          id: 'ann-4',
          label: 'Figma Config 2024 官方产品更新汇总公告（变量与 Dev Mode 协同参考）',
          source: 'figma.com',
          date: '2024.06',
          url: 'https://www.figma.com/blog/config-2024-recap/',
        },
        {
          id: 'ann-5',
          label: 'Ant Design 5.0 正式发布官方公告（企业级组件库主题架构参考）',
          source: 'ant.design',
          date: '2022.11',
          url: 'https://ant.design/docs/blog/ant-design-5-cn',
        },
      ],
    },
    {
      id: 'exp-3',
      period: '2020.06 - 2022.02',
      company: '极光效率实验室 / Aurora Lab',
      role: '产品设计师（Web & 桌面端）',
      location: '杭州',
      summary:
        '参与跨平台研发项目管理工具从 0 到 1 的孵化与迭代，负责键盘优先工作流、全栈应用路由与发布日志系统设计。',
      highlights: [
        '设计快捷键驱动的极速任务创建与筛选交互',
        '沉淀 40+ 篇真实项目复盘文章与设计工程规范',
      ],
      badgeColor: '#4072F4',
      iconType: 'code',
      announcements: [
        {
          id: 'ann-6',
          label: 'Next.js 15 正式发布官方公告（全栈架构与服务端渲染演进）',
          source: 'nextjs.org',
          date: '2024.10',
          url: 'https://nextjs.org/blog/next-15',
        },
        {
          id: 'ann-7',
          label: 'Linear 官方产品更新日志 Changelog（敏捷协作交互标杆）',
          source: 'linear.app',
          date: '持续更新',
          url: 'https://linear.app/changelog',
        },
      ],
    },
  ],
  works: [
    {
      id: 'work-1',
      brandName: 'Bilibili · 哔哩哔哩',
      platform: '项目管理实战专栏',
      handle: '@索菲亚SofiaStudio',
      category: '视频创作',
      title: '主导超过三百个项目采购流程实操复盘',
      description:
        '围绕「项目全过程咨询、招投标避坑指南与 AI 业务提效」持续输出深度长视频，单期最高播放 28W+，为数万名 PM 提供实战参考。',
      metrics: '4.8W 关注 · 62 支深度长视频',
      accentBg: '#5E4AF4',
      illustrationType: 'bilibili',
      accountUrl: 'https://space.bilibili.com',
      actionLabel: '前往 B 站个人主页',
    },
    {
      id: 'work-2',
      brandName: '小红书 · REDnote',
      platform: '职场进阶与效率工具账号',
      handle: '@索菲亚的设计手记',
      category: '图文专栏',
      title: '职场新人进阶、效率工具与个人成长心得',
      description:
        '每周分享可直接复用的项目经理效率模板、AI 结合行业落地实操案例以及设计师/PM 必备开源效率工具清单，累计获赞与收藏 12W+。',
      metrics: '3.2W 粉丝 · 12W+ 赞藏',
      accentBg: '#F66C78',
      illustrationType: 'xiaohongshu',
      accountUrl: 'https://www.xiaohongshu.com',
      actionLabel: '打开小红书主页',
    },
    {
      id: 'work-3',
      brandName: 'GitHub · Open Source',
      platform: '项目经理效率工具仓库',
      handle: 'github.com/sofia-studio',
      category: '开源项目',
      title: 'PM-Efficiency-Tools · 全过程咨询管理模板集',
      description:
        '一套基于 Notion 与 AI 的项目全过程管理模板，内置合规检查、自动化进度跟踪与风险预警模块，助力团队实现数字化转型。',
      metrics: '2.4K Stars · MIT 开源协议',
      accentBg: '#4072F4',
      illustrationType: 'studio',
      accountUrl: 'https://github.com',
      actionLabel: '查看 GitHub 仓库',
    },
    {
      id: 'work-4',
      brandName: '知乎专栏 & YouTube',
      platform: 'AI+项目管理实操频道',
      handle: 'SofiaStudio Notes',
      category: '设计系统',
      title: 'AI+项目管理：行业落地实操数字化转型手册',
      description:
        '系统梳理全过程咨询数字化转型方案、AI 代理在招投标中的应用场景与自动化审批流设计，为传统产研团队提供真实可落地的参考手册。',
      metrics: '80+ 篇万字长文 · 双语更新',
      accentBg: '#F7C644',
      illustrationType: 'venture',
      accountUrl: 'https://zhuanlan.zhihu.com',
      actionLabel: '阅读专栏全文',
    },
  ],
  socialChannels: [
    {
      id: 'sc-bilibili',
      name: '哔哩哔哩 Bilibili',
      handle: '@索菲亚SofiaStudio',
      followers: '4.8W 粉丝',
      description: '项目全过程咨询 & AI 提效视频教程',
      url: 'https://space.bilibili.com',
      color: '#4072F4',
      platformKey: 'bilibili',
    },
    {
      id: 'sc-xhs',
      name: '小红书 RED',
      handle: '@索菲亚的工作手记',
      followers: '3.2W 粉丝',
      description: '职场进阶心得 & 效率工具测评',
      url: 'https://www.xiaohongshu.com',
      color: '#F66C78',
      platformKey: 'xiaohongshu',
    },
    {
      id: 'sc-github',
      name: 'GitHub',
      handle: '@sofia-studio',
      followers: '2.4K Stars',
      description: '项目经理效率工具与自动化模板',
      url: 'https://github.com',
      color: '#5E4AF4',
      platformKey: 'github',
    },
    {
      id: 'sc-youtube',
      name: 'YouTube',
      handle: '@SofiaStudioDesign',
      followers: '1.6W 订阅',
      description: 'AI for Project Management Build Logs',
      url: 'https://www.youtube.com',
      color: '#F66C78',
      platformKey: 'youtube',
    },
    {
      id: 'sc-zhihu',
      name: '知乎专栏',
      handle: '设计工程化手记',
      followers: '1.9W 关注',
      description: '系统化长文与项目复盘归档',
      url: 'https://zhuanlan.zhihu.com',
      color: '#4072F4',
      platformKey: 'zhihu',
    },
  ],
};
