import type { CSSProperties } from "react";

type Letter = "L" | "H";

function letterDots(letter: Letter) {
  const dots = [];
  const startX = letter === "L" ? 670 : 980;
  const endX = letter === "L" ? 940 : 1250;

  for (let y = 276; y <= 656; y += 12) {
    for (let x = startX + 8; x <= endX - 8; x += 12) {
      const inStem = x <= startX + 32;
      const inFoot = y >= 636;
      const inCrossbar = y >= 446 && y <= 470;
      const inRightStem = x >= endX - 32;
      const inside = letter === "L" ? inStem || inFoot : inStem || inRightStem || inCrossbar;
      if (!inside) continue;

      const delay = (letter === "L" ? 4.05 : 4.5) + ((y - 264) / 400) * 0.42 + ((x - startX) / 270) * 0.12;
      dots.push(
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="3.8"
          className="splash-dot"
          style={{ "--dot-delay": `${delay}s` } as CSSProperties}
        />,
      );
    }
  }

  return dots;
}

export function SplashSequence() {
  return (
    <svg className="splash-sequence" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <g className="splash-initial-drawing">
        <path className="splash-stroke-l" d="M670 264H710V628H940V668H670Z" pathLength="1" />
        <path className="splash-stroke-h" d="M980 264H1020V438H1210V264H1250V668H1210V478H1020V668H980Z" pathLength="1" />
      </g>
      <g className="splash-letter-dots">{letterDots("L")}</g>
      <g className="splash-letter-dots">{letterDots("H")}</g>
    </svg>
  );
}
