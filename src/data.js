import { videoWorks } from './videoWorks'

export const profile = {
  name: '贾新鑫',
  nickname: '☆→葬爱の小鑫←☆',
  identity: ['AI视觉创作者', '新媒体运营', '文旅内容策划'],
  statement: '穿越2008的互联网浪漫，加载2026年的未来幻想。',
  positioning: '探索文化内容与AI视觉表达的数字创作者',
  level: 'Lv.24 创意探索者',
  status: '正在创造中...',
}

export const assets = {
  profileAvatar: '/media/profile/xin-avatar.jpg',
  xinExeProfile: '/media/profile/xin-exe-companion-transparent.png',
  xinExeCharacter: '/media/profile/xin-exe-companion-transparent.png',
}

export const profileEducation = [
  { period: '2025.09—至今', school: '北京体育大学', program: '体育人文社会学 · 硕士' },
  { period: '2026.03—2026.07', school: '中国传媒大学', program: '短视频与数字文化传播微专业' },
  { period: '2021.09—2025.06', school: '山西大学', program: '旅游管理 · 本科' },
]

export const profileExperiences = [
  {
    period: '2026.08—2026.12',
    icon: '💡',
    title: '北京与爱为舞',
    starred: true,
    keywords: '品牌公关部 · 新媒体运营实习',
    detail: '围绕爱学 APP 推广需求，审核筛选 300+ 个已提报的 KOC 候选账号；独立完成 9 条 AIGC 视频的选题、脚本、画面生成与剪辑，参与社媒图文制作和跨部门沟通。',
    diaryId: 'log-07',
  },
  {
    period: '2026.07—2026.08',
    icon: '🎬',
    title: '兆易创新、大信校招宣传片导演组',
    keywords: '提词器操作与现场协作',
    detail: '参与兆易创新、大信会计事务所校招宣传片拍摄，承担提词器操作及现场协作等工作。',
    diaryId: 'log-06',
  },
  {
    period: '2026.06—2026.08',
    icon: '🌍',
    title: '中国国家地理',
    starred: true,
    keywords: '新媒体运营实习',
    detail: '参与文创账号选题、笔记制作与日常维护，个人发布 40+ 篇小红书笔记；策划并出镜完成 10 场文创直播，单场最高观看人数 4,000+。',
    diaryId: 'log-04',
  },
  {
    period: '2025.04—2025.06',
    icon: '🏮',
    title: '山西知行融创旅游有限公司',
    keywords: '文化资源调研',
    detail: '参与山西省旅游资源普查，开展实地调查和文化资源信息采集，完成 209 份旅游资源点线上资料的撰写与整理。',
    diaryId: 'log-02',
  },
  {
    period: '2022.09—2025.06',
    icon: '⛰',
    title: '山西省文旅厅游客问卷调研',
    keywords: '问卷调查与资料整理',
    detail: '参与山西省文旅厅游客问卷调查、游客需求信息整理和调研结果汇总，项目累计回收 2,000+ 份有效问卷。',
    diaryId: 'log-01',
  },
]

export const profileSkills = [
  { name: '创意能力', score: 4.5, code: 'CREATIVITY' },
  { name: '执行能力', score: 4.5, code: 'EXECUTION' },
  { name: '协作能力', score: 4, code: 'COLLABORATION' },
  { name: '分析能力', score: 4, code: 'ANALYSIS' },
  { name: '表达能力', score: 4, code: 'EXPRESSION' },
  { name: '学习能力', score: 4, code: 'LEARNING' },
]

export const profileTools = [
  { label: 'AI协作', items: ['ChatGPT', 'WorkBuddy'] },
  { label: '设计与排版', items: ['可画（Canva）', '美图秀秀', 'Figma', 'Photoshop（PS）'] },
  { label: '视频制作', items: ['剪映', 'LibTV'] },
]

export const navItems = [
  { id: 'home', label: '主页', emoji: '🏠' },
  { id: 'profile', label: '个人档', emoji: '⭐' },
  { id: 'diary', label: '日志', emoji: '📖' },
  { id: 'moments', label: '说说', emoji: '💬' },
  { id: 'albums', label: '相册', emoji: '📷' },
  { id: 'guestbook', label: '留言板', emoji: '💌' },
  { id: 'music', label: '音乐', emoji: '🎵' },
  { id: 'game', label: '小游戏', emoji: '🎮', action: 'game' },
]

export const stats = [
  ['3344521', '访问量'],
  ['188', '今日访客'],
  ['999+', '点赞'],
]

export { statusData, statusData as moments } from './statusData'

export const diaries = [
  {
    id: 'log-07',
    number: 'LOG 01',
    icon: '💡',
    title: '北京与爱为舞 · 新媒体运营实习',
    type: '品牌公关部 · 新媒体运营实习',
    organization: '北京与爱为舞',
    period: '2026.08—2026.12',
    lead: '在北京与爱为舞实习期间，我围绕 AI 学习智能体「爱学 APP」的推广，参与小红书 KOC 筛选、AIGC 视频制作、社媒图文制作和线下产品介绍。',
    paragraphs: [],
    sections: [
      {
        title: 'KOC 筛选与图文制作',
        paragraphs: [
          '累计审核筛选 300+ 个已提报的候选账号，结合内容垂直度、受众年龄、互动表现和过往推荐内容，判断账号与产品的匹配程度。同时整理 AI 行业观点与产品用户反馈，制作小红书笔记及反馈图文，参与 APP 展示页面的需求沟通和视觉调整。',
        ],
      },
      {
        title: 'AIGC 视频制作',
        paragraphs: [
          '独立完成选题策划、脚本撰写、画面生成和后期剪辑，累计制作 9 条视频。期间参与公司与央视《典籍里的中国》焕新季合作项目，结合节目主题与播出节点制作配套视频。',
        ],
      },
      {
        title: '线下产品介绍',
        paragraphs: [
          '我还参与了上地科创街区 AI 展会，在现场向观众介绍爱学 APP 和 AI 渐进式对话系统，参与面对面的产品讲解与交流。',
        ],
      },
    ],
    media: [],
    featuredWorks: [
      {
        title: '从夯到拉排名',
        description: '《从夯到拉排名》结合网络热梗，用排名形式组织内容，尝试更贴近社交平台的表达。',
        ...videoWorks.ranking,
        alt: '《从夯到拉排名》视频',
      },
      {
        title: '耆英会',
        description: '《耆英会》尝试将历史题材与近现代元素结合，探索跨时代的内容表达。',
        ...videoWorks.qiying,
        alt: '《耆英会》视频',
      },
      {
        title: '海国图志',
        description: '《海国图志》尝试用代码制作动画，把编程引入视频创作流程。',
        ...videoWorks.haiguo,
        alt: '《海国图志》视频',
      },
    ],
    skills: ['新媒体运营', 'AIGC 视频制作', 'KOC 筛选', '产品讲解'],
  },
  {
    id: 'log-06',
    number: 'LOG 02',
    icon: '🎬',
    title: '兆易创新、大信校招宣传片导演组',
    type: '提词器操作与现场协作',
    organization: '兆易创新 / 大信会计事务所校招宣传片',
    period: '2026.07—2026.08',
    lead: '我参与了兆易创新和大信会计事务所的校招宣传片拍摄，在导演组承担提词器操作和现场辅助工作。',
    paragraphs: [
      '在兆易创新项目中，我负责操作提词器，并参与补妆、协助佩戴麦克风、配合出镜人员对词等工作，根据现场安排完成拍摄前准备。在大信项目中，我也承担了提词器操作，跟随出镜人员的表达节奏调整滚动速度。',
      '这些工作需要留意出镜人员的状态、台词和现场进度，及时配合拍摄安排，也让我接触到了商业宣传片的实际制作现场。',
    ],
    media: [{ type: 'image', src: '/media/diary/log-06-director-set.jpg', alt: '企业宣传片导演组拍摄现场' }],
    skills: ['提词器操作', '导演组协作', '拍摄执行'],
  },
  {
    id: 'log-04',
    number: 'LOG 03',
    icon: '🌍',
    title: '中国国家地理 · 小红书与文创直播运营',
    type: '新媒体运营实习',
    organization: '中国国家地理',
    period: '2026.06—2026.08',
    lead: '在中国国家地理实习期间，我参与文创产品的新媒体运营，主要工作是小红书内容制作和文创直播。',
    paragraphs: [],
    sections: [
      {
        title: '小红书运营',
        paragraphs: [
          '我参与账号选题策划、素材整理、笔记优化与日常维护，个人累计发布 40+ 篇笔记，内容涉及文创产品、活动及展览。制作过程中，也尝试使用 AI 辅助文案创作与图片处理。',
          '实习期间，账号粉丝由约 500 人增至约 1,100 人，增幅约 120%。',
        ],
      },
      {
        title: '文创直播',
        paragraphs: [
          '我策划并出镜完成了 10 场文创直播，参与直播流程和产品讲解脚本的优化，负责现场商品介绍与互动，单场最高观看人数达到 4,000+。',
          '同样一件文创产品，写成笔记时需要组织信息和图片，拿到直播间里则要考虑讲解顺序、表达节奏和观众反应。这段实习让我在两种内容场景中都积累了实际经验。',
        ],
      },
    ],
    media: [
      { type: 'image', src: '/media/diary/log-04-xiaohongshu.jpg', alt: '中国国家地理小红书内容截图' },
      { type: 'image', src: '/media/diary/log-04-live.jpg', alt: '中国国家地理直播现场截图' },
    ],
    skills: ['新媒体运营', '直播表达', '内容策划', 'AI辅助创作'],
  },
  {
    id: 'log-05',
    number: 'LOG 04',
    icon: '🎬',
    title: '中传微专业 · AIGC 短片《戒不掉》',
    type: '短视频与数字文化传播微专业 · 脚本创作',
    organization: '中国传媒大学',
    period: '2026.05',
    lead: '在中国传媒大学短视频与数字文化传播微专业学习期间，我与小组同学共同完成了 AIGC 创意短片《戒不掉》，主要负责脚本创作。',
    paragraphs: [
      '短片以职场压力、生活内耗与亲情疏离为背景，通过「时间循环与亲情救赎」的故事设定，讲述一个人在重复的生活中重新看见身边重要之人的过程。',
      '团队将脚本进一步转化为 AIGC 画面与成片，尝试用生成式影像呈现故事中的场景和情绪。这是我早期参与完整 AIGC 短片创作的一次实践。',
    ],
    media: [{ ...videoWorks.cucFilm, alt: 'AIGC创意短片《戒不掉》' }],
    skills: ['脚本创作', '短视频策划', 'AIGC 短片协作', '团队协作'],
  },
  {
    id: 'log-02',
    number: 'LOG 05',
    icon: '🏔',
    title: '山西知行融创 · 文化资源调研',
    type: '文化内容策划',
    organization: '山西知行融创旅游有限公司',
    period: '2025.04—2025.06',
    lead: '在山西知行融创旅游有限公司工作期间，我参与山西省旅游资源普查，开展实地调查、文化资源信息采集和线上资料整理。',
    paragraphs: [
      '外业调查涉及沁县、文水、岚县等地区，覆盖 3 县 53 村、1,000+ 个旅游资源点。我参与现场资料收集，梳理资源信息，并完成了 209 份旅游资源点线上资料的撰写与整理。',
      '这段工作让我接触到文化资源从现场调查到资料建档的过程。实地看到的建筑、村落和地方文化，需要经过核对与整理，才能成为后续项目可以使用的信息。',
    ],
    media: [{ type: 'image', src: '/media/diary/log-02-shanxi-resource.jpg', alt: '山西旅游资源普查现场' }],
    skills: ['文旅资源调研', '文化资源整理', '资料建档'],
  },
  {
    id: 'log-01',
    number: 'LOG 06',
    icon: '🏛',
    title: '山西省文旅厅 · 游客问卷调研',
    type: '文旅用户研究项目',
    organization: '山西省文旅厅游客调研项目',
    period: '2022.09—2025.06',
    lead: '本科期间，我参与山西省文旅厅的游客问卷调研，开展游客问卷调查、游客需求信息整理和调研结果汇总。',
    paragraphs: [
      '在调研中，我参与协调多地问卷调查，收集游客反馈，并将调查信息整理为可供汇总和分析的资料。项目累计回收 2,000+ 份有效问卷，为了解游客需求及文旅项目优化提供数据支持。',
      '这段经历让我较早接触到一线调查工作，也让我在之后做内容时，更习惯先了解受众关注什么、需要什么。',
    ],
    media: [{ type: 'image', src: '/media/diary/log-01-research.jpg', alt: '游客问卷调研现场' }],
    skills: ['问卷调研', '数据整理', '用户需求分析'],
  },
  {
    id: 'log-03',
    number: 'LOG 07',
    icon: '🤖',
    title: '文工智联 · 传统文化纹样与文创产品开发',
    type: '项目负责人',
    organization: '',
    period: '2023.09—2024.10',
    lead: '「文工智联」围绕山西传统文化资源，探索 AIGC 纹样设计与文创产品开发。',
    paragraphs: [
      '作为项目负责人，我负责项目策划、视觉方案设计和成果展示。从山西古建筑、剪纸等传统文化资源中提取视觉元素，运用 AI 生成纹样，再将纹样应用于定制化雕刻文创产品开发。',
      '项目推进中，我参与对接非遗传承人、文创及雕刻企业、旅游景区和文旅局等相关方，围绕文化资源、设计方案和产品制作开展沟通与协调。',
      '从文化元素整理、视觉方案到产品呈现，这次实践让我参与了一项创意逐步落地的过程。',
    ],
    achievement: '中国国际大学生创新大赛国家级银奖',
    media: [{ ...videoWorks.cultureProject, alt: 'AI文化创新项目视频' }],
    skills: ['项目策划', '文化纹样设计', '文创产品开发', '资源协调'],
  },
  {
    id: 'log-08',
    number: 'LOG 08',
    icon: '🧭',
    title: 'TripJ 旅友局 · 多人旅行协作网站',
    type: '个人项目 · Vibe Coding',
    organization: '',
    period: '',
    lead: '我用 AI 协作开发了「旅友局」，希望让一起出游的人更方便地商量行程。',
    paragraphs: [
      '旅伴可以在同一个房间里提出预算、作息和想去的地方，由 AI 助手 Trip J 整理需求并生成可修改的计划。每次调整保留版本记录，全员确认同一版后，计划才生效。',
      '这是我把文旅背景与 AI 协作开发结合起来的一次尝试。',
    ],
    media: [{ type: 'image', src: '/media/diary/projects/tripj-home.jpg', alt: '旅友局首页与多人协作流程示例' }],
    links: [{ label: '打开旅友局', href: 'https://trip-j-puce.vercel.app/' }],
    skills: ['Vibe Coding', '交互设计', '协作流程设计'],
  },
  {
    id: 'log-09',
    number: 'LOG 09',
    icon: '🛠',
    title: '视频工作台 · AI 协作开发尝试',
    type: '个人项目 · Vibe Coding',
    organization: '',
    period: '',
    lead: '我用 AI 协作开发了一个本地视频工作台，把参考素材、分镜确认和局部修改放进同一套流程。',
    paragraphs: [
      '输入创作要求、选好参考图或视频后，AI 先给出分镜；每镜提示词可以手动修改，也可以让 AI 提供候选，确认后再进入生成与合成。',
      '成片中某一段需要调整时，可以只改字幕或重做对应镜头，并另存一个版本。',
    ],
    media: [
      { type: 'image', src: '/media/diary/projects/video-workbench.png', alt: '视频工作台 · 制作短片界面' },
      { type: 'image', src: '/media/diary/projects/video-workbench-edit.png', alt: '视频工作台 · 局部修改界面' },
    ],
    skills: ['Vibe Coding', '分镜设计', '视频制作流程'],
  },
]

export { albumData as albums } from './albumData'

export const guestMessages = [
  { name: 'AI设计观察员', time: '刚刚', text: '这个空间很有意思，像在旧互联网里打开了一扇通往未来的窗口。' },
  { name: '互联网HR', time: '5分钟前', text: '能看到设计、运营和文化研究之间的连接，不只是作品堆叠。' },
  { name: '文化探索者', time: '今天 15:20', text: '传统文化和AI结合很酷，期待看到更多现场采集与生成实验。' },
]
