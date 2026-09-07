import Link from "next/link";
import { experience, profile, projects } from "./content";

export default function Home() {
  const [first, last] = profile.name;

  return (
    <main className="page">
      <header className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="portrait"
          src="/image.jpg"
          alt={`${first} ${last}`}
          width={336}
          height={416}
        />
        <div className="heroText">
          <h1 className="name">
            {first} {last}
          </h1>
          <p className="standfirst">
            {profile.standfirst} Based in {profile.location}.{" "}
            {profile.availability}
          </p>
          <ul className="links">
            {profile.links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="section">
        <h2>Experience</h2>
        <hr className="sectionRule" />
        <ol className="timeline">
          {experience.map((stint) => (
            <li
              className="stint"
              key={`${stint.org}-${stint.when}`}
              data-current={stint.current ? "true" : "false"}
            >
              <p className="when">{stint.when}</p>
              <h3>{stint.role}</h3>
              <p className="org">{stint.org}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2>Projects</h2>
        <hr className="sectionRule" />
        <ul className="cards">
          {projects.map((project, index) => (
            <li
              className="cardCell"
              key={project.slug}
              style={{ "--i": index } as React.CSSProperties}
            >
              <Link className="card" href={`/projects/${project.slug}`}>
                <span className="cardShot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt="" width={1600} height={1000} />
                </span>
                <span className="cardText">
                  <span className="cardNum">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="cardTitle">{project.title}</span>
                  <span className="cardBlurb">{project.blurb}</span>
                  <span className="cardGo">
                    Read more<i aria-hidden="true">→</i>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <p>{profile.location}</p>
      </footer>
    </main>
  );
}
