import Link from "next/link";
import { experience, profile, projects } from "./content";

/** The at-a-glance panel beside the intro. Facts only, all from the resume. */
const facts = [
  { label: "Now", value: "Firmware Developer Intern, The Home Depot Canada" },
  { label: "Design team", value: "MetRocketry, Control Systems" },
  { label: "Research", value: "ISRMM Lab, TMU" },
  { label: "Graduating", value: "April 2028" },
  { label: "Works in", value: "C, C++, STM32, FreeRTOS, KiCad, ROS 2" },
];

const linkIcons: Record<string, string> = {
  GitHub:
    "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z",
  LinkedIn:
    "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.05c.53-1 1.83-2 3.77-2 4.03 0 4.78 2.65 4.78 6.1v5.4h-4v-4.8c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.88h-4v-11Z",
  Email:
    "M3 5.5h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm.8 2 8.2 5.6 8.2-5.6",
};

export default function Home() {
  const [first, last] = profile.name;
  const resume = profile.links.find((link) => link.href.endsWith(".pdf"));
  const social = profile.links.filter((link) => link !== resume);
  const timeline = [...experience].reverse();

  return (
    <main className="page">
      <section className="hero">
        <div className="heroIntro">
          <p className="badge">
            <span className="badgeDot" aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 className="heroName">
            {first} {last}
          </h1>
          <p className="heroRole">
            Embedded firmware, hardware and robotics software
          </p>
          <p className="heroLede">{profile.standfirst}</p>
          <div className="heroActions">
            {resume ? (
              <a className="button buttonPrimary" href={resume.href}>
                View resume
              </a>
            ) : null}
            <a className="button" href="#projects">
              See projects
            </a>
          </div>
          <ul className="social">
            {social.map((link) => (
              <li key={link.label}>
                <a href={link.href} aria-label={link.label} title={link.label}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon={link.label}>
                    <path d={linkIcons[link.label] ?? ""} />
                  </svg>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside className="facts" aria-label="At a glance">
          <p className="factsTitle">At a glance</p>
          <dl>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="section" id="experience">
        <div className="sectionHead" data-reveal>
          <p className="eyebrow">Experience</p>
          <h2>Where I&apos;ve worked</h2>
        </div>
        <ol className="timeline">
          {timeline.map((stint, index) => (
            <li
              className="stint"
              key={`${stint.org}-${stint.when}`}
              data-current={stint.current ? "true" : "false"}
              data-reveal
              style={{ "--i": index } as React.CSSProperties}
            >
              <p className="when">
                {stint.when}
                {stint.current ? <span className="nowTag">Current</span> : null}
              </p>
              <div className="stintBody">
                <h3>{stint.role}</h3>
                <p className="org">{stint.org}</p>
                {stint.note ? <p className="stintNote">{stint.note}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" id="projects">
        <div className="sectionHead" data-reveal>
          <p className="eyebrow">Projects</p>
          <h2>Selected work</h2>
        </div>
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
                </span>
                <span className="cardText">
                  <span className="cardMeta">
                    {project.context.includes("ISRMM")
                      ? "ISRMM Lab, TMU"
                      : project.context}
                    <span aria-hidden="true">·</span>
                    {project.when}
                  </span>
                  <span className="cardTitle">{project.title}</span>
                  <span className="cardBlurb">{project.blurb}</span>
                  {project.figures ? (
                    <span className="cardFigures">
                      {project.figures.slice(0, 3).map((figure) => (
                        <span key={figure.label}>
                          <b>{figure.value}</b>
                          {figure.label}
                        </span>
                      ))}
                    </span>
                  ) : null}
                  <span className="tags">
                    {project.stack.slice(0, 5).map((item) => (
                      <i key={item}>{item}</i>
                    ))}
                  </span>
                  <span className="cardGo">
                    Read case study <i aria-hidden="true">→</i>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className="footer">
        <div>
          <p className="footerName">
            {first} {last}
          </p>
          <p className="footerNote">
            {profile.location}. {profile.availability}
          </p>
        </div>
        <ul className="footerLinks">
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
