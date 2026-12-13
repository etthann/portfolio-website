import Link from "next/link";
import Sigil from "./components/Sigil";
import SectionHead from "./components/SectionHead";
import { experience, profile, projects } from "./content";

const RING =
  "STM32 · FREERTOS · KICAD · C · C++ · ROS 2 · EMBEDDED · FIRMWARE · CONTROL · ";

/** Card label: the lab or team, short enough for one line. */
function shortContext(context: string) {
  if (context.includes("ISRMM")) return "ISRMM Lab, TMU";
  return context.split(",")[0];
}

export default function Home() {
  const [first, last] = profile.name;

  return (
    <main className="page">
      <header className="hero">
        <div className="heroText">
          <p className="eyebrow">
            <span className="eyebrowMark" aria-hidden="true" />
            Grimoire of
          </p>
          <h1 className="name">
            <span className="nameLine" data-text={first}>
              {first}
            </span>
            <span className="nameLine nameLast" data-text={last}>
              {last}
            </span>
          </h1>
          <p className="standfirst">{profile.standfirst}</p>
          <p className="status">
            <span className="statusDot" aria-hidden="true" />
            {profile.availability}
            <span className="statusWhere">{profile.location}</span>
          </p>
          <ul className="links">
            {profile.links.map((link) => (
              <li key={link.label}>
                <a className="rune" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="heroCircle">
          <Sigil ring={RING} />
          <div className="sigilCore" aria-hidden="true">
            <span className="sigilMono">EI</span>
          </div>
        </div>

        <a className="scrollCue" href="#chronicle" aria-label="Scroll to experience">
          <span />
        </a>
      </header>

      <section className="section" id="chronicle">
        <SectionHead chapter="I" title="Experience" />
        <ol className="timeline">
          {experience.map((stint, index) => (
            <li
              className="stint"
              key={`${stint.org}-${stint.when}`}
              data-current={stint.current ? "true" : "false"}
              data-reveal
              style={{ "--i": index } as React.CSSProperties}
            >
              <p className="when">{stint.when}</p>
              <h3>{stint.role}</h3>
              <p className="org">{stint.org}</p>
              {stint.note ? <p className="stintNote">{stint.note}</p> : null}
            </li>
          ))}
        </ol>
      </section>

      <section className="section" id="pages">
        <SectionHead chapter="II" title="Projects" />
        <ul className="cards">
          {projects.map((project, index) => (
            <li
              className="cardCell"
              key={project.slug}
              data-reveal
              style={{ "--i": index } as React.CSSProperties}
            >
              <Link className="card" href={`/projects/${project.slug}`}>
                <span className="cardShot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt="" width={1600} height={1000} />
                  <Sigil variant="mini" className="cardSigil" />
                </span>
                <span className="cardText">
                  <span className="cardNum">
                    Page {String(index + 1).padStart(2, "0")}
                    <em>{shortContext(project.context)}</em>
                  </span>
                  <span className="cardTitle">{project.title}</span>
                  <span className="cardBlurb">{project.blurb}</span>
                  <span className="cardStack">
                    {project.stack.slice(0, 4).map((item) => (
                      <i key={item}>{item}</i>
                    ))}
                  </span>
                  <span className="cardGo">
                    Open the page<i aria-hidden="true">→</i>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className="colophon" data-reveal>
        <Sigil variant="mini" className="colophonSigil" />
        <p>
          {first} {last} · {profile.location}
        </p>
        <ul className="links linksQuiet">
          {profile.links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </footer>
    </main>
  );
}
