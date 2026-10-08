// Regenerate the locally hosted variable font subset after changing visible text.
// Run with Node.js 20+: node scripts/update-portfolio-font.mjs
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
async function sources(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const contents = await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return sources(path);
      return /\.(tsx|ts)$/.test(entry.name) ? readFile(path, "utf8") : "";
    }),
  );
  return contents.join("");
}
const visibleFiles = [
  "src/app/page.tsx",
  "src/app/projects/[slug]/page.tsx",
  "src/components/Hero.tsx",
  "src/data/portfolio.ts",
];
const text =
  (
    await Promise.all(
      visibleFiles.map((file) => readFile(join(root, file), "utf8")),
    )
  ).join("") + (await sources(join(root, "src/components/portfolio")));
const chars = [
  ...new Set(
    [...text].filter((char) =>
      /[\p{Script=Han}\x20-\x7E。，、：；！？×·—“”《》↑↓↗＋…]/u.test(char),
    ),
  ),
]
  .sort()
  .join("");
const query = new URLSearchParams({
  family: "Noto Sans SC:wght@100..900",
  display: "swap",
  text: chars,
});
const response = await fetch(`https://fonts.googleapis.com/css2?${query}`, {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  },
});
if (!response.ok) throw new Error(`Font CSS returned ${response.status}`);
const css = await response.text();
if ((css.match(/@font-face/g) || []).length !== 1)
  throw new Error(
    "Expected one subset; the requested text may exceed the provider limit.",
  );
if (!css.includes("font-weight: 100 900"))
  throw new Error("Expected a variable font.");
const fontURL = css.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/)?.[1];
if (!fontURL) throw new Error("Font source missing.");
const font = await fetch(fontURL);
if (!font.ok) throw new Error(`Font download returned ${font.status}`);
const bytes = new Uint8Array(await font.arrayBuffer());
if (String.fromCharCode(...bytes.slice(0, 4)) !== "wOF2")
  throw new Error("Expected WOFF2.");
const folder = join(root, "src/app/fonts");
await mkdir(folder, { recursive: true });
await writeFile(join(folder, "portfolio-sc.woff2"), bytes);
console.log(
  `Updated local font: ${chars.length} glyphs, ${bytes.length} bytes.`,
);
