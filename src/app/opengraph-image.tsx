import { ImageResponse } from "next/og";

export const alt = "Laiba Haque, Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F7F5F0",
          color: "#232320",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 3 }}>
          <span>LH.</span>
          <span>KARACHI</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, letterSpacing: 5, color: "#805B40" }}>FULL STACK DEVELOPER</div>
          <div style={{ fontSize: 86, lineHeight: 0.95, marginTop: 18, letterSpacing: -2 }}>
            Laiba Haque
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <span>Portfolio</span>
          <span>Karachi</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
