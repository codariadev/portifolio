import { ImageResponse } from "next/og";

export const alt = "Lucas Eduardo Alves, desenvolvedor full-stack — CodariaDev";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#111111",
          color: "#F5F0E8",
          position: "relative",
        }}
      >
        <div style={{ width: 10, height: "100%", background: "#B565D8", display: "flex" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 80px",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 28,
              letterSpacing: 6,
              color: "#B565D8",
              fontWeight: 600,
              marginBottom: 20,
            }}
          >
            CODARIADEV
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: -1.5,
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            Lucas Eduardo Alves
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              color: "#E8E0F0",
              marginBottom: 28,
            }}
          >
            Desenvolvedor Full-Stack
          </div>
          <div
            style={{
              width: 180,
              height: 3,
              background: "#B565D8",
              display: "flex",
              marginBottom: 22,
            }}
          />
          <div style={{ display: "flex", fontSize: 24, color: "#B8AEC4" }}>
            Next.js  ·  React  ·  Firebase
          </div>
        </div>
        <div style={{ position: "absolute", top: 52, right: 72, display: "flex", color: "#B565D8", fontSize: 64, fontWeight: 800, letterSpacing: -2 }}>{"<C/-"}</div>
        <div
          style={{
            position: "absolute",
            right: 72,
            bottom: 48,
            display: "flex",
            fontSize: 24,
            color: "#B8AEC4",
          }}
        >
          codariadev.vercel.app
        </div>
      </div>
    ),
    { ...size },
  );
}
