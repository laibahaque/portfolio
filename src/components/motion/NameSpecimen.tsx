import { useId } from "react";

type NameSpecimenProps = {
  name: string;
  variant: "hero";
};

function renderGlyphs(line: string, animate: boolean) {
  return Array.from(line).map((glyph, index) => (
    <tspan
      key={`${index}-${glyph}`}
      className={`specimen-glyph-${index % 4}`}
      style={animate ? { animationDelay: `${index * 55}ms` } : undefined}
    >
      {glyph === " " ? "\u00a0" : glyph}
    </tspan>
  ));
}

export function NameSpecimen({ name, variant }: NameSpecimenProps) {
  const id = useId().replace(/:/g, "");
  const words = name.trim().toUpperCase().split(/\s+/);
  const lines = [words.slice(0, 2).join(" "), words.slice(2).join(" ")];
  const baselines = [104, 210];

  return (
    <div className={`name-specimen name-specimen--${variant}`}>
      <svg
        viewBox="0 0 1000 244"
        role="presentation"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern
            id={`${id}-dots`}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.8" cy="1.8" r="1.8" fill="var(--oxide)" />
          </pattern>
          <mask
            id={`${id}-glyph-mask`}
            x="0"
            y="0"
            width="1000"
            height="244"
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
          >
            <rect width="1000" height="244" fill="black" />
            {lines.map((line, index) => (
              <text
                key={line}
                className="specimen-copy specimen-mask"
                x="500"
                y={baselines[index]}
                textAnchor="middle"
              >
                {renderGlyphs(line, false)}
              </text>
            ))}
          </mask>
        </defs>

        {lines.map((line, index) => (
          <text
            key={`fill-${line}`}
            className="specimen-copy specimen-fill"
            x="500"
            y={baselines[index]}
            textAnchor="middle"
          >
            {renderGlyphs(line, true)}
          </text>
        ))}

        {lines.map((line, index) => (
          <text
            key={`wire-${line}`}
            className="specimen-copy specimen-wire"
            x="500"
            y={baselines[index]}
            textAnchor="middle"
          >
            {renderGlyphs(line, true)}
          </text>
        ))}

        <rect
          className="specimen-dither"
          width="1000"
          height="244"
          fill={`url(#${id}-dots)`}
          mask={`url(#${id}-glyph-mask)`}
        />
      </svg>
      <span className="specimen-index" aria-hidden="true">
        LH / Type 01
      </span>
    </div>
  );
}
