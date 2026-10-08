import { BILIBILI_URL, DRIVE_URL, EMAIL, GITHUB_URL } from "@/lib/site";
export default function Contact() {
  return (
    <footer id="contact" className="pf-contact">
      <div className="pf-shell">
        <div className="pf-section-heading">
          <p className="pf-kicker">CONTACT / 联系</p>
          <span>期待下一次创作。</span>
        </div>
        <div className="pf-contact-grid">
          <div>
            <h2>
              一起，
              <br />
              做出好作品。
            </h2>
            <a className="pf-email" href={`mailto:${EMAIL}`}>
              {EMAIL} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="pf-contact-links">
            <a href={DRIVE_URL} target="_blank" rel="noopener noreferrer">
              网盘作品资料 <span aria-hidden="true">↗</span>
              <small>百度网盘 · 提取码 1234</small>
            </a>
            <a href={BILIBILI_URL} target="_blank" rel="noopener noreferrer">
              哔哩哔哩 <span aria-hidden="true">↗</span>
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub / 工具探索 <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="pf-bottom">
          <span>© 2026 WANGYU</span>
          <span>视频动画制作 / 流程与技术 / AIGC</span>
          <a href="#main-content">回到顶部 ↑</a>
        </div>
      </div>
    </footer>
  );
}
