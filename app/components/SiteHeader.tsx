import Link from "next/link";
import { profile } from "../content";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="siteHeader">
      <div className="siteHeaderInner">
        <Link href="/" className="brand">
          <span className="brandMark" aria-hidden="true">
            EI
          </span>
          {profile.name.join(" ")}
        </Link>
        <nav className="siteNav" aria-label="Main">
          <Link href="/#experience">Experience</Link>
          <Link href="/#projects">Projects</Link>
          <a href="/resume.pdf">Resume</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
