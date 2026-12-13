import Link from "next/link";
import { experience, profile, projects } from "./content";

const tools = ["C", "C++", "STM32", "FreeRTOS", "KiCad", "ROS 2", "Isaac Sim"];

export default function Home() {
  const [first, last] = profile.name;
  const resume = profile.links.find((link) => link.href.endsWith(".pdf"));
  const timeline = [...experience].reverse();

  return (
    <main>
      {/* ---------- hero ---------- */}
      <section className="hero" data-hero>
        <div className="heroGlow" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="heroInner">
        <p className="pill">
          <span className="pillDot" aria-hidden="true" />
          {profile.availability}
        </p>
        <h1 className="heroTitle">
          {first} {last}.
        </h1>
        <p className="heroSub">Firmware, hardware and robotics software.</p>
        <p className="heroLede">{profile.standfirst}</p>
        <div className="heroCtas">
          {resume ? (
            <a className="btn" href={resume.href}>
              View resume
            </a>
          ) : null}
          <a className="chevLink" href="#projects">
            See the work
          </a>
        </div>
        </div>
        <a className="scrollCue" href="#highlights" aria-label="Scroll down">
          <span />
        </a>

      </section>

      {/* ---------- bento overview ---------- */}
      <section className="band bandGray" id="highlights">
        <div className="wrap">
          <h2 className="bandTitle" data-reveal>
            The short version.
          </h2>
          <div className="bento">
            <article data-spotlight className="tile tileWide tileNow" data-reveal>
              <p className="tileEyebrow">Right now</p>
              <h3>Firmware Developer Intern</h3>
              <p className="tileBody">
                The Home Depot Canada. Sep 2026 to Apr 2027.
              </p>
            </article>
            <article data-spotlight className="tile" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <p className="tileEyebrow">Design team</p>
              <h3>MetRocketry</h3>
              <p className="tileBody">
                Control Systems lead. Flight software and the board it ran on.
              </p>
            </article>
            <article data-spotlight className="tile" data-reveal>
              <p className="tileEyebrow">Research</p>
              <h3>ISRMM Lab, TMU</h3>
              <p className="tileBody">
                Built control and perception software for a Unitree G1 humanoid.
              </p>
            </article>
            <article data-spotlight className="tile tileWide" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <p className="tileEyebrow">Works in</p>
              <ul className="chips">
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </article>
            <article data-spotlight className="tile tileBig" data-reveal>
              <p className="tileEyebrow">Graduating</p>
              <p className="tileStat">2028</p>
              <p className="tileBody">
                B.Eng. Computer Engineering, Toronto Metropolitan University.
              </p>
            </article>
            <article data-spotlight className="tile tileWide tileAvail" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <p className="tileEyebrow">Available</p>
              <h3>Summer 2027 internships.</h3>
              <p className="tileBody">
                Embedded, hardware and robotics software. {profile.location}.
              </p>
              <div className="tileCtas">
                {profile.links
                  .filter((link) => !link.href.endsWith(".pdf"))
                  .map((link) => (
                    <a key={link.label} className="chevLink" href={link.href}>
                      {link.label}
                    </a>
                  ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- projects ---------- */}
      <section className="band" id="projects">
        <div className="wrap">
          <h2 className="bandTitle" data-reveal>
            Projects.
          </h2>
          <ol className="features">
            {projects.map((project, index) => (
              <li
                key={project.slug}
                className="feature"
                data-flip={index % 2 === 1 ? "true" : "false"}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="featureShot"
                  data-parallax
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt="" width={1600} height={1000} />
                </Link>
                <div className="featureText" data-reveal>
                  <p className="featureNum">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="featureEyebrow">
                    {project.context.includes("ISRMM")
                      ? "ISRMM Lab, TMU"
                      : project.context}
                    <span aria-hidden="true"> · </span>
                    {project.when}
                  </p>
                  <h3 className="featureTitle">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="featureBlurb">{project.blurb}</p>
                  <p className="featureStack">{project.stack.join(" · ")}</p>
                  <Link className="chevLink" href={`/projects/${project.slug}`}>
                    Read the case study
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- experience ---------- */}
      <section className="band" id="experience">
        <div className="wrap wrapNarrow">
          <h2 className="bandTitle" data-reveal>
            Experience.
          </h2>
          <ol className="journey">
            {timeline.map((stint, index) => (
              <li
                key={`${stint.org}-${stint.when}`}
                className="step"
                data-current={stint.current ? "true" : "false"}
                data-reveal
                style={{ "--i": index % 3 } as React.CSSProperties}
              >
                <p className="stepWhen">{stint.when}</p>
                <span className="stepDot" aria-hidden="true" />
                <div className="stepMain">
                  <h3>
                    {stint.role}
                    {stint.current ? <span className="nowTag">Now</span> : null}
                  </h3>
                  <p className="stepOrg">{stint.org}</p>
                  {stint.note ? <p className="stepNote">{stint.note}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footerInner">
          <p>
            {first} {last} · {profile.location}
          </p>
          <ul>
            {profile.links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </main>
  );
}
