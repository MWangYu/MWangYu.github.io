# 王玉作品集

2026 求职作品集本地预览版。职业定位：视频动画制作 × 制作流程与技术实现 × AIGC 内容生产。

正式域名 https://wyucn.com 。当前改版在 `codex/portfolio-2026` 分支，仅同步代码，尚未发布。`main` 上的 GitHub Actions 会部署 GitHub Pages；合并前须由王玉确认预览。

## 页面与内容

首页：作品精选视频、四个核心案例、两个补充案例、制作背景与联系。

独立案例：海豚奇兵、时光小镇、海豚课程动画、蓝莓概念广告、品牌与产品动效、AI 制作工作流。内容统一维护于 `src/data/portfolio.ts`，联系方式与域名维护于 `src/lib/site.ts`。

保留已有 Next.js 16 / React 19 / TypeScript / Tailwind CSS 4，采用 App Router 静态导出。首页恢复原版全屏视频英雄页、GSAP 标题归位与签名书写；内容区采用原生滚动，无预加载遮罩或自定义光标。原有未使用组件保留作历史参考。

## 开发与预览

```bash
npm install
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

构建产物为 `out/`，应使用支持目录 `index.html` 和视频 Range 请求的静态服务器预览。项目页已在构建时生成，使用尾部斜杠。修改 Next.js API 前先阅读
ode_modules/next/dist/docs/`。

视频点击后才加载，采用原生 controls、移动端内联播放、离屏暂停及单视频播放。网站版本为压缩预览，原始视频保留在本地素材目录。蓝莓广告按现存 480p 显示；海豚奇兵为无配音音效的个人镜头精选，非完整 PV。

## 内容与发布约束

- 内部 AI 人力变化为测试结果，不代表正式量产；持续使用人数为约 7—8 人。
- 新整理的网盘展示目录目前在本地，尚未上传云端。网站网盘入口仍指向用户提供的原有分享。
- 两版 PDF 简历保留在本地展示目录，不随公开仓库上传私人联系方式。
- 新增封面来自原有视频帧，未生成虚构项目画面。

字体为本地加载的 Noto Sans SC 可变字体，覆盖当前页面文字，SIL OFL 许可随源码保留。新增中文文案后运行 `node scripts/update-portfolio-font.mjs` 更新子集；网页浏览和生产构建不请求 Google Fonts。

当前视觉与验收说明见 `docs/作品集改版-2026.md`。旧版设计文档仅作历史参考。
