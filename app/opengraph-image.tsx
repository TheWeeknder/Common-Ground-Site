import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

// The preview image shown when the site is shared (iMessage, Instagram DMs,
// Facebook, X, etc.). Generated at build time; every page inherits it.
export const alt = `${SITE_NAME}, Edmonton, AB`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // The logo is dark chrome on a transparent background, so it sits on off-white.
  const logo = await readFile(
    join(process.cwd(), "public/final_commonground_logo.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f4f4f2",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={681} height={401} alt="" />
        <div
          style={{
            marginTop: 36,
            fontSize: 30,
            letterSpacing: 10,
            color: "#1a1a1a",
          }}
        >
          BARBERSHOP · EDMONTON, AB
        </div>
      </div>
    ),
    size,
  );
}
