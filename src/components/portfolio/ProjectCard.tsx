import Image from "next/image";
import Link from "next/link";
import type { Film } from "@/data/portfolio";
export default function ProjectCard({
  film,
  index,
}: {
  film: Film;
  index: number;
}) {
  return (
    <Link className="pf-project-card" href={`/projects/${film.slug}/`}>
      <div className="pf-project-image">
        <Image
          src={film.cover}
          alt={`${film.title}作品画面`}
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
        />
        <span className="pf-project-index">0{index + 1}</span>
        <span className="pf-project-enter" aria-hidden="true">
          ↗
        </span>
      </div>
      <div className="pf-project-meta">
        <p>
          {film.category}
          {film.year && <span>{film.year}</span>}
        </p>
        <h3>
          {film.title}
          <span>{film.subtitle}</span>
        </h3>
        <div className="pf-project-role">{film.role}</div>
      </div>
    </Link>
  );
}
