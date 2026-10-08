import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { films, getFilm } from "@/data/portfolio";
import { DRIVE_URL, SITE_URL } from "@/lib/site";
import Navigation from "@/components/portfolio/Navigation";
import MediaPlayer from "@/components/portfolio/MediaPlayer";
import Contact from "@/components/portfolio/Contact";
export const dynamicParams = false;
export function generateStaticParams() {
  return films.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const film = getFilm((await params).slug);
  if (!film) return {};
  const title = `${film.title}｜${film.subtitle}｜王玉`;
  return {
    title,
    description: film.scope,
    alternates: { canonical: `/projects/${film.slug}/` },
    openGraph: {
      title,
      description: film.scope,
      url: `${SITE_URL}/projects/${film.slug}/`,
      images: [{ url: film.cover, alt: `${film.title}作品画面` }],
      type: "website",
      locale: "zh_CN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: film.scope,
      images: [film.cover],
    },
  };
}
export default async function ProjectPage({ params }: Props) {
  const film = getFilm((await params).slug);
  if (!film) notFound();
  const index = films.indexOf(film);
  const next = films[(index + 1) % films.length];
  return (
    <>
      <a className="pf-skip" href="#main-content">
        跳到主要内容
      </a>
      <Navigation />
      <main id="main-content" className="pf-case" tabIndex={-1}>
        <header className="pf-case-header pf-shell">
          <Link href="/#works" className="pf-back">
            ← 返回精选作品
          </Link>
          <div className="pf-case-heading">
            <div>
              <p className="pf-kicker">
                0{index + 1} / {film.category}
                {film.year ? ` / ${film.year}` : ""}
              </p>
              <h1>{film.title}</h1>
              <p className="pf-case-subtitle">{film.subtitle}</p>
            </div>
            <p className="pf-case-intro">{film.intro}</p>
          </div>
        </header>
        <div className="pf-shell pf-case-media">
          {film.videos.length ? (
            film.videos.map((media) => (
              <MediaPlayer key={media.src} {...media} />
            ))
          ) : (
            <figure className="pf-workflow-cover">
              <div>
                <Image
                  src={film.cover}
                  alt="Post Studio公开展示界面示意"
                  fill
                  sizes="(max-width: 767px) 100vw, 1200px"
                />
              </div>
              <figcaption>
                隔离或脱敏的公开展示界面 / 不代表内部生产数据
              </figcaption>
            </figure>
          )}
        </div>
        <section className="pf-scope pf-shell">
          <p className="pf-kicker">MY ROLE / 本人职责</p>
          <div>
            <h2>{film.role}</h2>
            <p>{film.scope}</p>
          </div>
        </section>
        <section className="pf-case-story pf-shell" aria-label="制作说明">
          {film.sections.map((section, i) => (
            <article key={section.title}>
              <span className="pf-kicker">0{i + 1}</span>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </article>
          ))}
        </section>
        {film.gallery && (
          <section
            className="pf-case-gallery pf-shell"
            aria-label="作品细节与制作过程"
          >
            {film.gallery.map((item) => (
              <figure key={item.src}>
                <div>
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                  />
                </div>
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </section>
        )}
        {film.tools && (
          <section className="pf-shell pf-tool-links">
            <p className="pf-kicker">SUPPORTING LINKS / 公开工具</p>
            <div>
              {film.tools.map((tool) => (
                <a
                  key={tool.href}
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tool.title} ↗
                </a>
              ))}
            </div>
          </section>
        )}
        <div className="pf-shell">
          <a
            href={DRIVE_URL}
            className="pf-drive-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            网盘完整资料 <span>总目录入口 · 提取码 1234 ↗</span>
          </a>
          <Link className="pf-next-project" href={`/projects/${next.slug}/`}>
            <span className="pf-kicker">NEXT / 下一个项目</span>
            <strong>{next.title}</strong>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </main>
      <Contact />
    </>
  );
}
