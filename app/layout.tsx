import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Motion from "./components/Motion";
import Reveal from "./components/Reveal";
import SiteHeader from "./components/SiteHeader";
import "./globals.css";

// Inter, self-hosted from the official release (SIL OFL, see fonts/Inter-OFL.txt).
// Google's copy drops the cv08 feature, which gives capital I its serifs so
// "Ieong" never reads as "leong". Apple devices still get SF Pro first.
const inter = localFont({
  src: "./fonts/InterVariable-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ethan Ieong — Embedded & Robotics",
  description:
    "Computer Engineering student at Toronto Metropolitan University working on embedded firmware, robotics, and low-level systems.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        {/* apply the saved theme before first paint so the page never flashes */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}",
          }}
        />
      </head>
      <body>
        <SiteHeader />
        <Reveal />
        <Motion />
        {children}
      </body>
    </html>
  );
}
