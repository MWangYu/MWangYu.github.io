"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function Navigation({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const oldOverflow = useRef("");
  const close = () => dialog.current?.close();
  const items = [
    { label: "精选作品", hash: "works" },
    { label: "制作背景", hash: "about" },
    { label: "联系", hash: "contact" },
  ];
  const href = (hash: string) => (pathname === "/" ? `#${hash}` : `/#${hash}`);
  useEffect(
    () => () => {
      document.body.style.overflow = oldOverflow.current;
    },
    [],
  );
  return (
    <header className={`pf-nav${overlay ? " pf-nav-overlay" : ""}`}>
      <Link href="/" className="pf-wordmark" aria-label="王玉作品集首页">
        WANGYU<span>影像与制作</span>
      </Link>
      <nav className="pf-desktop-nav" aria-label="主导航">
        {items.map((item) => (
          <a key={item.hash} href={href(item.hash)}>
            {item.label}
          </a>
        ))}
      </nav>
      <button
        ref={trigger}
        className="pf-menu-button"
        aria-haspopup="dialog"
        aria-controls="portfolio-navigation"
        onClick={() => {
          oldOverflow.current = document.body.style.overflow;
          document.body.style.overflow = "hidden";
          dialog.current?.showModal();
        }}
      >
        菜单 <span aria-hidden="true">＋</span>
      </button>
      <dialog
        ref={dialog}
        id="portfolio-navigation"
        className="pf-menu"
        aria-label="网站导航"
        onClose={() => {
          document.body.style.overflow = oldOverflow.current;
          trigger.current?.focus();
        }}
      >
        <div className="pf-menu-head">
          <span>WANGYU / 导航</span>
          <button onClick={close} autoFocus>
            关闭 ×
          </button>
        </div>
        <nav>
          {items.map((item, index) => (
            <a key={item.hash} href={href(item.hash)} onClick={close}>
              <small>0{index + 1}</small>
              {item.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
        <p>视频动画制作 × 流程与技术 × AIGC</p>
      </dialog>
    </header>
  );
}
