import { ImageResponse } from "next/og";

export const alt = "Hicham Fhad, Software Engineering Student and Frontend / UI Designer";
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
          background: "#edeff3",
          padding: 72,
          color: "#1a2030",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: "#1a2030",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            HF
          </div>
          Hicham Fhad
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 940 }}>
            Full-stack web apps and the interfaces they run on.
          </div>
          <div style={{ fontSize: 32, color: "#566074" }}>
            Software engineering student at 1337. Frontend developer and UI designer.
          </div>
        </div>
        <div style={{ height: 6, width: 160, background: "#2f4bd8" }} />
      </div>
    ),
    size,
  );
}
