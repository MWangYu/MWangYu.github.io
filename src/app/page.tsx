import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import Link from "next/link";
import Navigation from "@/components/portfolio/Navigation";
import MediaPlayer from "@/components/portfolio/MediaPlayer";
import ProjectCard from "@/components/portfolio/ProjectCard";
import Contact from "@/components/portfolio/Contact";
import { coreFilms, films } from "@/data/portfolio";
import { DRIVE_URL, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website",
    locale: "zh_CN",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
};
export default function Home() {
  return (
    <>
      <a className="pf-skip" href="#main-content">
        跳到主要内容
      </a>
      <Navigation overlay />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <section id="showreel" className="pf-section pf-shell">
          <div className="pf-section-heading">
            <p className="pf-kicker">01 / SHOWREEL</p>
            <h2>先看影像。</h2>
            <span>视频动画作品精选</span>
          </div>
          <MediaPlayer
            src="/videos/portfolio/showreel-web.mp4"
            poster="/images/portfolio/showreel.webp"
            title="2022—2025 / 制作作品精选"
            note="混剪展示 · 具体职责以各项目说明为准。"
          />
        </section>
        <section id="works" className="pf-section pf-shell">
          <div className="pf-section-heading">
            <p className="pf-kicker">02 / SELECTED WORKS</p>
            <h2>作品背后的制作。</h2>
            <span>四个核心案例</span>
          </div>
          <div className="pf-reading-routes">
            <span>按关注方向阅读</span>
            <p>
              <b>AIGC 内容生产</b>
              <Link href="/projects/blueberry/">蓝莓概念广告 ↗</Link>
              <Link href="/projects/workflow/">AI 工作流 ↗</Link>
            </p>
            <p>
              <b>制作负责人</b>
              <Link href="/projects/haitun-pv/">海豚奇兵 ↗</Link>
              <Link href="/projects/courses/">课程动画 ↗</Link>
            </p>
          </div>
          <div className="pf-project-grid">
            {coreFilms.map((film, index) => (
              <ProjectCard key={film.slug} film={film} index={index} />
            ))}
          </div>
          <div className="pf-more-heading">
            <h3>更多制作实践</h3>
            <p>品牌动效与流程探索，作为能力的补充。</p>
          </div>
          <div className="pf-more-grid">
            {films.slice(4).map((film) => (
              <Link
                key={film.slug}
                href={`/projects/${film.slug}/`}
                className="pf-more-card"
              >
                <div className="pf-more-image">
                  <Image
                    src={film.cover}
                    alt={`${film.title}画面`}
                    fill
                    sizes="(max-width: 767px) 32vw, 25vw"
                  />
                </div>
                <div>
                  <p className="pf-kicker">{film.category}</p>
                  <h3>
                    {film.title}
                    <span aria-hidden="true">↗</span>
                  </h3>
                  <p>{film.intro}</p>
                </div>
              </Link>
            ))}
          </div>
          <a
            className="pf-drive-link"
            href={DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            打开网盘作品资料 <span>百度网盘 · 提取码 1234 ↗</span>
          </a>
        </section>
        <section id="about" className="pf-about">
          <div className="pf-shell">
            <div className="pf-section-heading">
              <p className="pf-kicker">03 / ABOUT</p>
              <h2>
                在制作现场，
                <br />
                让创意持续落地。
              </h2>
            </div>
            <div className="pf-about-grid">
              <div className="pf-about-intro">
                <p>
                  我是王玉，从事视频动画与内容制作。我的工作连接镜头表现、技术实现和制作组织：既完成具体画面，也关注团队如何稳定交付。
                </p>
                <p>
                  2025 年起探索 AIGC、AI 视频、AI Coding
                  与自动化，将新的内容生产方式接入真实制作需求。
                </p>
                <div className="pf-capabilities">
                  {[
                    "二维动画摄影",
                    "AE 动效与合成",
                    "Blender 风格化渲染",
                    "制作统筹与规范",
                    "AIGC 内容生产",
                  ].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="pf-experience">
                <div>
                  <p>2020.11 — 2026.09</p>
                  <h3>猿辅导 · 海豚</h3>
                  <span>视频动画制作 / 2024 年起担任后期组长</span>
                </div>
                <div className="pf-stat-row">
                  <p>
                    <strong>
                      7<small>年</small>
                    </strong>
                    <span>视频动画与内容生产经验</span>
                  </p>
                  <p>
                    <strong>
                      12<small>人</small>
                    </strong>
                    <span>管理过的后期团队峰值</span>
                  </p>
                </div>
                <p className="pf-experience-note">
                  参与真人实拍课程、二维动画课程、原创 IP 动画
                  PV、品牌宣传与产品动效；承担制作规范、排期审核及供应商协作。
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Contact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "王玉",
            url: SITE_URL,
            jobTitle: "视频动画制作与 AIGC 内容生产",
            knowsAbout: [
              "二维动画摄影",
              "后期合成",
              "制作统筹",
              "AIGC 内容生产",
            ],
          }),
        }}
      />
    </>
  );
}
