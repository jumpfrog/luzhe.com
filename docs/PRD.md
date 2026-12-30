# 路者（luzhe）英文户外旅游网站 PRD

> **文档版本**：V1.0  
> **日期**：2026-12-29  
> **站点语言**：English（首发），产品与运营文档使用中文  
> **品牌名**：路者（英文名：luzhe）  
> **产品形态**：英文内容型网站 + 搜索流量 + 联盟营销 / 线索转化  
> **参考模板**：<https://demo.mobanwang.com/mb/lo202602/202602088/html/index.html>

---

## 1. 项目摘要

### 1.1 一句话定义

**luzhe（路者）是面向国际户外旅行者的英文 China outdoor guide，提供可执行的中国特色徒步线路指南、基于真实测试的户外装备评测与推荐，帮助用户在出发前完成路线判断、季节判断、许可确认、装备选择和行前准备。**

建议品牌定位语：

> **Trails, gear, and field-tested guidance for exploring China’s outdoors.**

建议首页主标题（H1）：

> **Hike China with confidence.**

辅助文案：

> Field-verified routes, honest gear reviews, and the practical details you need to plan a safer, better trip.

### 1.2 需要解决的问题

国际用户搜索中国户外线路时，通常面临以下问题：

1. **信息碎片化**：线路信息分散在中文论坛、短视频、旅行社页面和英文旧博客中，缺少统一结构。
2. **关键决策信息缺失**：很多文章只写“风景很美”，但不说明许可、向导要求、最佳季节、补给、手机信号、海拔风险、进出交通和最新开放状态。
3. **外国人视角不足**：缺少针对非中文用户的实际问题，例如支付方式、身份证件/护照、预约、语言障碍、向导与包车、边境/保护区许可等。
4. **装备建议泛化**：大量英文装备评测面向欧美环境，没有结合中国路线的潮湿、高海拔、长距离台阶、补给不稳定、多日无信号等场景。
5. **可信度不足**：模板站常见占位文案、虚构评价、非原创图片、无作者、无更新日期，无法建立 E-E-A-T。
6. **SEO 结构混乱**：路线、攻略、装备推荐、单品评测互相抢词；缺少清晰的 Pillar / Cluster 和内链体系。

### 1.3 产品目标

1. **成为 China hiking 主题的权威英文内容站**：先建立路线指南的深度与可信度，再扩展装备评测。
2. **解决“能不能去、怎么去、几时去、带什么”四类核心问题**：路线页负责前三个，装备页负责第四个。
3. **获取可持续自然搜索流量**：以中长尾词切入，逐步积累 T1 头部词与 AI 搜索引用。
4. **形成可衡量的商业转化**：Newsletter 订阅、装备联盟点击、路线服务/向导合作线索。
5. **建立可复制的编辑生产系统**：每条线路和每篇评测都按模板、测试记录和更新机制生产。

### 1.4 MVP 范围

#### MVP 必须包含（P0）

- 英文首页
- 中国徒步路线总览页 / Hiking in China Pillar Page
- 区域路线聚合页（首发 4 个区域）
- 单条线路详情页（首发至少 12 条）
- 装备总览页
- 装备品类页（首发 6 个品类）
- 单品评测页（首发至少 12 篇）
- Guides 指南列表与文章详情
- 站内搜索
- 路线/装备筛选
- Newsletter 订阅
- 作者页、About、Editorial Policy、Affiliate Disclosure、Contact、Privacy、Terms
- CMS 内容管理后台
- SEO 基础能力：Metadata、Canonical、Sitemap、Robots、JSON-LD、内部链接、图片 Alt
- 数据分析与事件埋点

#### 第二阶段（P1）

- Route Finder 路线查找器
- Gear Finder 装备查找器
- 2–4 款装备并排对比
- 收藏 / 待办清单（localStorage，不要求登录）
- GPX 下载（仅限确认可公开的线路）
- 区域地图与路线地图
- 作者投稿 / 合作向导线索表单
- 邮件自动化：欢迎序列、路线清单、装备清单
- 对比评测页（A vs B）

#### 暂不纳入 MVP（P2）

- 用户账号系统与社区论坛
- 评论系统及 UGC
- 在线预订 / 支付
- 多语言版本（中文站）
- 原生 App
- 展示广告网络
- AI 自动生成内容批量发布

### 1.5 非目标

- 不做“什么线路都收”的泛旅游目录站。
- 不做没有测试依据的装备排行榜。
- 不复制参考模板的虚构数据、占位文案、通用旅游套餐和第三方图片。
- 不在首版追求“每天发 10 篇”的低质内容规模。
- 不在未核实许可和安全信息的情况下发布敏感线路的“保证可进入”结论。

---

## 2. 参考模板分析

### 2.1 参考站观察

参考站是 `Hikey` 户外旅游 HTML 模板，首页信息结构如下：

| 模块 | 参考站表现 | luzhe 处理方式 |
|---|---|---|
| 顶部导航 | 深棕黑悬浮胶囊导航，Logo、导航、金色圆角 CTA | 保留悬浮胶囊和黑金气质，减少菜单层级，导航改为 Trails / Gear / Guides / About |
| 首屏 Hero | 全幅山野大图，左侧大标题与双 CTA，右侧数据与图片缩略条 | 保留大图与强标题，右侧改为“精选线路 + 最新核验”信息，不展示虚假数据 |
| 特色卖点 | 4 个图标卡片，文案重复且拼写有误 | 保留四栏节奏，改为真实价值主张：Field-verified / China-specific / Gear-tested / Always updated |
| 关于模块 | 左文右图，两个价值点与 CTA | 保留左右分栏，改为“为什么相信 luzhe”和编辑方法 |
| 数据统计 | 深色背景上的 4 个计数器 | 保留深色条，但只展示可验证数据；无数据时隐藏，不用假数 |
| 目的地卡片 | 3 张路线卡片，含地点、天数、人数、价格 | 保留卡片密度，改为路线卡片：区域、天数、距离、难度、最佳季节、最后核验时间 |
| Why Choose | 浅沙色背景，左文右图与图标列表 | 改为“我们如何核验路线”或“装备测试方法” |
| CTA Banner | 深色大图横幅，白字与金色按钮 | 保留，用于 Newsletter 或路线清单下载 |
| 用户评价 | 虚构头像与重复评价 | MVP 不使用虚构评价；有真实读者反馈后再上线 |
| 图片墙 | 6 张 Masonry 图片 | 可作为“Field Notes”图集，但必须使用原创/授权图片 |
| FAQ | 左侧手风琴，右侧大图 | 保留，问题来自真实搜索词，答案先给结论 |
| 文章列表 | 3 张文章卡片 | 保留，改为路线攻略、装备方法和行前指南 |
| 页脚 | 黑色背景、四栏链接、Newsletter | 保留深色页脚，补全法律、披露、联系和社交信息 |

### 2.2 视觉基因提取

- 主色：深森林黑 / 橄榄黑 `#10120E`、`#1B1E17`
- 强调色：低饱和户外金 / 黄铜金 `#B18A4F`
- 页面底色：白色 `#FFFFFF`、暖沙色 `#F7F4EE`
- 文字：主文字 `#171A15`，次文字 `#5F645A`
- 卡片：大圆角 16–24px，浅沙底或白底，弱阴影
- 标题字体：**Outfit**，粗重、紧凑、现代
- 正文字体：**Source Sans 3** 或 **Inter**，保证长文可读性
- 图片风格：真实户外、低饱和、强纵深、横幅裁切
- 交互气质：克制、可信，不使用过多发光、渐变、玻璃拟态或花哨动效

### 2.3 明确不照搬的部分

1. 不保留全屏 Loader；它会拖慢 LCP，且对 SEO 和可访问性无益。
2. 不做自定义光标和重型鼠标跟随效果。
3. 不做自动播放轮播和无限循环动画。
4. 不使用模板中的虚构价格、游客数、评价、团队和奖项。
5. 不把“Book Now”作为主 CTA；本站 MVP 不是预订平台，主 CTA 应为路线探索和 Newsletter。
6. 不使用 `Hikey` 商标、Logo、图片和原始文案。
7. 移动端不照搬桌面端高 Hero，首屏需保证标题、价值和主 CTA 在首屏内可见。

---

## 3. 产品定位与差异化

### 3.1 定位

**China-focused, globally readable outdoor field guide.**

不是旅行社官网，不是泛户外博客，也不是带货软文站。luzhe（路者）的核心资产是：

1. **可核验的线路信息**：距离、爬升、天数、难度、季节、许可、交通、补给、信号、风险、更新时间。
2. **第一手场景经验**：说明“我在什么时间、什么天气、和谁、走了哪一段、遇到什么问题”。
3. **有边界的装备建议**：明确测试条件、适合谁、不适合谁、替代品和价格区间。
4. **透明的编辑制度**：作者资质、信息来源、利益披露、纠错机制和更新日志。

### 3.2 核心差异化

| 维度 | 常见内容站 | luzhe |
|---|---|---|
| 线路信息 | 景点介绍 + 泛泛建议 | 结构化 Route Snapshot，明确“是否可去/如何进入/需要什么许可” |
| 目标读者 | 泛英语读者 | 专门面向计划来华的外国徒步者、在华外籍人士、进阶户外用户 |
| 装备评测 | 参数翻译或联盟文案 | 真实测试记录 + 场景化推荐 + 适合/不适合人群 |
| 内容时效 | 发布后不更新 | 每条路线至少 6 个月复核一次；装备评测至少 3 个月检查价格与库存 |
| 信任建设 | 无作者、无来源 | 作者页、来源链接、利益披露、纠错入口、最后核验日期 |
| SEO | 关键词堆砌 | 一个主关键词对应一个 canonical URL，Pillar / Cluster 内链 |

### 3.3 内容护城河

优先建设以下别人难以快速复制的内容：

1. **China Trail Access & Permit Tracker**：按区域整理外国人进入条件、预约、许可和季节性变化。
2. **Route Field Notes**：每条线路的实地记录、路况照片、补给点、信号点和“容易走错的岔路”。
3. **China-Specific Gear Tests**：潮湿、高海拔、连续台阶、长距离无补给、多雨环境下的装备表现。
4. **Original Data Reports**：例如“China Hiking Season Calendar”“China Trek Cost Index”“Best Hiking Boots for Wide Feet”。

---

## 4. 目标用户与核心场景

### 4.1 用户画像

#### Persona A：海外首次来华的自由行徒步者

- 年龄：25–44 岁
- 地区：美国、加拿大、英国、澳大利亚、欧盟、新加坡
- 特征：有徒步经验，但不熟悉中国交通、预约、支付、微信生态和英语可用度。
- 核心任务：判断某条线路是否适合自己，以及每天怎么安排。
- 主要页面：`/hiking-in-china/`、区域页、路线详情页、行前指南。

#### Persona B：在华外籍人士 / 周末户外用户

- 年龄：24–40 岁
- 特征：生活在中国一二线城市，希望周末或小长假去徒步。
- 核心任务：找从北京、上海、成都、昆明等地可到达的 1–3 日线路。
- 主要页面：城市周边线路页、区域页、路线详情页、装备品类页。

#### Persona C：进阶徒步 / 多日穿越用户

- 年龄：28–50 岁
- 特征：关注海拔、补给、天气窗口、露营、向导和装备重量。
- 核心任务：比较高难度线路，做装备清单和风险评估。
- 主要页面：长线线路页、装备对比页、装备单品评测、行前清单。

#### Persona D：装备购买决策者

- 年龄：22–50 岁
- 特征：已有明确预算和用途，希望快速得到“买哪款、为什么、适合谁”的答案。
- 核心任务：在 5–15 分钟内完成初筛，再阅读 2–3 款单品评测。
- 主要页面：装备品类页、单品评测、对比页、Gear Finder。

#### Persona E：搜索与 AI 答案引擎

- 不是传统用户，但决定内容的可见性。
- 需求：页面结构清晰、结论前置、信息可引用、来源明确、更新时间可见、Schema 完整。

### 4.2 核心用户旅程

#### 路线规划旅程

1. 搜索 `best hikes in China` 或 `Tiger Leaping Gorge trek itinerary`。
2. 进入 Pillar / 区域页 / 路线页。
3. 查看 Route Snapshot，判断天数、难度、季节和许可。
4. 阅读每日行程、交通、补给、信号、安全与替代方案。
5. 打开关联装备清单，进入装备品类页。
6. 订阅路线清单或点击合作向导线索。

#### 装备购买旅程

1. 搜索 `best lightweight hiking boots` 或某型号 `review`。
2. 进入品类页，查看 Top Picks 表格。
3. 按脚型、预算、重量、使用场景筛选。
4. 进入 2–3 篇单品评测或对比页。
5. 点击联盟链接或保存到清单。

---

## 5. 商业模式与关键指标

### 5.1 商业模式

| 收入方式 | MVP 是否启用 | 说明 |
|---|---|---|
| Gear affiliate | 是 | 户外装备联盟链接；必须披露，使用可追踪链接 |
| Newsletter sponsorship | P1 | 有稳定订阅规模后开放；赞助内容必须明确标注 |
| Route lead generation | P1 | 为核实过的当地向导/运营商导流；不承诺服务质量，不做未验证交易 |
| Sponsored content | P2 | 只接受与编辑独立性兼容的品牌合作；不允许付费改评分 |
| Display ads | 暂不启用 | 会伤害体验和 Core Web Vitals，MVP 不做 |

### 5.2 北极星指标

**每月自然搜索带来的有效阅读用户数（Organic Engaged Sessions）**

“有效阅读”定义为：停留 ≥ 30 秒，或滚动 ≥ 50%，或触发站内后续行为（搜索、筛选、点击内链、订阅、联盟点击）。

### 5.3 建议目标（需在第 8 周复盘校准）

| 指标 | M3 | M6 | M12 |
|---|---:|---:|---:|
| 已发布高质量内容页 | 40 | 80 | 140 |
| 被 Google 有效收录的页面比例 | ≥ 85% | ≥ 90% | ≥ 92% |
| GSC 月点击量 | 1,500–3,000 | 10,000–20,000 | 35,000–60,000 |
| 进入前 10 的关键词数 | 10–20 | 60–100 | 200–350 |
| 月 Newsletter 新增订阅 | 300–500 | 1,500–2,500 | 5,000–8,000 |
| 月联盟外链点击 | 200–400 | 1,500–3,000 | 6,000–12,000 |
| 引用域数量 | 15–25 | 50–80 | 120–180 |

> 以上为目标区间，不是承诺值。新域名前 3 个月应优先验证内容质量、收录率和关键词命中，而不是只看总流量。

---

## 6. 信息架构与 URL 规范

> **2026-12-30 结构修订**：一级频道拆分为 **Destinations / Routes / Gear**。目的地频道采用 `/destinations/ → /destinations/{region}/ → /destinations/{region}/{destination}/`；线路频道采用 `/hiking-in-china/ → /hiking-in-china/{region}/ → /hiking-in-china/{region}/{route}/`。长线通过“线路 ↔ 多目的地”关联（例如雨崩线经过 Deqin/Feilai Temple 与 Yubeng Village，长穿毕经过 Changpinggou 与 Bipenggou）。目的地页以连续叙述有机整合吃、住、行、游、购、娱，并展示来自 2bulu / 8264 / 马蜂窝 / 绿野的网友实战笔记；不再使用六宫格。旧线路与旧目的地 URL 全部保留静态跳转页。

### 6.0 三频道 URL 示例

| 频道 | 层级与 URL 模式 | 示例 |
|---|---|---|
| Destinations | `/destinations/ → /destinations/{region}/ → /destinations/{region}/{destination}/` | `/destinations/southwest/tiger-leaping-gorge/` |
| Routes | `/hiking-in-china/ → /hiking-in-china/{region}/ → /hiking-in-china/{region}/{route}/` | `/hiking-in-china/southwest/tiger-leaping-gorge-high-trail/` |
| Gear | `/gear/ → /gear/{category}/` | `/gear/hiking-boots/` |

> 线路与目的地是多对多关系：线路页列出经过的目的地，目的地页列出经过的线路。

> 下文 6.2 的原 URL 表为早期版本，涉及线路频道的 URL 以本节五级结构为准。

### 6.1 主导航

桌面端主导航：

- Trails
  - Hiking in China
  - Best Hikes in China
  - Regions
  - Great Wall
  - Yunnan
  - Sichuan
  - Tibet
- Gear
  - Gear Reviews
  - Hiking Boots
  - Backpacks
  - Rain Jackets
  - Trekking Poles
  - Headlamps
  - Water Filters
- Guides
  - Planning
  - Safety
  - Packing
  - Culture & Etiquette
- About
  - About luzhe
  - Editorial Policy
  - How We Test
  - Affiliate Disclosure
  - Contact
- 搜索图标
- 主 CTA：`Get Field Notes`（Newsletter）

移动端：抽屉导航 + 搜索 + Newsletter CTA。

### 6.2 URL 结构

| 页面类型 | URL 模式 | 示例 |
|---|---|---|
| 首页 | `/` | `/` |
| 中国徒步 Pillar | `/hiking-in-china/` | `/hiking-in-china/` |
| 最佳线路榜单 | `/hiking-in-china/best-hikes/` | `/hiking-in-china/best-hikes/` |
| 区域聚合 | `/hiking-in-china/{region}/` | `/hiking-in-china/yunnan/` |
| 单条线路 | `/hiking-in-china/{region}/{route}/` | `/hiking-in-china/yunnan/tiger-leaping-gorge/` |
| 装备总览 | `/gear/` | `/gear/` |
| 装备品类 | `/gear/{category}/` | `/gear/hiking-boots/` |
| 单品评测 | `/reviews/{brand-model}/` | `/reviews/salomon-x-ultra-gtx/` |
| 对比页 | `/compare/{a}-vs-{b}/` | `/compare/sawyer-squeeze-vs-katadyn-befree/` |
| 指南列表 | `/guides/` | `/guides/` |
| 指南文章 | `/guides/{topic}/` | `/guides/china-hiking-packing-list/` |
| 作者页 | `/authors/{author}/` | `/authors/lin-chen/` |
| 搜索页 | `/search/?q=` | `/search/?q=yunnan` |
| 政策页 | `/about/{page}/` | `/about/editorial-policy/` |

### 6.3 URL 规范

- 全部小写、连字符分隔、无中文拼音歧义。
- 不使用日期、分类 ID、参数作为内容页主 URL。
- 末尾统一带 `/`。
- 更改 URL 时必须 301 到新 URL，并更新内部链接。
- 搜索页、筛选参数页默认 `noindex, follow`，避免与内容页竞争。

### 6.4 页面层级

```text
Home
├── Trails
│   ├── Hiking in China (Pillar)
│   ├── Best Hikes in China
│   ├── Region Hub
│   │   ├── Route Detail
│   │   └── Route Detail
│   └── Access & Permit Guide
├── Gear
│   ├── Gear Reviews Hub
│   ├── Category Page
│   │   ├── Review
│   │   └── Comparison
│   └── How We Test
├── Guides
│   └── Guide Article
├── Authors
└── About / Legal
```

---

## 7. 设计规范

### 7.1 视觉方向

**关键词：wild, editorial, trustworthy, practical, premium.**

要保留参考模板的“黑金户外”识别度，但把视觉从模板感转为编辑出版物感：

- 大图用于建立目的地情绪，不使用无关素材图。
- 金色只用于主 CTA、重要标签、图标和分隔强调，不大面积铺满。
- 卡片信息层级清晰：标题 > 地点 > 关键指标 > 简短说明 > CTA。
- 长文区域回归白底和沙色底，保证阅读舒适度。
- 表格、提示框、风险框使用统一组件。
- 每个页面至少有一处“计划后立刻能用”的信息，而不是纯视觉装饰。

### 7.2 Design Tokens

| Token | 值 | 用途 |
|---|---|---|
| `--ink-950` | `#10120E` | 页脚、Hero 遮罩 |
| `--ink-900` | `#171A15` | 主标题、深色模块 |
| `--ink-700` | `#3B4037` | 次级深色文字 |
| `--muted-600` | `#676C62` | 辅助文字 |
| `--sand-50` | `#F7F4EE` | 卡片、区块底色 |
| `--sand-100` | `#EFE9DF` | 分隔、悬浮背景 |
| `--gold-500` | `#B18A4F` | CTA、强调、图标 |
| `--gold-600` | `#96723D` | Hover |
| `--white` | `#FFFFFF` | 主背景 |
| `--success` | `#2F7D4A` | 可进入 / 推荐标签 |
| `--warning` | `#B56A20` | 注意事项 |
| `--danger` | `#B43C32` | 风险 / 禁止 / 关闭 |

### 7.3 字体与排版

- 标题：`Outfit`，600–700 字重。
- 正文：`Source Sans 3`，400–600 字重。
- Hero H1：桌面 64–80px，移动 40–48px，行高 0.98–1.05。
- 页面 H1：桌面 44–56px，移动 32–36px。
- 模块 H2：桌面 36–48px，移动 28–32px。
- 长文正文：17–19px，行高 1.65–1.75；最大正文宽度 720–760px。
- 表格：14–16px，表头 600 字重，移动端允许横向滚动或转为卡片。

### 7.4 布局

- 最大内容宽度：1280px；正文阅读宽度：720–760px。
- 桌面：12 栏网格，24px gutter。
- 平板：8 栏，20px gutter。
- 移动：4 栏，16px gutter。
- 圆角：卡片 18–24px，按钮 12–16px 或胶囊形。
- 阴影：只用于悬浮导航和关键卡片，避免大面积重阴影。
- 间距：区块垂直间距桌面 88–120px，移动 56–72px。

### 7.5 响应式与可访问性

- 断点：360 / 480 / 768 / 1024 / 1280 / 1440。
- 所有交互目标 ≥ 44 × 44px。
- 正文与背景对比度至少 4.5:1。
- 键盘可操作导航、手风琴、筛选器、搜索和弹窗。
- 焦点状态清晰可见，不以颜色作为唯一信息表达。
- 轮播/滚动条不使用自动播放；动效遵循 `prefers-reduced-motion`。
- 图片必须有有意义的 Alt；纯装饰图 `alt=""`。

---

## 8. 页面需求

### 8.1 全局组件

| ID | 组件 | 优先级 | 需求 |
|---|---|---|---|
| G-01 | 顶部导航 | P0 | 桌面悬浮胶囊；滚动后缩小；移动端抽屉；当前栏目高亮 |
| G-02 | 搜索入口 | P0 | 支持关键词搜索路线、装备、指南；`Cmd/Ctrl + K` 打开 |
| G-03 | Breadcrumb | P0 | 所有内页显示；输出 `BreadcrumbList` 结构化数据 |
| G-04 | Newsletter 表单 | P0 | 邮箱校验、成功/失败状态、隐私同意、防重复提交；不阻塞首屏 |
| G-05 | 页脚 | P0 | 四栏：Explore、Gear、Company、Newsletter；法律与披露链接完整 |
| G-06 | 文章目录 | P0 | 长文显示 TOC，滚动高亮，移动端可折叠 |
| G-07 | 作者信息条 | P0 | 头像、姓名、资质、最后更新、审稿人 |
| G-08 | 分享按钮 | P1 | 复制链接、X、Facebook、Pinterest、Email |
| G-09 | 回到顶部 | P1 | 滚动超过 2 屏出现，不遮挡内容 |
| G-10 | Cookie 同意 | P0 | 仅加载必要的统计/营销脚本；拒绝不影响阅读 |

### 8.2 首页

#### 页面目标

1. 3 秒内说清楚“这是什么网站、对谁有用”。
2. 快速分流到 Trails 和 Gear 两大核心内容。
3. 建立“真实核验、原始测试、持续更新”的信任感。
4. 获取 Newsletter 订阅。

#### 模块清单

| 模块 | 优先级 | 内容与交互 | 验收标准 |
|---|---|---|---|
| H-01 Hero | P0 | 全幅原创户外图；H1；副标题；主 CTA `Explore China Routes`；次 CTA `Browse Gear Reviews`；右侧显示 1 条精选路线 + 2 条最新更新 | 首屏可见 H1 和主 CTA；LCP 图片有 `fetchpriority=high`；不使用自动轮播 |
| H-02 Trust Strip | P0 | 4 个价值点：Field-verified routes / China-specific advice / Tested gear / Last-verified dates | 每个价值点可点击到对应方法页；不出现无法证明的数字 |
| H-03 精选线路 | P0 | 3–6 张路线卡：图片、区域、线路名、天数、距离、爬升、难度、最佳季节、最后核验 | 卡片数据来自 CMS；少于 3 条时自动隐藏模块 |
| H-04 为什么是 luzhe | P0 | 左文右图；说明核验流程，链接到 How We Verify | 文案不空泛；至少包含 3 个可验证机制 |
| H-05 路线找灵感 | P0 | 按区域/主题的 6–8 个入口：Great Wall、Yunnan、Sichuan、Tibet、Zhangjiajie、Huangshan、Wugong Mountain 等 | 链接到区域页或主题页；不出现空链接 |
| H-06 装备 Top Picks | P0 | 3–4 张装备卡：品类、最佳用途、综合分、价格区间、测试结论 | 每张卡链接到品类页或单品评测；显示“How we score” |
| H-07 装备品类入口 | P0 | 图标/图片网格：Boots、Backpacks、Rain Jackets、Trekking Poles、Headlamps、Water Filters | 图标有文本标签；移动端 2 列 |
| H-08 最新指南 | P0 | 3 篇指南卡：标题、摘要、更新时间、阅读时长 | 按最新发布/更新排序；不可出现占位文章 |
| H-09 Field Notes / 图集 | P1 | 原创路线照片 + 短说明，链接到对应路线 | 每张图有作者、地点、路线关联；无图不出模块 |
| H-10 Newsletter CTA | P0 | 深色大图横幅；“Get the China hiking field notes”；邮箱输入 | 提交后有明确成功状态；记录事件 |
| H-11 FAQ | P0 | 6 个高频问题，先给简短答案，再链接详情页 | 内容来自关键词研究；不编造问题 |
| H-12 页脚 | P0 | 导航、政策、社交、Newsletter、版权 | 所有链接有效；无模板厂商标识 |

### 8.3 中国徒步总览页 / Pillar Page

- URL：`/hiking-in-china/`
- 主关键词：`hiking in china`、`china hiking`、`china trekking`
- 页面目标：承接 T1/T2 词，成为全站路线内容的入口和主题权威页。

#### 必备模块

1. 导语：回答“在中国徒步是什么体验、适合谁、最重要的准备是什么”。
2. 快速导航：按区域、按天数、按难度、按季节。
3. 中国徒步概览：最佳季节地图/表格、区域差异、难度分级、常见风险。
4. 最佳线路：Top 10 编辑精选，每条链接到路线详情页。
5. 区域入口：Yunnan、Sichuan、Tibet、Great Wall、Hunan、Anhui、Jiangxi、Xinjiang 等。
6. 外国人实用信息：预约、证件、支付、交通、向导、网络、语言。
7. 行前清单：装备、体能、保险、天气、应急。
8. 常见问题：12–20 个真实问题。
9. 来源与更新日志。

#### 验收标准

- 页面至少包含 3 种内容形式（正文、表格、FAQ/步骤）。
- 至少内链到 8 条路线、4 个区域页、3 个装备页。
- 首屏 100 字内回答“what you need to know before hiking in China”。
- 不把未核验的区域写成“全年适合”。

### 8.4 区域聚合页

- 示例：`/hiking-in-china/yunnan/`
- 目标关键词：`Yunnan hiking routes`、`best hikes in Yunnan`

#### 必备模块

1. 区域 Hero：最佳季节、适合人群、首发 3 个特点。
2. 区域概览：地理与气候、适合的天数、交通入口城市。
3. 路线列表：按难度/天数/季节筛选的卡片网格。
4. 最佳时间表：逐月天气、拥挤度、风险。
5. 如何到达：航班/高铁/包车/当地交通。
6. 当地规则与许可。
7. 推荐装备：链接到 3 个品类页。
8. 区域 FAQ。
9. 相关指南。

### 8.5 单条线路详情页

这是全站最重要的 SEO 和信任页面。每条路线必须按同一结构生产。

#### 页面目标

- 让用户在不看其他网站的情况下判断“这条线路是否适合我”。
- 承接具体线路词、问题词、对比词。
- 自然导流到装备页和 Newsletter。

#### 必备模块

| 模块 | 字段 / 内容 | 要求 |
|---|---|---|
| R-01 Hero | 线路名、地区、一句话摘要、hero 图、最后核验日期 | H1 只出现一次；首屏显示难度/天数/最佳季节 |
| R-02 Route Snapshot | 距离、累计爬升、天数、最高海拔、难度、最佳月份、许可、向导要求、起点/终点、信号 | 表格化；每个字段有单位；未知字段显示 `Not confirmed`，不能留空或猜测 |
| R-03 Why Go | 3 个真实亮点 + 适合/不适合人群 | 不用“amazing scenery”式空话 |
| R-04 Map & Elevation | 静态地图或交互地图、每日海拔剖面、关键点 | 地图加载失败不影响正文；地图供应商合规 |
| R-05 Route Options | 标准版、轻松版、挑战版、分段走法 | 标注差异、适合体能与时间 |
| R-06 Day-by-Day Itinerary | 每天：距离、爬升、耗时、关键路口、补给、住宿、撤离线 | 每天至少包含 1 个可操作信息 |
| R-07 Getting There | 最近机场/高铁、接驳、包车、车程、返程 | 说明是否可在天黑前抵达起点 |
| R-08 Permits & Access | 是否需要预约/许可/向导、护照、开放季节、最新核验来源 | 风险信息需引用官方或可靠来源；标注核验日期 |
| R-09 Best Time & Weather | 月度表、雨季/雪季、温差、封路风险 | 不用单一句“spring and autumn” |
| R-10 Difficulty & Fitness | 难度解释、训练建议、初学者/亲子适配 | 与全站难度分级标准一致 |
| R-11 Food, Water & Resupply | 水、餐、现金、补给点、垃圾处理 | 说明最后可靠补给点 |
| R-12 Stay & Camping | 住宿、客栈、营地、预订、是否允许露营 | 区分“可露营”与“仅指定营地” |
| R-13 Safety & Emergency | 信号、救援、保险、常见风险、紧急联系方式 | 放风险提示框；不替代当地官方建议 |
| R-14 Packing List | 必带、建议、按季节调整；链接到装备页 | 可勾选；与装备推荐关联 |
| R-15 Responsible Travel | Leave No Trace、文化礼仪、保护区规则 | 简洁、具体 |
| R-16 FAQ | 8–12 个问题，覆盖 People Also Ask 与真实搜索问题 | 答案 40–80 词优先，可被摘要引用 |
| R-17 Sources & Update Log | 信息来源、核验日期、更改记录、纠错入口 | 显示最近更新和下次复核日期 |
| R-18 Related Routes | 同区域 3 条 + 相似难度 2 条 | 不使用自动随机推荐造成弱内链 |
| R-19 CTA | 下载路线清单 / 订阅 Field Notes | 不强制订阅才能阅读正文 |

#### 线路难度分级

| 等级 | 名称 | 典型特征 |
|---|---|---|
| 1 | Easy | 4–8km，爬升 < 300m，路径清晰，撤退容易 |
| 2 | Moderate | 8–15km 或 300–700m 爬升，有一定坡度 |
| 3 | Challenging | 15–25km 或 700–1,200m 爬升，需基础体能 |
| 4 | Hard | 多日、长距离、高海拔或复杂路况，需要专项准备 |
| 5 | Expedition | 高海拔/技术地形/补给困难/需专业向导或装备 |

> 难度是编辑判断，不是统一安全评级。页面必须解释“为什么是这个等级”。

#### SEO 验收

- Title 包含线路名 + `hiking guide` / `trek itinerary` + 品牌。
- Meta description 140–160 字符，包含天数、地区、核心利益点。
- H1 与 Title 主词一致但不机械重复。
- 至少 3 个内部链接指向区域页、装备页或其他路线。
- 使用 `Article` / `BreadcrumbList`；路线数据可放在正文表格或 `ItemList` 中，不伪造 Google 不支持的富结果。
- 有作者、发布日期、更新时间、来源。

### 8.6 装备总览页

- URL：`/gear/`
- 目标关键词：`hiking gear`、`backpacking gear`、`outdoor gear reviews`

#### 模块

1. 页面导语：说明 luzhe 的测试方法、评分逻辑和联盟披露。
2. 品类网格：Boots、Backpacks、Rain Jackets、Trekking Poles、Headlamps、Water Filters、Tents、Sleeping Bags 等。
3. 本季 Top Picks：按 Best Overall / Best Value / Best Lightweight / Best for Wide Feet 等场景。
4. 最新评测。
5. 对比入口。
6. How We Test 摘要。
7. FAQ。

### 8.7 装备品类页（Money Page）

- 示例：`/gear/hiking-boots/`
- 目标关键词：`best hiking boots`、`best lightweight hiking boots`、`best hiking boots for wide feet`

#### 必备模块

1. 结论前置：一句话回答“如果你只想买一双，买哪双”。
2. Top Picks 表格：Best Overall、Best Value、Best Lightweight、Best for Wide Feet、Best for Cold/Wet。
3. “谁适合哪一款”快速选择器。
4. 购买指南：脚型、支撑、防水、重量、鞋底、试穿方法。
5. 单品评测摘要卡：评分、重量、价格区间、优点、缺点、链接。
6. 对比与替代方案。
7. 测试方法说明。
8. FAQ。
9. 最后更新日期。

#### 防止关键词自相残杀

- 品类页只服务“best + category + use case”类词。
- 单品页只服务“brand + model + review”类词。
- 对比页只服务“A vs B”类词。
- 指南页只服务“how to / what is / vs general”类问题。
- 每个主关键词在 CSV 中只分配一个 canonical URL。

### 8.8 单品评测页

- 示例：`/reviews/salomon-x-ultra-gtx/`
- 目标关键词：`salomon x ultra gtx review`

#### 必备模块

1. 结论卡：Overall score、适合谁、不适合谁、价格区间、最后检查日期。
2. 评分明细：Fit & Comfort、Performance、Weight、Durability、Weather Protection、Value。
3. 测试记录：测试周期、里程/天数、地形、天气、测试者体型/脚型/使用背景。
4. 实际体验：具体场景和对比，不堆参数。
5. 规格表：重量、材质、尺码、防水、价格、保修/维修。
6. 优点 / 缺点：各 2–5 条，必须具体。
7. 与竞品对比。
8. 购买建议：谁该买、谁该跳过、替代款。
9. 图片来源、样品来源、联盟披露、更新日志。
10. FAQ。

#### 评分体系（默认权重）

| 维度 | 权重 |
|---|---:|
| Fit & Comfort | 20% |
| Performance | 25% |
| Weight & Packability | 15% |
| Durability | 15% |
| Weather Protection | 10% |
| Value | 15% |
| **合计** | **100%** |

不同品类可调整权重，但必须在页面公开。评分不得因佣金、品牌合作或赠送样品而改变。

#### 最低测试标准

- 徒步鞋/越野跑鞋：至少 14 天或 50km，覆盖至少 3 种路况/天气。
- 背包：至少 3 次 4 小时以上负重徒步，记录贴合、肩带、透气、晃动。
- 冲锋衣：至少 3 次降雨/强风环境使用；无法实雨测试时明确说明。
- 登山杖、头灯、净水器、露营装备：至少 3 次真实使用场景。
- 所有样品来源（自购/借测/品牌提供）必须披露。

### 8.9 Guides 指南页

用于承接非路线、非单品的高意图信息词：

- `what to pack for hiking in china`
- `do you need a guide to hike in china`
- `how much does it cost to hike in china`
- `best time to hike in china`
- `china hiking visa and permits`

模板要求：

- 首段 50–80 字给出直接答案。
- 目录、步骤、表格、清单、FAQ。
- 链接到相关路线和装备页。
- 来源、更新时间、作者。
- 指南与路线页不得重复同一主关键词。

### 8.10 搜索页

- 顶部搜索框、结果数量、分组（Routes / Gear / Guides）。
- 支持按标题、摘要、关键词匹配。
- 空结果页给出热门路线、装备品类和 Newsletter。
- 搜索页默认 `noindex, follow`。
- 记录 `search` 事件和搜索词，供内容团队发现需求。

### 8.11 作者页与信任页面

#### 作者页

- 姓名、头像、所在地、语言、户外经验、认证/培训、常驻路线、已发布内容、社交链接。
- 不接受匿名作者；笔名也需有真实背景说明。

#### About / Editorial Policy / How We Test / Affiliate Disclosure

必须明确写出：

- 谁在写、谁在审、谁负责事实核查。
- 信息如何获取，官方来源如何引用。
- 装备是否自购、借测或品牌送测。
- 联盟佣金如何产生，是否影响排名。
- 纠错与更新机制。
- 路线安全免责声明。

#### Contact

- 一般联系、纠错、品牌合作、媒体采访四个主题。
- 表单防垃圾、隐私同意、成功/失败提示。

---

## 9. 核心功能需求

### 9.1 搜索与筛选

| ID | 功能 | 优先级 | 要求 |
|---|---|---|---|
| F-01 | 全站搜索 | P0 | 支持路线、装备、指南；键盘可操作；结果页可分享 |
| F-02 | 路线筛选 | P0 | 区域、天数、难度、最佳月份、是否需许可、是否适合新手 |
| F-03 | 装备筛选 | P0 | 品类、用途、预算、重量、性别/尺码、是否防水 |
| F-04 | 筛选 URL 同步 | P1 | 筛选条件写入 query string，可回退/分享；筛选页 noindex |
| F-05 | 排序 | P1 | 最新更新、难度、时长、评分 |
| F-06 | 空状态 | P0 | 提供清除筛选和推荐内容 |

### 9.2 Newsletter

- 支持首页、文章底部、页脚、退出意图（可选）多个入口。
- 字段：Email、可选 First name、隐私同意。
- 双重确认（double opt-in）建议启用。
- 欢迎邮件：品牌介绍 + 最受欢迎 3 条路线 + 装备测试方法。
- 所有表单记录来源页面和 UTM。
- 频率：每 2 周 1 封，内容为路线灵感、装备更新和季节提醒。

### 9.3 Route Finder（P1）

用户通过 4 个问题获得推荐：

1. 你在哪个区域 / 想去哪里？
2. 有多少天？
3. 你的体能/经验？
4. 计划何时出发？

输出 3 条匹配路线，并显示“为什么匹配”。MVP 可先用筛选页替代，P1 再做向导式体验。

### 9.4 Gear Compare（P1）

- 在品类页和单品页提供 `Add to compare`。
- 最多对比 4 款。
- 字段：价格、重量、评分、防水、适合脚型/体型、优缺点、适用场景、购买链接。
- 对比状态存 localStorage，不要求登录。
- 对比页 URL 可分享；若大量组合造成薄页面，MVP 只开放预置高意图对比页并 `noindex` 动态组合页。

### 9.5 收藏与清单（P1）

- 收藏路线、装备和指南。
- 路线装备清单可勾选，状态存 localStorage。
- 不要求注册；提供清除全部。
- 为后续账号同步预留数据结构。

### 9.6 联盟链接与转化追踪

- 每个联盟链接包含：`merchant`、`product_id`、`placement`、`region` 参数或跳转层。
- 链接使用 `rel="sponsored nofollow"`（新窗口打开可选）。
- 链接旁显示简短披露或页面级披露。
- 价格与库存显示“last checked”日期；无法实时更新时避免承诺实时价格。
- 不伪造折扣、倒计时或库存紧张。

---

## 10. 内容体系与编辑规范

### 10.1 首发内容结构

#### 路线区域（首发 7 个）

1. Great Wall（Beijing/Hebei）
2. Hunan（Zhangjiajie/Tianmen Mountain）
3. Anhui（Huangshan）
4. Yunnan（Tiger Leaping Gorge/Yubeng）
5. Sichuan（Yading/Mount Emei）
6. Shaanxi（Mount Hua）
7. Jilin（Changbai Mountain）

> Tibet、新疆和川西高海拔长线放在 Wave 2/3，待许可、向导与安全信息完成官方核验后再发布。

#### 首批 12 条线路（按国际徒步者习惯排序）

| 排名 | 区域 | 线路 | 关键词方向 |
|---:|---|---|---|
| 1 | Hunan | Zhangjiajie National Forest Park | `zhangjiajie national forest park hiking route` |
| 2 | Great Wall | Jinshanling–Simatai | `jinshanling to simatai great wall hike` |
| 3 | Anhui | Huangshan | `huangshan hiking guide` |
| 4 | Yunnan | Tiger Leaping Gorge | `tiger leaping gorge trek itinerary` |
| 5 | Hunan | Tianmen Mountain | `tianmen mountain hiking route` |
| 6 | Shandong | Mount Tai | `mount tai sunrise hike` |
| 7 | Shaanxi | Mount Hua | `mount hua hiking guide` |
| 8 | Sichuan | Yading | `yading nature reserve hiking` |
| 9 | Sichuan | Mount Emei | `mount emei hiking guide` |
| 10 | Jiangxi | Wugong Mountain | `wugong mountain trail` |
| 11 | Yunnan | Yubeng | `yubeng trek itinerary` |
| 12 | Jilin | Changbai Mountain | `changbai mountain hiking` |

> 完整排序、评分维度、进阶线路与 2bulu 数据说明见 `docs/china-routes-ranking.md` 和 `docs/china-routes-ranking.csv`。上线前必须逐条核验开放状态、许可、向导要求、天气窗口与救援信息；无法核验的线路不发布。

#### 首批 6 个装备品类

1. Hiking Boots
2. Daypacks & Backpacks
3. Waterproof Hiking Jackets
4. Trekking Poles
5. Headlamps
6. Water Filters & Treatment

#### 首批 12 篇装备评测

以实际采购/借测型号为准。优先覆盖每个品类 2 款：

- Hiking Boots：宽脚款、轻量防水款
- Backpacks：22L 日包、50–65L 多日包
- Rain Jackets：轻量硬壳、预算硬壳
- Trekking Poles：折叠款、可调长度款
- Headlamps：轻量充电款、长续航电池款
- Water Filters：挤压式、重力式

### 10.2 路线页内容标准

每个路线页发布前必须通过：

- [ ] 标题包含线路名与地区
- [ ] 一句话结论
- [ ] Route Snapshot 完整，未知项标注 `Not confirmed`
- [ ] 每日行程与关键路口
- [ ] 进出交通与最后补给点
- [ ] 许可、预约、向导与开放季节
- [ ] 最佳月份和天气风险
- [ ] 信号、救援、保险和撤离线
- [ ] 至少 5 张原创/授权图片，带地点说明
- [ ] 至少 1 个地图或海拔图
- [ ] 至少 8 个 FAQ
- [ ] 至少 3 个内部链接
- [ ] 来源、作者、核验日期、下次复核日期
- [ ] 编辑复核

### 10.3 装备页内容标准

每个评测发布前必须通过：

- [ ] 明确测试周期、地点、天气、使用者背景
- [ ] 评分与权重公开
- [ ] 至少 3 张原创实拍图
- [ ] 优点/缺点具体且可验证
- [ ] 明确“适合谁 / 不适合谁”
- [ ] 价格区间和最后检查日期
- [ ] 至少 2 个替代款
- [ ] 样品来源和联盟披露
- [ ] 至少 1 条相关路线或使用场景内链
- [ ] 作者与审稿人

### 10.4 编辑生产流程

```text
关键词与需求池
→ 内容 Brief（主词、用户问题、证据要求、内链）
→ 实地/测试计划
→ 素材与数据回收
→ 初稿
→ 事实核查（许可、交通、价格、型号）
→ 编辑与 SEO 复核
→ 发布
→ 30 天数据复盘
→ 90 / 180 天更新
```

### 10.5 更新制度

| 内容类型 | 价格/库存检查 | 信息复核 | 全面重测 |
|---|---|---|---|
| 路线页 | 不适用 | 每 6 个月；旺季前额外复核 | 每年或重大变化时 |
| 装备评测 | 每 3 个月 | 每 6 个月 | 每年或产品换代时 |
| 品类 Top Picks | 每 3 个月 | 每 6 个月 | 每年 |
| 政策/许可指南 | 每月检查官方来源 | 每 3 个月 | 规则变化时立即 |
| FAQ/榜单 | 随主页面更新 | 每 6 个月 | 每年 |

更新后必须修改 `dateModified` 和页面更新日志，禁止只改日期不改内容。

### 10.6 E-E-A-T 与 AI 使用政策

- 所有内容必须有真实作者和审稿人。
- 实地经验、测试记录、照片和失败经验优先于泛化总结。
- 不编造亲测、里程、天气、价格、库存、评分和用户评价。
- AI 可用于提纲、资料整理、语法润色和初译，但不能替代实地经验与事实核查。
- 涉及许可、安全、医疗、保险和边境政策的内容必须链接官方/权威来源。
- 每篇文章提供纠错入口；重大错误 48 小时内修正并记录。

---

## 11. SEO 策略与关键词分档

### 11.1 策略原则

1. **前 6 个月主攻 T2/T3 中长尾**：优先获得可排名的具体需求，不把希望押在竞争极高的 T1 词上。
2. **一个主关键词只对应一个 canonical URL**：避免路线页、指南页、榜单页自相残杀。
3. **Pillar / Cluster**：以 `Hiking in China` 和 `Gear` 为两大支柱，区域页、路线页、品类页、评测页向下拆分。
4. **先满足意图，再追求排名**：路线词的“搜索意图”是计划行程；装备词的“搜索意图”是比较和购买。
5. **结构化内容**：结论前置、表格、清单、FAQ、来源、更新时间，兼顾 Google 与传统搜索、AI 摘要引用。

### 11.2 关键词分档

| 档位 | 名称 | 作用 | 竞争 | 典型词 | 上线节奏 |
|---|---|---|---|---|---|
| T1 | Head / Authority | 定义主题、建立权威、承接大流量 | 高 | `china hiking`, `hiking in china`, `hiking gear` | 页面先建，排名 6–12 个月 |
| T2 | Core / Money | 核心品类与区域词，商业与规划意图强 | 中高 | `best hikes in china`, `best hiking boots`, `yunnan hiking routes` | 0–6 个月重点 |
| T3 | Mid-tail / Specific | 具体线路、具体型号、具体目的地 | 中 | `tiger leaping gorge trek itinerary`, `salomon x ultra gtx review` | 0–3 个月重点 |
| T4 | Long-tail / Question | 问题、比较、故障排查、购买疑问 | 低至中 | `can you hike tiger leaping gorge without a guide`, `hiking boots vs trail runners` | 与对应页面同步，长期补充 |

#### T1 示例

- `china hiking`
- `hiking in china`
- `china trekking`
- `best hikes in china`
- `hiking gear`
- `backpacking gear`
- `outdoor gear reviews`

#### T2 示例

- `best multi day hikes in china`
- `great wall hiking routes`
- `yunnan hiking routes`
- `sichuan hiking routes`
- `best hiking boots for wide feet`
- `best daypacks for hiking`
- `best waterproof hiking jackets`
- `best ultralight tents`

#### T3 示例

- `tiger leaping gorge trek itinerary`
- `yubeng village hiking guide`
- `jiankou great wall hike`
- `siguniang dafeng hike`
- `ganden to samye trek`
- `osprey talon 22 review`
- `sawyer squeeze review`
- `patagonia torrentshell 3l review`

#### T4 示例

- `is hiking in china safe`
- `do you need a guide to hike in china`
- `can you hike tiger leaping gorge without a guide`
- `best time to visit yunnan for hiking`
- `zhangjiajie vs huangshan`
- `hiking boots vs trail runners`
- `are trekking poles worth it`
- `how to choose hiking boots`

> 完整关键词库、意图、目标 URL、优先级和上线波次见 `docs/seo-keywords.csv`。

### 11.3 关键词到页面类型映射

| 关键词意图 | 页面类型 | 示例 |
|---|---|---|
| 想了解中国徒步全貌 | Pillar Page | `/hiking-in-china/` |
| 找“最佳”清单 | 榜单页 | `/hiking-in-china/best-hikes/` |
| 找某区域线路 | 区域页 | `/hiking-in-china/yunnan/` |
| 找某条线路怎么走 | 路线详情页 | `/hiking-in-china/yunnan/tiger-leaping-gorge/` |
| 找装备品类怎么买 | 品类页 | `/gear/hiking-boots/` |
| 找某型号值不值得买 | 单品评测 | `/reviews/sawyer-squeeze/` |
| 两款产品怎么选 | 对比页 | `/compare/a-vs-b/` |
| 找方法/解释/清单 | 指南页 | `/guides/how-to-choose-hiking-boots/` |
| 找具体疑问的答案 | 页面 FAQ 或指南 | 路线页 FAQ / `/guides/china-hiking-permits/` |

### 11.4 On-page 模板

| 页面 | Title 模板 | Meta Description 模板 |
|---|---|---|
| 路线页 | `{Route} Hiking Guide: Itinerary, Difficulty & Best Season` | `Plan the {Route} hike with a detailed itinerary, difficulty, access, permits, and the best time to go. Last verified {Month Year}.` |
| 区域页 | `{Region} Hiking Guide: Best Trails, When to Go & Logistics` | `Discover the best hikes in {Region}, with route comparisons, seasonality, transport, permits, and practical planning advice.` |
| Pillar | `Hiking in China: Routes, Permits, Seasons & Planning Guide` | `A practical guide to hiking in China, including the best routes, regional differences, permits, transport, safety, and what to pack.` |
| 品类页 | `Best {Category} for Hiking ({Year}): Tested & Compared` | `We tested and compared the best {category} for {use case}, with picks for budget, weight, fit, and durability.` |
| 单品页 | `{Product} Review: Field-Tested Verdict & Alternatives` | `Hands-on {Product} review with test notes, scores, pros and cons, who it suits, and better alternatives.` |
| 指南页 | `{Question/Problem}: {Specific Answer}` | `{Direct answer} plus step-by-step guidance, common mistakes, and practical tips from luzhe.` |

### 11.5 内链规则

- 路线页 → 区域页（1 次）、装备品类（3–5 次）、相关路线（3–5 次）、Pillar（1 次）。
- 区域页 → 区域内所有路线、Pillar、相关指南。
- 装备评测 → 品类页（1–2 次）、替代款（2–3 次）、相关路线/场景（1–2 次）。
- 品类页 → 每个入选项的评测页、对比页、相关指南。
- 指南页 → 至少 2 个路线/装备 Hub。
- 每个页面至少 3 个上下文内链；禁止只放页脚链接。
- 锚文本自然描述目标内容，不重复堆砌完全匹配关键词。

### 11.6 技术 SEO 清单

- 每页唯一 `<title>` 和 meta description。
- canonical 自引用；分页/筛选正确设置。
- XML sitemap 按 `pages`、`routes`、`reviews`、`guides`、`images` 拆分。
- `robots.txt` 允许抓取 CSS/JS/图片，不屏蔽关键资源。
- 结构化数据：
  - `Organization`
  - `WebSite` + `SearchAction`
  - `BreadcrumbList`
  - `Article` / `BlogPosting`
  - `Person`
  - `ItemList`（榜单）
  - `Product` + `Review` 仅在真实测评、真实评分且符合 Google 政策时使用
  - `FAQPage` 仅用于页面真实、可见的 FAQ，不期待一定获得富结果
- 图片：写实文件名、Alt、Caption、响应式 `srcset`、AVIF/WebP、懒加载。
- 分页：可抓取 `<a>` 链接，不依赖 JS 无限滚动。
- 404/301 监控；发布后每周检查死链。
- 国际站默认英文，`<html lang="en">`；MVP 不做错误的 hreflang。

### 11.7 AEO / GEO（AI 答案引擎）优化

- 每个关键页面开头 2–3 句给出直接结论。
- 使用语义清晰的 H2/H3 和问题式小节标题。
- 表格化“天数 / 难度 / 季节 / 许可 / 预算”等可比信息。
- 提供数字、单位、日期、测试条件和来源，避免模糊表述。
- 维护稳定 URL 和更新时间，让 AI 能准确引用。
- 品牌事实统一：About、作者页、Contact、社交资料、Schema 中一致。
- 不批量制造“AI 摘要农场”；优先原创数据、测试记录和实地照片。

### 11.8 外链与数字 PR

优先级从高到低：

1. **原创数据报告**：China Hiking Season Calendar、China Trek Permit Tracker、Gear Weight & Price Index。
2. **当地向导/户外俱乐部合作**：提供清晰的线路页面和被引用信息，不交换隐藏链接。
3. **装备品牌产品测试**：以编辑独立性为前提，争取品牌资源页/媒体页提及。
4. **行业媒体与户外社区**：向 Reddit、户外论坛、户外播客提供真实数据和专家观点；不刷链接。
5. **记者资源页**：提供可引用的数据、作者介绍和媒体联络。

禁止：购买 PBN、批量目录、评论垃圾、隐藏链接、伪造作者和虚假测试。

---

## 12. CMS 与数据模型

### 12.1 CMS 角色

| 角色 | 权限 |
|---|---|
| Admin | 所有权限、用户、发布设置、跳转规则 |
| Editor | 创建/编辑/发布所有内容、审稿 |
| Author | 创建和编辑自己的内容，不能直接发布 |
| Reviewer | 事实核查、评论、批准 |
| SEO | 编辑 metadata、slug、内链、sitemap、redirect |
| Affiliate Ops | 维护联盟链接、价格检查和商家字段 |

### 12.2 Route 模型

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `title` | Text | 是 | 线路名 |
| `slug` | Slug | 是 | 唯一 |
| `region` | Reference | 是 | 区域 |
| `summary` | Textarea | 是 | 1–2 句结论 |
| `heroImage` | Image | 是 | 原创/授权，带 Alt |
| `gallery` | Image[] | 是 | 至少 5 张 |
| `distanceKm` | Number | 是 | 距离 |
| `elevationGainM` | Number | 是 | 爬升 |
| `durationDays` | Number | 是 | 天数 |
| `maxAltitudeM` | Number | 否 | 最高海拔 |
| `difficulty` | Enum 1–5 | 是 | 难度等级 |
| `bestMonths` | Month[] | 是 | 月份 |
| `permitRequired` | Enum | 是 | No / Yes / Conditional / Unknown |
| `guideRequired` | Enum | 是 | 同上 |
| `startPoint` / `endPoint` | Geo/Text | 是 | 起点/终点 |
| `cellCoverage` | Text | 是 | 信号说明 |
| `itinerary` | Portable Text/Array | 是 | 每日行程 |
| `gettingThere` | Rich Text | 是 | 交通 |
| `accessNotes` | Rich Text | 是 | 许可与进入 |
| `safetyNotes` | Rich Text | 是 | 风险与应急 |
| `gearList` | Reference[] | 是 | 关联装备 |
| `faq` | FAQ[] | 是 | 问题与答案 |
| `sources` | URL[] | 是 | 来源 |
| `author` / `reviewer` | Reference | 是 | 作者/审稿 |
| `publishedAt` / `lastVerifiedAt` / `nextReviewAt` | Date | 是 | 日期 |
| `seoTitle` / `seoDescription` | Text | 是 | SEO 字段 |
| `ogImage` | Image | 是 | 分享图 |
| `status` | Draft/Review/Published | 是 | 状态 |

### 12.3 GearItem 模型

| 字段 | 必填 | 说明 |
|---|---|---|
| `brand` / `model` / `slug` | 是 | 产品身份 |
| `category` | 是 | 品类 |
| `priceRange` / `currency` / `priceCheckedAt` | 是 | 价格信息 |
| `weightG` | 是 | 重量（克） |
| `testedDays` / `testedDistanceKm` / `testConditions` | 是 | 测试记录 |
| `sampleSource` | 是 | Self-purchased / Brand sample / Borrowed |
| `scores` | 是 | 各维度分数与权重 |
| `pros` / `cons` | 是 | 2–5 条 |
| `verdict` | 是 | 结论 |
| `bestFor` / `notFor` | 是 | 适合/不适合 |
| `alternatives` | 是 | 替代款引用 |
| `affiliateLinks` | 否 | 商家、地区、URL、跟踪参数 |
| `gallery` | 是 | 实拍图 |
| `author` / `lastUpdatedAt` | 是 | 作者与更新 |

### 12.4 其他模型

- `Region`：名称、简介、hero、季节、交通、路线引用、FAQ。
- `Guide`：标题、摘要、正文、步骤、FAQ、来源、作者。
- `Category`：名称、购买指南、Top Picks、FAQ。
- `Author`：姓名、简介、经验、照片、社交链接。
- `FAQ`：问题、答案、关联页面。
- `Redirect`：旧 URL → 新 URL。
- `SiteSettings`：导航、页脚、全局 metadata、披露文案。

### 12.5 发布校验

发布按钮触发前强制检查：

- slug 唯一且符合规范
- SEO title / description 已填写
- 至少 1 张图片有 Alt
- 作者和审稿人已设置
- 路线核验日期已设置；超过 180 天则显示过期警告
- 至少 3 个内部链接
- FAQ 非空
- 联盟链接必须带披露和跟踪参数

---

## 13. 技术方案与非功能需求

### 13.1 推荐技术栈（可按团队能力调整）

| 层 | 推荐 |
|---|---|
| 前端 | Next.js（App Router）+ TypeScript |
| 样式 | Tailwind CSS + 自定义 Design Tokens |
| CMS | Payload CMS / Sanity / Strapi 三选一 |
| 数据库 | PostgreSQL（自托管 CMS）或 CMS 内置 |
| 部署 | Vercel / Cloudflare |
| 图片 | Cloudinary / Cloudflare Images / Next Image |
| 搜索 | 初期数据库全文搜索；内容 > 300 页后接 Algolia / Meilisearch |
| 分析 | GA4 + Google Search Console + Bing Webmaster Tools；可选 Plausible 作为隐私友好方案 |
| 邮件 | ConvertKit / Beehiiv / Mailchimp 等 |
| 错误监控 | Sentry |
| 表单保护 | Cloudflare Turnstile / hCaptcha + 服务端限流 |

### 13.2 渲染与缓存策略

- 首页、Pillar、区域页、路线页、装备页、指南页：SSG + ISR。
- 搜索页、筛选结果页：CSR 或 SSR，`noindex`。
- 内容发布后触发按路径/标签 revalidate。
- 图片、JS、CSS 走 CDN。
- 首屏 Hero 图片预加载；其余图片懒加载。

### 13.3 性能预算

| 指标 | 目标 |
|---|---|
| LCP（p75，移动端） | ≤ 2.5s |
| INP（p75） | ≤ 200ms |
| CLS（p75） | ≤ 0.1 |
| Lighthouse Mobile Performance | ≥ 90 |
| 首屏 JS（gzip） | ≤ 180KB |
| Hero 图片（首屏） | ≤ 250KB，优先 AVIF/WebP |
| 字体文件 | ≤ 2 个，子集化，`font-display: swap` |

### 13.4 安全与稳定性

- 全站 HTTPS，HSTS。
- CSP、X-Content-Type-Options、Referrer-Policy、Permissions-Policy。
- 表单服务端校验、限流、防机器人。
- 联盟跳转链接集中管理，防止开放重定向。
- 每日数据库备份，保留 30 天。
- CMS 账号强制 2FA。
- 依赖每月检查安全更新。

### 13.5 可访问性

- 目标：WCAG 2.2 AA。
- 语义化 HTML；一个页面只有一个 H1。
- 图片 Alt、表格 Caption、表单 Label、错误提示与字段关联。
- 手风琴、弹窗、抽屉焦点管理。
- 不用颜色单独表达难度、风险或成功/失败。
- 键盘完整可达；屏幕阅读器测试核心流程。

---

## 14. 数据分析与埋点

### 14.1 工具

- GA4（或 Plausible）
- Google Search Console
- Bing Webmaster Tools
- CMS 内容与更新报表
- 联盟后台
- 邮件平台

### 14.2 核心事件

| 事件名 | 触发条件 | 关键参数 |
|---|---|---|
| `view_route` | 路线页浏览 | route_id, region, difficulty |
| `view_gear` | 评测页浏览 | product_id, category |
| `route_filter` | 使用筛选 | filter_name, filter_value |
| `search` | 提交搜索 | query, result_count |
| `save_item` | 收藏 | item_type, item_id |
| `newsletter_submit` | 提交订阅 | placement, page_path |
| `newsletter_success` | 订阅成功 | placement, page_path |
| `affiliate_click` | 点击联盟链接 | product_id, merchant, placement |
| `partner_lead_click` | 点击向导/服务线索 | partner_id, route_id |
| `compare_add` | 加入对比 | product_id |
| `outbound_click` | 其他外链点击 | domain, target_url |
| `faq_open` | 打开 FAQ | question, page_path |

### 14.3 核心报表

- 内容漏斗：曝光 → 点击 → 有效阅读 → 内链点击 → 订阅/联盟点击。
- 关键词报表：按 T1/T2/T3/T4 分档统计排名、点击、CTR。
- 内容衰减：90 天流量下降 > 30% 的页面进入更新队列。
- 转化报表：按页面类型、区域、装备品类统计订阅和联盟点击。
- 搜索无结果词：每周导出，进入内容需求池。

---

## 15. 合规、风险与免责声明

| 风险 | 说明 | 控制措施 |
|---|---|---|
| 线路安全信息错误 | 可能导致受伤、被困或违法进入 | 官方来源 + 实地核验 + 核验日期 + 醒目免责声明 + 纠错入口 |
| 许可/边境政策变化 | 外国游客进入限制可能变化 | 月度检查；路线页显示 `Last verified`；条件不明写 `Not confirmed` |
| 装备测试夸大 | 损害信任并带来责任 | 公开测试条件、样品来源、评分权重；不声称未做过的测试 |
| 联盟披露不足 | 违反广告披露规则 | 每篇商业内容顶部与链接附近披露；使用 `rel=sponsored` |
| 图片版权 | 模板图和网络图侵权风险 | 只用原创、购买授权、品牌授权素材；保存授权记录 |
| 隐私合规 | GDPR/CCPA/Cookie 等 | Cookie 同意、隐私政策、数据最小化、可撤回 |
| 医疗/安全建议边界 | 不能替代专业医疗或救援建议 | 明确免责声明；涉及高海拔/极端环境时建议咨询专业人士 |
| SEO 薄内容 | 批量低质页导致站点质量下降 | 每页满足最低信息量；低意图筛选/搜索页 noindex |

---

## 16. 里程碑与交付计划

### Phase 0：策略与内容准备（第 1–2 周）

- 确认品牌名、域名、主体、联系邮箱
- 确认 CMS、技术栈和联盟计划
- 完成 4 个首发区域的关键词与路线清单
- 制定路线与评测模板
- 确定视觉资产拍摄/采购计划

### Phase 1：设计与开发（第 3–6 周）

- 完成 Design System 和高保真首页、路线页、品类页、评测页
- 搭建 CMS 数据模型
- 开发全局组件、搜索、筛选、Newsletter、SEO 基础
- 接入分析、Search Console、Sitemap
- 完成性能与可访问性基线

### Phase 2：MVP 内容生产（第 6–10 周）

- 发布 12 条路线
- 发布 6 个装备品类页
- 发布 12 篇评测
- 发布 5 篇 Guides
- 完成 About、Editorial Policy、How We Test、Affiliate Disclosure、Contact
- 编辑事实核查与法律审阅

### Phase 3：上线与验证（第 10–12 周）

- 全站 QA、重定向、结构化数据、死链检查
- 提交 sitemap 到 Google/Bing
- 上线首批数字 PR 内容
- 运行 30 天数据观察
- 修复收录、点击、体验和内容缺口

### Phase 4：增长（第 4–6 个月）

- 扩展到 80 个内容页
- 上线 Route Finder、Gear Compare、作者/合作线索
- 发布 1 个原创数据报告
- 优化 Top 20 页面
- 建立 3 个月内容的更新节奏

### Phase 5：规模化（第 7–12 个月）

- 扩展到 140 个内容页
- 增加 Xinjiang、Guangxi、Fujian、Zhejiang 等区域
- 测试 Newsletter 赞助、向导合作和品牌合作
- 评估中文站或多语言扩展

---

## 17. 上线验收清单

### 产品与体验

- [ ] 首页、Pillar、区域、路线、装备品类、评测、指南、搜索、作者、政策页全部可用
- [ ] 桌面、平板、移动端无横向溢出、遮挡和按钮失效
- [ ] 导航、搜索、筛选、FAQ、Newsletter、联盟链接全部测试通过
- [ ] 所有空状态、错误状态、加载状态有明确反馈
- [ ] 无模板占位文案、无 Lorem Ipsum、无死链、无空模块

### 内容与信任

- [ ] 每条路线有 Route Snapshot、来源、作者、核验日期
- [ ] 每篇评测有测试记录、评分权重、样品来源
- [ ] 所有专业信息有来源或明确标注编辑判断
- [ ] 所有联盟链接有关联披露
- [ ] 所有图片有授权记录和 Alt
- [ ] 纠错入口可用

### SEO

- [ ] 每页唯一 Title、Meta、Canonical、OG 图
- [ ] Sitemap、Robots、404、301 正常
- [ ] 结构化数据通过 Rich Results Test / Schema Validator
- [ ] 每页至少 3 个上下文内链
- [ ] 搜索/筛选页 noindex
- [ ] GSC、Bing、GA4 验证完成

### 性能与可访问性

- [ ] Core Web Vitals 达到目标
- [ ] Lighthouse Mobile Performance ≥ 90
- [ ] 键盘完成主要流程
- [ ] 屏幕阅读器检查核心页面
- [ ] 对比度、焦点态、表单错误提示合格

### 数据与运营

- [ ] 关键事件埋点验证
- [ ] Newsletter 双重确认与欢迎邮件测试
- [ ] CMS 角色和发布校验测试
- [ ] 备份、监控、告警、错误日志可用
- [ ] 前 30 天内容更新与复盘负责人已确定

---

## 18. 待确认事项

1. 品牌正式名称、Logo、域名和联系主体。
2. 首发是否确定为 Great Wall、Yunnan、Sichuan、Tibet 四个区域。
3. 首批线路由谁实地核验，预算和拍摄周期是多少。
4. 装备评测是自购、借测还是品牌送测为主；是否设置测试预算。
5. 联盟计划与目标市场（亚马逊美/英/德、品牌官网、其他联盟）。
6. 是否在首版加入向导/旅行社线索业务；如加入，需要筛选与免责机制。
7. CMS 与技术栈最终选择。
8. 是否有现成原创图片库；没有时先采购授权图还是延后部分区域。
9. 是否需要中文内容作为内部资料库，但首发只发布英文。
10. 数据合规目标地区（GDPR / UK GDPR / CCPA / 其他）。

---

## 19. 附录

### 19.1 首页线框示意

```text
┌──────────────────────────────────────────────────────────────┐
│  [Logo]   Trails   Gear   Guides   About      Search  [CTA]  │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  FIELD-VERIFIED CHINA HIKING                                │
│  Hike China with confidence.        Featured Route           │
│  Subheadline...                     Tiger Leaping Gorge      │
│  [Explore China Routes] [Browse Gear]  7 days · Moderate     │
│                                      [Route card]            │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│  Field-verified   China-specific   Tested gear   Updated     │
├──────────────────────────────────────────────────────────────┤
│  Featured Routes                                            │
│  [Card]             [Card]             [Card]                │
├──────────────────────────────────────────────────────────────┤
│  Why luzhe                │  Field photo / map               │
├──────────────────────────────────────────────────────────────┤
│  Explore by Region                                            │
│  Great Wall   Yunnan   Sichuan   Tibet   Zhangjiajie   ...    │
├──────────────────────────────────────────────────────────────┤
│  Gear Top Picks                                              │
│  [Category]          [Category]          [Category]          │
├──────────────────────────────────────────────────────────────┤
│  Latest Guides        [Guide]  [Guide]  [Guide]              │
├──────────────────────────────────────────────────────────────┤
│  Dark Newsletter Banner                                      │
├──────────────────────────────────────────────────────────────┤
│  FAQ                                                         │
├──────────────────────────────────────────────────────────────┤
│  Footer                                                      │
└──────────────────────────────────────────────────────────────┘
```

### 19.2 路线页线框示意

```text
┌──────────────────────────────────────────────────────────────┐
│ Breadcrumb                                                   │
│ H1 Route Name                 Last verified · Difficulty     │
│ Hero image + short verdict + [Save] [Jump to itinerary]      │
├──────────────────────────────────────────────────────────────┤
│ Route Snapshot (table)                                       │
├───────────────────────┬──────────────────────────────────────┤
│ Main content          │ Sticky sidebar                       │
│ - Why go              │ - At a glance                        │
│ - Map & elevation     │ - Best season                        │
│ - Route options       │ - Permits                            │
│ - Day-by-day          │ - Packing list                       │
│ - Getting there       │ - Newsletter                         │
│ - Permits & access    │                                      │
│ - Weather             │                                      │
│ - Safety              │                                      │
│ - FAQ                 │                                      │
│ - Sources / updates   │                                      │
├───────────────────────┴──────────────────────────────────────┤
│ Related routes + Related gear                                │
└──────────────────────────────────────────────────────────────┘
```

### 19.3 关键词库文件

完整分档关键词、搜索意图、目标页面、优先级和上线波次见：

`docs/seo-keywords.csv`

该文件可直接导入 Google Sheets、Airtable 或项目管理工具，作为内容排期和关键词映射的唯一事实来源。

### 19.4 名山与线路排序文件

- 分析报告：`docs/china-routes-ranking.md`
- 结构化数据：`docs/china-routes-ranking.csv`
- Wave 1 核验报告：`docs/wave1-verification.md`
- Wave 1 核验数据：`docs/wave1-verification.csv`
- Wave 1 英文 Brief：`docs/wave1-briefs.md`
- Wave 1 英文页面初稿：`docs/wave1-drafts.md`

上述文件用于确定线路页首发顺序、2bulu 轨迹核验清单、官方预约/许可信息、英文线路命名和首批页面文案；Wave 1 核验日期为 2026-12-29，发布前需按页面检查清单再次复核动态政策。
