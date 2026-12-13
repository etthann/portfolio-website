import Link from "next/link";
import { experience, profile, projects } from "./content";

/** Headline numbers for the strip under the hero. All from the resume and case studies. */
const specs = [
  { value: "221 us", label: "Canard actuator latency" },
  { value: "500 Hz", label: "Humanoid control loop" },
  { value: "50 Ω", label: "Impedance-matched RF feed" },
  { value: "2.5 mm", label: "SDIO length match" },
];

const tools = ["C", "C++", "STM32", "FreeRTOS", "KiCad", "ROS 2", "Eigen", "Isaac Sim"];

export default function Home() {
  const [first, last] = profile.name;
  const resume = profile.links.find((link) => link.href.endsWith(".pdf"));
  const timeline = [...experience].reverse();

  return (
    <main>
      {/* ---------- hero ---------- */}
      <section className="hero">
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

        <ul className="specs" aria-label="Key numbers">
          {specs.map((spec, index) => (
            <li
              key={spec.label}
              data-reveal
              style={{ "--i": index } as React.CSSProperties}
            >
              <b>{spec.value}</b>
              <span>{spec.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- bento overview ---------- */}
      <section className="band bandGray" id="highlights">
        <div className="wrap">
          <h2 className="bandTitle" data-reveal>
            The short version.
          </h2>
          <div className="bento">
            <article className="tile tileWide tileNow" data-reveal>
              <p className="tileEyebrow">Right now</p>
              <h3>Firmware Developer Intern</h3>
              <p className="tileBody">
                The Home Depot Canada. Sep 2026 to Apr 2027.
              </p>
            </article>
            <article className="tile" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <p className="tileEyebrow">Design team</p>
              <h3>MetRocketry</h3>
              <p className="tileBody">
                Control Systems. Flight software and the board it runs on.
              </p>
            </article>
            <article className="tile" data-reveal>
              <p className="tileEyebrow">Research</p>
              <h3>ISRMM Lab, TMU</h3>
              <p className="tileBody">
                Control and perception software for a Unitree G1 humanoid.
              </p>
            </article>
            <article className="tile tileWide" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <p className="tileEyebrow">Works in</p>
              <ul className="chips">
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </article>
            <article className="tile tileBig" data-reveal>
              <p className="tileEyebrow">Graduating</p>
              <p className="tileStat">2028</p>
              <p className="tileBody">
                B.Eng. Computer Engineering, Toronto Metropolitan University.
              </p>
            </article>
            <article className="tile tileWide tileAvail" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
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
            Selected work.
          </h2>
          <ul className="promos">
            {projects.map((project, index) => (
              <li
                key={project.slug}
                className={
                  index === 0 ||
                  (index === projects.length - 1 && (projects.length - 1) % 2 === 1)
                    ? "promo promoHero"
                    : "promo"
                }
                data-reveal
                style={{ "--i": index % 2 } as React.CSSProperties}
              >
                <Link href={`/projects/${project.slug}`} className="promoLink">
                  <span className="promoText">
                    <span className="promoEyebrow">
                      {project.context.includes("ISRMM")
                        ? "ISRMM Lab, TMU"
                        : project.context}
                    </span>
                    <span className="promoTitle">{project.title}</span>
                    <span className="promoBlurb">{project.blurb}</span>
                    <span className="chevLink">Read the case study</span>
                  </span>
                  <span className="promoShot">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={project.image} alt="" width={1600} height={1000} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- experience ---------- */}
      <section className="band bandGray" id="experience">
        <div className="wrap wrapNarrow">
          <h2 className="bandTitle" data-reveal>
            Experience.
          </h2>
          <ol className="rows" data-reveal>
            {timeline.map((stint) => (
              <li key={`${stint.org}-${stint.when}`} className="row">
                <div className="rowMain">
                  <h3>
                    {stint.role}
                    {stint.current ? <span className="nowTag">Now</span> : null}
                  </h3>
                  <p className="rowOrg">{stint.org}</p>
                  {stint.note ? <p className="rowNote">{stint.note}</p> : null}
                </div>
                <p className="rowWhen">{stint.when}</p>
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
