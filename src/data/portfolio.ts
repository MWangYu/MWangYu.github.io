export interface Film {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year?: string;
  cover: string;
  role: string;
  intro: string;
  scope: string;
  videos: {
    src: string;
    poster: string;
    title: string;
    note: string;
    compact?: boolean;
  }[];
  sections: { title: string; text: string }[];
  gallery?: { src: string; caption: string }[];
  tools?: { title: string; href: string }[];
}

const image = (name: string) => `/images/portfolio/${name}.webp`;
const video = (name: string) => `/videos/portfolio/${name}-web.mp4`;

export const films: Film[] = [
  {
    slug: "haitun-pv",
    title: "海豚奇兵",
    subtitle: "拯救智慧城",
    category: "二维动画摄影 / 三维合成",
    year: "2024.04—07",
    cover: image("haitun"),
    role: "合成 · 动效 · 三维建模与渲染",
    intro: "把角色、场景与效果，组织成有空间感的动画镜头。",
    scope:
      "基于团队提供的原画与角色动画，独立完成所展示镜头的合成、动效、三维建模与渲染。这里的职责限定于所展示镜头，不代表整部 PV 的全部制作。",
    videos: [
      {
        src: video("haitun-shots"),
        poster: image("haitun-hero"),
        title: "个人负责镜头精选",
        note: "约 22 秒 · 无原版配音与音效 · 非完整 PV。C04-1 为 C04 的标题派生切片，未重复计入。",
      },
    ],
    sections: [
      {
        title: "二维与三维的同一画面",
        text: "制作工作覆盖二维动画摄影、后期合成，以及所展示镜头中的建模与渲染。角色原画与角色动画由团队提供，个人贡献集中在其余镜头制作环节。",
      },
      {
        title: "从效果细节到群像",
        text: "精选保留光束、烟尘、角色近景、道具发光及群像收尾。可以从这些不同尺度的画面，观察合成效果与场景空间的关系。",
      },
      {
        title: "完整项目中的制作协作",
        text: "项目中还参与制作统筹与技术实现，并沉淀二维、三维结合的模板与技巧教程。此处先展示可核验的个人镜头；统筹范围与模板过程不以成片替代说明。",
      },
    ],
    gallery: [
      { src: image("haitun-detail"), caption: "角色近景 / 发光效果与空间层次" },
      { src: image("haitun-title"), caption: "标题与群像收尾 / C04 中的画面" },
    ],
  },
  {
    slug: "time-town",
    title: "时光小镇",
    subtitle: "风格化场景与动画摄影",
    category: "三维制作 / 动画摄影",
    cover: image("time-town"),
    role: "三维风格化制作 · 动画摄影",
    intro: "从场景结构到最终影像，让三维进入统一的动画视觉。",
    scope:
      "参与小猿 AI 学相关场景的三维风格化与动画摄影制作。时光小镇是基于《海豚奇兵》后续重新设定、改造形成的独立项目，两者分别展示。",
    videos: [
      {
        src: video("time-town"),
        poster: image("time-town"),
        title: "场景成品与制作过程",
        note: "56 秒 · 原有制作过程展示，包含线稿、模型与最终画面的对照。",
      },
    ],
    sections: [
      {
        title: "一个项目，多种空间",
        text: "现有材料涵盖钟楼街景、控制室、培训室、档案室与实验室。它们以各自的空间层次和光照状态，共同构成场景的风格化呈现。",
      },
      {
        title: "让过程与结果相邻",
        text: "原有过程片已经保留线稿、模型与成品对照。将这些材料放在同一案例中，比零散展示五个场景更便于理解制作的变化。对照图不表示所有输入素材均由本人绘制。",
      },
    ],
    gallery: [
      {
        src: image("time-town-line"),
        caption: "原过程片中的线稿 / 场景结构对照",
      },
      { src: image("time-town"), caption: "钟楼街景 / 最终呈现" },
      { src: image("time-town-model"), caption: "档案室 / 模型与成片对照" },
      { src: image("time-town-lab"), caption: "实验室 / 光照与效果呈现" },
    ],
  },
  {
    slug: "courses",
    title: "海豚课程动画",
    subtitle: "从样板到系列制作",
    category: "课程动画 / 制作流程",
    cover: image("courses-overseas"),
    role: "动画合成 · 制作规范 · 团队与供应商协作",
    intro: "兼顾知识的清晰呈现，以及持续交付的制作方法。",
    scope:
      "长期参与课程动画与后期制作，负责动画摄影、动效、剪辑合成及交付，并承担排期、质量审核与制作规范沉淀。以下为国内、海外数学课程的代表片段。",
    videos: [
      {
        src: video("courses-domestic"),
        poster: image("courses-domestic"),
        title: "国内数学课程 / 动画片段",
        note: "54 秒 · 角色、场景与知识图形的合成呈现。",
      },
      {
        src: video("courses-overseas"),
        poster: image("courses-overseas"),
        title: "海外数学课程 / 动画片段",
        note: "87 秒 · 场景叙事与分数知识演示。",
      },
    ],
    sections: [
      {
        title: "从内容目标组织画面",
        text: "动画的作用不止于装饰。角色、知识图形、文字和场景需要服务同一个讲解目标；在制作中兼顾信息可读性、画面层次与最终成片。",
      },
      {
        title: "样板、规范与外部协作",
        text: "内部团队重点承担体验课、样板课和新方案验证，将成熟方案沉淀为模板与交付标准，再由两家供应商规模制作。参与供应商协同、成片审核与最终交付。",
      },
      {
        title: "把产能放回实际范围",
        text: "常规单讲约 4 人协作，约 8 天完成 V3 定稿；两家供应商合计周产能约 4—6 讲。这些描述对应课程生产体系，不是个人独立产能，也不是 AI 测试成效。",
      },
    ],
  },
  {
    slug: "blueberry",
    title: "蓝莓饮料",
    subtitle: "个人 AI 概念广告",
    category: "AIGC / 概念广告",
    cover: image("blueberry"),
    role: "创意设定 · 分镜 · 图像与视频生成 · 剪辑合成",
    intro: "围绕一个虚构产品，完成从视觉设定到成片的创作。",
    scope:
      "个人概念作品，无其他参与者。独立完成产品设定、分镜规划、图像生成、视频生成与剪辑合成；非品牌委托或真实投放广告。",
    videos: [
      {
        src: video("blueberry"),
        poster: image("blueberry"),
        title: "蓝莓饮料 / 完整概念成片",
        note: "28 秒 · 现存源文件为 480p，保留原始分辨率。",
        compact: true,
      },
      {
        src: video("fresh-light"),
        poster: image("fresh-light"),
        title: "补充：清新真人风格 / 镜头测试",
        note: "30 秒 · 另一项个人 AI 影像测试，展示窗光、人物与场景氛围。",
      },
    ],
    sections: [
      {
        title: "以产品组织视觉主题",
        text: "蓝色空间、蓝莓意象、包装与人物镜头围绕同一个虚构饮料展开。个人创意与最终影像相连，展示重点是成片中的视觉表达。",
      },
      {
        title: "生成之后仍有制作",
        text: "从分镜规划进入图像和视频生成，再通过剪辑合成组织最终短片。镜头衔接、产品一致性与修整是这条制作链路的关注点；当前不附尚未整理的过程对照。",
      },
      {
        title: "保留作品的真实条件",
        text: "目前没有高清母版，因此采用较小播放器展示现有 480p 成片，不将放大或升采样标为高清交付。概念广告与商业项目在这里明确区分。",
      },
    ],
  },
  {
    slug: "brand-motion",
    title: "品牌与产品动效",
    subtitle: "商业内容的不同尺度",
    category: "剪辑包装 / 产品动效",
    cover: image("brand-magnets"),
    role: "剪辑 · 包装 · 调色 · 动态视觉",
    intro: "从品牌短片到产品状态，让动态视觉服务实际内容。",
    scope:
      "参与品牌宣传、文创内容与产品动效制作。以下按现有材料展示成片和动效预览，不把投放结果或产品使用效果作为未经核验的成果。",
    videos: [
      {
        src: video("brand-magnets"),
        poster: image("brand-magnets"),
        title: "小白的探险之旅 / 系列冰箱贴",
        note: "38 秒 · 剪辑与包装。",
      },
      {
        src: video("brand-school"),
        poster: image("brand-school"),
        title: "九月开学季 / 文创产品",
        note: "60 秒 · 剪辑、调色与包装。",
      },
      {
        src: video("product-plan"),
        poster: image("product-plan"),
        title: "生成计划 / 产品状态动效",
        note: "3 秒 · 动效预览，非 Lottie JSON 演示。",
      },
      {
        src: video("product-analysis"),
        poster: image("product-analysis"),
        title: "智能分析 / 产品状态动效",
        note: "3 秒 · 动效预览。",
      },
      {
        src: video("holiday"),
        poster: image("holiday"),
        title: "节日开屏 / 动态壁纸",
        note: "6 秒 · 品牌动态视觉。",
      },
    ],
    sections: [
      {
        title: "内容与界面的不同节奏",
        text: "品牌片以剪辑和包装组织信息，产品动效以较短时间表达状态与反馈。现有作品按使用场景分类，避免把所有动画都归到同一种交付形式。",
      },
    ],
  },
  {
    slug: "workflow",
    title: "AI 制作工作流",
    subtitle: "从真实制作问题出发",
    category: "内部测试 / 工作流实践",
    year: "2025—2026",
    cover: "/images/projects/post-studio-projects.webp",
    role: "需求拆解 · 工具与流程验证 · 后期交付",
    intro: "把新的生成能力，接入已有的内容制作流程。",
    scope:
      "根据内部制作需求搭建轻量 AI 内容工作台，测试生成式 AI 在素材生成、排版与动画制作中的应用。AI Coding 与自动化是实现制作需求的方式。",
    videos: [],
    sections: [
      {
        title: "问题与使用场景",
        text: "围绕课程制作的实际环节拆解需求，将生成内容接回后期修整与交付。评估重点包括人力投入、稳定性、可复用性及人工校正成本。",
      },
      {
        title: "测试结果，保留边界",
        text: "内部测试中，同等周周期下，单讲后期工作所需人力由约 4 人降至约 2 人。这是测试结果，不代表正式量产表现，也不能直接换算为稳定的成本节省。",
      },
      {
        title: "持续使用与个人职责",
        text: "内部工具真实持续使用人数约 7—8 人。个人重点是制作需求、流程设计、技术实现与验证；界面功能数量和素材生成总数不作为核心成果。",
      },
      {
        title: "公开工具作为补充",
        text: "下面的界面来自已用于公开展示的隔离或脱敏环境，只作界面示意。内部工作台的测试数据不自动归到公开仓库的任一版本；公开工具链接用于了解实现探索。",
      },
    ],
    gallery: [
      {
        src: "/images/projects/post-studio-projects.webp",
        caption: "Post Studio / 公开展示界面示意",
      },
      {
        src: "/images/projects/a11in-overview.webp",
        caption: "A111n / 多模态画布界面示意",
      },
    ],
    tools: [
      { title: "Post Studio", href: "https://github.com/wyucn/poststudio" },
      { title: "A111n", href: "https://github.com/wyucn/A111n" },
      {
        title: "Qwen3-TTS Studio",
        href: "https://github.com/wyucn/qwen3-tts-studio",
      },
      { title: "Formula Frame", href: "https://github.com/wyucn/FormulaFrame" },
      { title: "PPT2AE", href: "https://github.com/wyucn/PPT2AE" },
    ],
  },
];

export const coreFilms = films.slice(0, 4);
export function getFilm(slug: string) {
  return films.find((film) => film.slug === slug);
}
