import { ImageResponse } from "next/og";
import { defaultLocale, hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// Anteprima quando il link viene condiviso (LinkedIn, WhatsApp, Telegram…).
export const alt = "Davide Licci — Software developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const BG = "#0b0f17";
const LINE = "#232d42";
const FG = "#e6edf3";
const MUTED = "#94a3b8";
const ACCENT = "#22c55e";

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = getDictionary(hasLocale(lang) ? lang : defaultLocale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: BG,
          backgroundImage: `linear-gradient(to right, ${LINE} 1px, transparent 1px), linear-gradient(to bottom, ${LINE} 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          color: FG,
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: MUTED }}>
          <span style={{ color: ACCENT }}>~/</span>davide-licci
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, color: ACCENT }}>$ whoami</div>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, letterSpacing: -3, marginTop: 8 }}>
            Davide Licci<span style={{ color: ACCENT }}>_</span>
          </div>
          <div style={{ display: "flex", fontSize: 40, color: ACCENT, marginTop: 12 }}>{dict.hero.role}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: MUTED }}>
          <span>Unity · Godot · Flutter · C# · Python</span>
          <span>UNIVPM · Jesi</span>
        </div>
      </div>
    ),
    size,
  );
}
