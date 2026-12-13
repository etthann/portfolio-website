import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Sigil from "../../components/Sigil";
import { profile, projects, type Figure as Fig, type Section } from "../../content";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) return {};

  return {
    title: `${project.title} — ${profile.name.join(" ")}`,
    description: project.blurb,
  };
}

function Figure({
  src,
  caption,
  portrait,
  poster,
}: {
  src: string;
  caption?: string;
  portrait?: boolean;
  poster?: string;
}) {
  const isVideo = /\.(mp4|webm)$/i.test(src);

  return (
    <figure className="shot" data-reveal data-portrait={portrait ? "true" : "false"}>
      {isVideo ? (
        // preload="none" so the reel costs nothing until someone presses play
        <video
          src={src}
          poster={poster}
          controls
          loop
          muted
          playsInline
          preload="none"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" />
      )}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

/** One figure fills the width; a pair sits side by side. */
function Figures({ items }: { items: Fig[] }) {
  if (items.length === 1) return <Figure {...items[0]} />;

  return (
    <div className="shotRow" data-count={items.length}>
      {items.map((item) => (
        <Figure key={item.src} {...item} />
      ))}
    </div>
  );
}

function Block({ section }: { section: Section }) {
  return (
    <section className="block" data-reveal>
      <h2>
        <span className="blockMark" aria-hidden="true" />
        {section.heading}
      </h2>
      {section.body.map((paragraph) => (
        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
      ))}

      {section.table ? (
        <div className="tableWrap">
          <table className="caseTable">
            <thead>
              <tr>
                {section.table.head.map((cell) => (
                  <th key={cell}>{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th scope="row" key={cell}>
                        {cell}
                      </th>
                    ) : (
                      <td key={cell}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {section.figures ? <Figures items={section.figures} /> : null}
    </section>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <main className="page">
      {/* one column, read straight down; figures break out wider than the text */}
      <article className="case">
        <p className="back">
          <Link href="/#pages">← Back to the grimoire</Link>
        </p>

        <header className="caseHead">
          <Sigil variant="mini" className="caseSigil" />
          <p className="caseIndex">
            <span className="caseNum">
              Page {String(index + 1).padStart(2, "0")}
            </span>
            <span>{project.when}</span>
          </p>
          <h1 className="caseTitle">{project.title}</h1>
        </header>
        <p className="caseLede">{project.detail.lede}</p>

        <Figure src={project.image} caption={project.imageCaption} />

        <dl className="caseMeta" data-reveal>
          <div>
            <dt>Where</dt>
            <dd>{project.context}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          {project.with ? (
            <div>
              <dt>Built with</dt>
              <dd>{project.with}</dd>
            </div>
          ) : null}
          {project.repo ? (
            <div>
              <dt>Source</dt>
              <dd>
                <a href={project.repo}>Repository</a>
              </dd>
            </div>
          ) : null}
        </dl>

        {project.figures ? (
          <ul className="caseFigures" data-reveal>
            {project.figures.map((figure) => (
              <li key={figure.label}>
                <b>{figure.value}</b>
                <span>{figure.label}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {project.detail.sections.map((section) => (
          <Block key={section.heading} section={section} />
        ))}

        <nav className="caseNav" data-reveal>
          {previous ? (
            <Link href={`/projects/${previous.slug}`} className="caseNavItem">
              <span>Previous</span>
              <b>{previous.title}</b>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="caseNavItem caseNavNext"
            >
              <span>Next</span>
              <b>{next.title}</b>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </main>
  );
}
