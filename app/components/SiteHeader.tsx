import Link from "next/link";
import { profile } from "../content";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="siteHeader">
      <div className="siteHeaderInner">
        <Link href="/" className="brand">
          {profile.name.join(" ")}
        </Link>
        <nav className="siteNav" aria-label="Main">
          <Link href="/#highlights">Overview</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#experience">Experience</Link>
          <a href="/resume.pdf">Resume</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
