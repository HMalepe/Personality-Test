import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #181c33 0%, #14172b 100%)",
          color: "#F3ECDD",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 36 }}>
          <svg width="44" height="44" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#14172B" />
            <polygon points="16,6 26,16 16,26 6,16" fill="none" stroke="#D1A054" strokeWidth="2" />
            <circle cx="16" cy="9" r="2.1" fill="#C4623E" />
            <circle cx="23" cy="16" r="2.1" fill="#D1A054" />
            <circle cx="16" cy="23" r="2.1" fill="#5B7A5E" />
            <circle cx="9" cy="16" r="2.1" fill="#5C7AA6" />
          </svg>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#D1A054", fontWeight: 600 }}>
            ENERGY COMPASS
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 600, lineHeight: 1.15, maxWidth: 900 }}>
          Twenty-five questions. No wrong answers.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#9AA0BE", marginTop: 28, maxWidth: 820 }}>
          A forced-choice quiz in the DISC behavioral-style tradition.
        </div>
      </div>
    ),
    { ...size }
  );
}
