import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        width: "100%", height: "100%", background: "#eeeae0", color: "#121210",
        padding: "64px 80px", fontFamily: "sans-serif",
      }}>
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 210, fontWeight: 800 }}>
          <span>SAV</span><span style={{ color: "#2335f0" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontSize: 43 }}>Lawrence Savariz · Independent developer</div>
          <div style={{ fontSize: 32, color: "#2335f0", fontWeight: 700 }}>OPEN IT UP.</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
