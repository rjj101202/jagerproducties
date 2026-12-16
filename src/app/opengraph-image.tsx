import { ImageResponse } from "next/og";

export const alt = "Jager Producties, videograaf Utrecht";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Open Graph-afbeelding voor gedeelde links (LinkedIn, WhatsApp, X). */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0a08",
          color: "#ede8dc",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#a49c8a",
          }}
        >
          <span>Shot 001 · A-cam</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "#ff4b33",
              }}
            />
            REC
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              fontSize: 26,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#efa537",
            }}
          >
            <div style={{ width: 56, height: 6, background: "#efa537" }} />
            Videograaf Utrecht
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 112,
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              lineHeight: 1,
            }}
          >
            Jager Producties
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#a49c8a" }}>
            Bedrijfsfilms · recruitmentvideo&apos;s · aftermovies · sportvideo
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#a49c8a",
          }}
        >
          <span>www.jagerproducties.nl</span>
          <span>4K · 25 fps · heel Nederland</span>
        </div>
      </div>
    ),
    size
  );
}
