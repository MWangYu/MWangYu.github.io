import type { Metadata, Viewport } from "next";
import "./globals.css";
import localFont from "next/font/local";

const portfolioFont = localFont({
  src: "./fonts/portfolio-sc.woff2",
  weight: "100 900",
  variable: "--font-portfolio",
  display: "swap",
});
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export const viewport: Viewport = {
  themeColor: "#07090a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={portfolioFont.variable}>
      <body>{children}</body>
    </html>
  );
}
