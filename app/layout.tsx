import type { Metadata, Viewport } from "next";
import { Cinzel, EB_Garamond, JetBrains_Mono } from "next/font/google";
import Atmosphere from "./components/Atmosphere";
import ModeSwitch from "./components/ModeSwitch";
import Reveal from "./components/Reveal";
import "./globals.css";

const display = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ethan Ieong — Embedded & Robotics",
  description:
    "Computer Engineering student at Toronto Metropolitan University working on embedded firmware, robotics, and low-level systems.",
};

export const viewport: Viewport = {
  themeColor: "#070505",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-mode="devil"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        {/* set the saved mode before first paint, so there is no flash */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var m=localStorage.getItem('mode');if(m==='light'||m==='devil')document.documentElement.dataset.mode=m}catch(e){}",
          }}
        />
      </head>
      <body>
        <Atmosphere />
        <ModeSwitch />
        <Reveal />
        {children}
      </body>
    </html>
  );
}
