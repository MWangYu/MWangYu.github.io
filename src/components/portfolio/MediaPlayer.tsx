"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DRIVE_URL } from "@/lib/site";

export default function MediaPlayer({
  src,
  poster,
  title,
  note,
  compact = false,
}: {
  src: string;
  poster: string;
  title: string;
  note: string;
  compact?: boolean;
}) {
  const [activated, setActivated] = useState(false);
  const [failed, setFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!activated || !video.current) return;
    const player = video.current;
    void player.play().catch(() => {
      /* Native controls remain available if autoplay is blocked. */
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) player.pause();
      },
      { threshold: 0 },
    );
    if (frame.current) observer.observe(frame.current);
    return () => {
      observer.disconnect();
      player.pause();
    };
  }, [activated]);
  return (
    <figure className={`pf-player${compact ? " pf-player-compact" : ""}`}>
      <div className="pf-player-frame" ref={frame}>
        {activated ? (
          <video
            ref={video}
            src={src}
            poster={poster}
            controls
            playsInline
            preload="none"
            aria-label={title}
            onError={() => setFailed(true)}
            onPlay={(event) => {
              const current = event.currentTarget;
              document.querySelectorAll("video").forEach((other) => {
                if (other !== current) other.pause();
              });
            }}
          >
            浏览器无法播放此视频，请使用下方网盘入口。
          </video>
        ) : (
          <button
            className="pf-play-button"
            onClick={() => setActivated(true)}
            aria-label={`播放：${title}`}
          >
            <Image
              src={poster}
              alt=""
              fill
              sizes={
                compact
                  ? "(max-width: 600px) 100vw, 856px"
                  : "(max-width: 768px) 100vw, 1200px"
              }
            />
            <span className="pf-play-circle" aria-hidden="true">
              ▶
            </span>
            <span className="pf-play-label">
              播放成片 <span aria-hidden="true">↗</span>
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <strong>{title}</strong>
        <span>{note}</span>
      </figcaption>
      {failed && (
        <p className="pf-media-error" role="alert">
          视频暂时无法加载。
          <button
            onClick={() => {
              setFailed(false);
              video.current?.load();
              void video.current?.play().catch(() => {});
            }}
          >
            重试
          </button>
          ，或
          <a href={DRIVE_URL} target="_blank" rel="noopener noreferrer">
            前往网盘查看
          </a>
          （提取码 1234）。
        </p>
      )}
    </figure>
  );
}
