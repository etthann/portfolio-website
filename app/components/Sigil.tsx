/**
 * An original magic circle, drawn in SVG. Nothing here is traced from any
 * show or game: it is concentric rings, a {5/2} star polygon, tick marks and
 * a ring of text, which is the oldest vocabulary there is for this sort of thing.
 */

type SigilProps = {
  /** Words that run around the outer ring. */
  ring?: string;
  className?: string;
  /** "full" for the hero, "mini" for small ornaments. */
  variant?: "full" | "mini";
};

const C = 200;

function polar(r: number, deg: number): [number, number] {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
}

function starPath(r: number, step: number, points = 5, offset = 0) {
  const pts: string[] = [];
  for (let i = 0; i <= points; i += 1) {
    const [x, y] = polar(r, offset + ((i * step) % points) * (360 / points));
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return `${pts.join(" ")}Z`;
}

function polygonPath(r: number, sides: number, offset = 0) {
  return starPath(r, 1, sides, offset);
}

function ticks(rOuter: number, rInner: number, count: number, every = 0) {
  const lines: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const long = every > 0 && i % every === 0;
    const [x1, y1] = polar(rOuter, (i * 360) / count);
    const [x2, y2] = polar(long ? rInner - 6 : rInner, (i * 360) / count);
    lines.push(`M${x1.toFixed(2)},${y1.toFixed(2)} L${x2.toFixed(2)},${y2.toFixed(2)}`);
  }
  return lines.join(" ");
}

export default function Sigil({
  ring = "",
  className = "",
  variant = "full",
}: SigilProps) {
  const id = variant === "full" ? "sigil-ring" : "sigil-ring-mini";

  if (variant === "mini") {
    return (
      <svg
        className={`sigil sigilMini ${className}`}
        viewBox="0 0 400 400"
        aria-hidden="true"
      >
        <g className="sigilSpin">
          <circle cx={C} cy={C} r={185} pathLength={1} />
          <path d={ticks(185, 168, 40, 5)} pathLength={1} />
          <circle cx={C} cy={C} r={150} pathLength={1} />
        </g>
        <g className="sigilCounter sigilRed">
          <path d={starPath(150, 2)} pathLength={1} />
        </g>
        <circle className="sigilRed" cx={C} cy={C} r={58} pathLength={1} />
      </svg>
    );
  }

  const nodes = Array.from({ length: 5 }, (_, i) => polar(150, i * 72));

  return (
    <svg
      className={`sigil ${className}`}
      viewBox="0 0 400 400"
      aria-hidden="true"
    >
      <defs>
        <path
          id={id}
          d={`M ${C},${C} m -166,0 a 166,166 0 1,1 332,0 a 166,166 0 1,1 -332,0`}
        />
        <radialGradient id="sigil-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" className="coreStop1" />
          <stop offset="60%" className="coreStop2" />
          <stop offset="100%" className="coreStop3" />
        </radialGradient>
      </defs>

      <circle cx={C} cy={C} r={196} fill="url(#sigil-core)" stroke="none" />

      {/* outer rings and the text band, turning slowly clockwise */}
      <g className="sigilSpin">
        <circle cx={C} cy={C} r={194} pathLength={1} />
        <circle cx={C} cy={C} r={188} pathLength={1} className="sigilThin" />
        <path d={ticks(188, 178, 120, 10)} pathLength={1} className="sigilThin" />
        <text className="sigilText">
          <textPath
            href={`#${id}`}
            startOffset="0"
            textLength={1036}
            lengthAdjust="spacing"
          >
            {ring}
          </textPath>
        </text>
        <circle cx={C} cy={C} r={152} pathLength={1} />
      </g>

      {/* the star and its pentagon, turning the other way */}
      <g className="sigilCounter">
        <path className="sigilRed" d={starPath(150, 2)} pathLength={1} />
        <path d={polygonPath(150, 5)} pathLength={1} className="sigilThin" />
        <path d={polygonPath(150, 5, 36)} pathLength={1} className="sigilFaint" />
        {nodes.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={11} pathLength={1} className="sigilNode" />
            <circle cx={x} cy={y} r={4} className="sigilDot" />
          </g>
        ))}
      </g>

      <circle cx={C} cy={C} r={106} pathLength={1} className="sigilRed" />
      <circle cx={C} cy={C} r={100} pathLength={1} className="sigilThin" />

      {/* the inner seal, turning faster than the rest */}
      <g className="sigilInner">
        <path d={ticks(96, 88, 60, 5)} pathLength={1} className="sigilThin" />
        <path d={starPath(84, 3, 7)} pathLength={1} className="sigilFaint" />
        <path d={polygonPath(84, 7)} pathLength={1} className="sigilThin" />
        <circle cx={C} cy={C} r={52} pathLength={1} className="sigilRed" />
      </g>
    </svg>
  );
}
