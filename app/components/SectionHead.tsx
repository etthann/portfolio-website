/** A chapter heading: small numeral above, the title, then a rule with a diamond. */
export default function SectionHead({
  chapter,
  title,
}: {
  chapter: string;
  title: string;
}) {
  return (
    <header className="chapterHead" data-reveal>
      <p className="chapterNum">Chapter {chapter}</p>
      <h2 className="chapterTitle">{title}</h2>
      <div className="chapterRule" aria-hidden="true">
        <span />
        <i />
        <span />
      </div>
    </header>
  );
}
