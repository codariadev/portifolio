import { ImageResponse } from "next/og";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default async function Icon48() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
        }}
      >
        <div style={{ display: "flex", color: "#B565D8", fontSize: 17, fontWeight: 800, letterSpacing: -1 }}>{"<C/-"}</div>
      </div>
    ),
    { ...size },
  );
}
