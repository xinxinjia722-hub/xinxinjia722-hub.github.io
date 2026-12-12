import { videoWorks } from './videoWorks'

const imageSeries = (name, prefix, count, note) => ({
  type: 'image',
  name,
  src: `/media/albums/content/${prefix}-01.jpg`,
  created: '与爱为舞实习期间',
  role: '小红书图文制作',
  note,
  images: Array.from({ length: count }, (_, index) => ({
    src: `/media/albums/content/${prefix}-${String(index + 1).padStart(2, '0')}.jpg`,
    alt: `${name} · 第 ${index + 1} 页`,
  })),
})

export const albumData = [
  {
    id: 'aigc-video',
    type: 'video',
    title: 'AIGC 视频',
    english: 'AIGC FILMS',
    note: '实习短视频与团队短片，点击封面播放。',
    files: [
      videoWorks.songTeam,
      videoWorks.jingzhen,
      videoWorks.ranking,
      videoWorks.qiying,
      videoWorks.chencao,
      videoWorks.autumnEquinox,
      videoWorks.skyCrisis,
      videoWorks.oldPhoto,
      videoWorks.cucFilm,
    ],
  },
  {
    id: 'code-animation', type: 'video', title: '代码动画', english: 'CODE ANIMATION',
    note: '把代码用于动画表达的一次尝试。',
    files: [videoWorks.haiguo],
  },
  {
    id: 'project-video', type: 'video', title: '项目展示', english: 'PROJECT FILMS',
    note: '文工智联的项目介绍与成果展示。',
    files: [videoWorks.cultureProject],
  },
  {
    id: 'aiw-xiaohongshu', type: 'image', title: '与爱为舞小红书图文设计', english: 'AIW SOCIAL DESIGN',
    note: '一套图文作为一件作品，打开后可逐页浏览。',
    files: [
      imageSeries('AI 洞见', 'ai-insights', 5, 'AI 行业观点图文，结合资料整理与视觉排版。'),
      imageSeries('爱学用户反馈 · 十月', 'feedback-oct', 5, '产品用户反馈图文。'),
      imageSeries('爱学用户反馈 · 十一月', 'feedback-nov', 5, '产品用户反馈图文。'),
      imageSeries('一轮月，千年情', 'mid-autumn', 7, '围绕中秋与文化主题制作的成套图文。'),
      imageSeries('中秋礼包', 'gift-box', 5, '企业文化与中秋礼包图文。'),
    ],
  },
  {
    id: 'cng-xiaohongshu', type: 'image', title: '国家地理小红书图文设计', english: 'CNG SOCIAL DESIGN',
    note: '中国国家地理实习期间，为文创产品制作的小红书图文。',
    files: [
      {
            "type": "image",
            "name": "食人花文创图文",
            "src": "/media/albums/design/04dcb213-16d4-4249-99ab-a7e91d888f86.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "绿茵主场玩偶图文",
            "src": "/media/albums/design/30280691-0008-48c4-8abd-fc6b1be07af3.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "玩偶合影图文",
            "src": "/media/albums/design/412104a0-8188-432c-8458-4a6666b4818f.png",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "植物拟人图文",
            "src": "/media/albums/design/4bb5a98c-de4a-47de-a471-08259774b8b9.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "恐龙玩偶对战图文",
            "src": "/media/albums/design/68cbd26b-c7d1-4614-a62f-9a55764a192e.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "小狐狸玩偶图文",
            "src": "/media/albums/design/a3d322b5-4235-4721-887f-ed33bf5cdc77.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "森林主题文创图文",
            "src": "/media/albums/design/design-poster-detail-07.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "玩偶与可乐图文",
            "src": "/media/albums/fragments/3ddb0863-f80b-4e78-93e2-92986826ff7c.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "爱心主题玩偶图文",
            "src": "/media/albums/fragments/6a0c653b-754c-4b34-b240-95205d69ad9c.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "玩偶互动图文",
            "src": "/media/albums/fragments/71ff3caf-f09a-4381-bbb6-0e64bc6bdb82.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "红蓝搭档图文",
            "src": "/media/albums/fragments/b18e481a-84da-4b6f-8f69-5e2a747121dc.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "熊猫玩偶图文",
            "src": "/media/albums/fragments/fragment-interface-note-05.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "树间玩偶图文",
            "src": "/media/albums/fragments/fragment-visual-sample-06.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      },
      {
            "type": "image",
            "name": "落单小兔图文",
            "src": "/media/albums/fragments/fragment-idea-cache-07.jpg",
            "created": "2026.06—2026.08",
            "role": "小红书图文设计",
            "note": "中国国家地理实习期间的文创产品图文。"
      }
],
  },
  {
    id: 'logo-ip', type: 'image', title: 'Logo 与 IP 设计', english: 'LOGO & IP DESIGN',
    note: '为“典籍有 AI”系列设计的标识与小ā角色视觉。',
    files: [
      { type: 'image', name: '跟着小ā探古籍', src: '/media/albums/content/xiao-a-classics-logo.webp', created: '与爱为舞实习期间', role: 'Logo 设计', note: '“跟着小ā探古籍”系列 Logo，以小ā、放大镜与书卷组成画面。' },
      { type: 'image', name: '进度条小ā', src: '/media/albums/content/xiao-a-progress.webp', created: '与爱为舞实习期间', role: 'Logo 与角色视觉设计', note: '用于进度条的小ā角色视觉。' },
    ],
  },
  {
    id: 'posters', type: 'image', title: '海报设计', english: 'POSTER DESIGN',
    note: '与爱为舞节日与节气海报，我负责文案、修改与发布。',
    files: [
      { type: 'image', name: '感恩节', src: '/media/albums/content/thanksgiving.jpg', created: '与爱为舞实习期间', role: '文案、修改与发布', note: '爱学节日海报。' },
      { type: 'image', name: '小雪', src: '/media/albums/content/light-snow.jpg', created: '与爱为舞实习期间', role: '文案、修改与发布', note: '爱学节气海报。' },
      { type: 'image', name: '立冬', src: '/media/albums/content/start-winter.jpg', created: '与爱为舞实习期间', role: '文案、修改与发布', note: '爱学节气海报。' },
      { type: 'image', name: '国庆', src: '/media/albums/content/national-day.jpg', created: '与爱为舞实习期间', role: '文案、修改与发布', note: '爱学节日海报。' },
      { type: 'image', name: '中秋节', src: '/media/albums/content/mid-autumn-poster.jpg', created: '与爱为舞实习期间', role: '文案、修改与发布', note: '爱学节日海报。' },
    ],
  },
]
