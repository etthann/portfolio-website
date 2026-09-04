import { experience, profile, projects } from "./content";

export default function Home() {
  const [first, last] = profile.name;

  return (
    <main className="page">
      <header className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="portrait"
          src="/photo.jpg"
          alt={`${first} ${last}`}
          width={136}
          height={168}
        />
        <div>
          <h1 className="name">
            {first}
            <br />
            {last}
          </h1>
          <p className="standfirst">{profile.standfirst}</p>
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
              <div>
                <h3>{stint.role}</h3>
                <p className="org">{stint.org}</p>
                {stint.note ? <p className="note">{stint.note}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2>Projects</h2>
        <hr className="sectionRule" />
        <ul className="projects">
          {projects.map((project) => (
            <li className="project" key={project.title}>
              <p className="stack">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </p>
              <div>
                <h3>{project.title}</h3>
                <p className="blurb">{project.blurb}</p>
                {project.figures ? (
                  <ul className="figures">
                    {project.figures.map((figure) => (
                      <li key={figure.label}>
                        <b>{figure.value}</b>
                        <span>{figure.label}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {project.repo ? (
                  <p className="repo">
                    <a href={project.repo}>View the repository</a>
                  </p>
                ) : null}
              </div>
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
