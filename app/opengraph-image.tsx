import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/metadata";

export const alt = `${siteConfig.name} portfolio and notebook`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fredokaRegular = await readFile(
  join(process.cwd(), "app/fonts/Fredoka-Regular.ttf"),
);
const fredokaSemiBold = await readFile(
  join(process.cwd(), "app/fonts/Fredoka-SemiBold.ttf"),
);

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#f5f5f6",
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(17, 17, 19, 0.06), transparent 70%)",
        color: "#111113",
        display: "flex",
        height: "100%",
        padding: "44px",
        width: "100%",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          border: "1px solid rgba(17, 17, 19, 0.1)",
          borderRadius: "36px",
          boxShadow: "0 18px 50px rgba(17, 17, 19, 0.06)",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "56px 64px",
          width: "100%",
        }}
      >
        <div
          style={{
            alignItems: "center",
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              background: "#ececee",
              border: "1px solid rgba(17, 17, 19, 0.08)",
              borderRadius: "999px",
              color: "#111113",
              display: "flex",
              fontSize: 20,
              fontFamily: "Fredoka",
              fontWeight: 600,
              letterSpacing: "0.06em",
              padding: "10px 22px",
            }}
          >
            ABDUL SAMAD
          </div>
          <div
            style={{
              color: "#6e6e76",
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.03em",
            }}
          >
            PORTFOLIO &amp; NOTEBOOK
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              color: "#111113",
              display: "flex",
              fontFamily: "Fredoka",
              fontSize: 68,
              fontWeight: 600,
              letterSpacing: "-0.045em",
              lineHeight: 1.04,
              maxWidth: "920px",
            }}
          >
            Software, learning, and intelligent systems.
          </div>
          <div
            style={{
              color: "#6e6e76",
              display: "flex",
              fontFamily: "Fredoka",
              fontSize: 28,
              letterSpacing: "-0.01em",
              lineHeight: 1.45,
            }}
          >
            Notes on systems programming, mathematics, and software engineering.
          </div>
        </div>

        <div
          style={{
            alignItems: "center",
            borderTop: "1px solid rgba(17, 17, 19, 0.1)",
            display: "flex",
            justifyContent: "space-between",
            paddingTop: "24px",
            width: "100%",
          }}
        >
          <div
            style={{
              color: "#111113",
              display: "flex",
              fontSize: 22,
              fontWeight: 500,
            }}
          >
            {siteConfig.url.replace(/^https?:\/\//, "")}
          </div>
          <div style={{ color: "#6e6e76", display: "flex", fontSize: 20 }}>
            @amorzephyr
          </div>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Fredoka",
          data: fredokaRegular,
          style: "normal",
          weight: 400,
        },
        {
          name: "Fredoka",
          data: fredokaSemiBold,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}