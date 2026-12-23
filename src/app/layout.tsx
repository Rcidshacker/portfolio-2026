import type { Metadata, Viewport } from "next";
import { Source_Sans_3, IBM_Plex_Mono, Kaisei_Tokumin } from "next/font/google";
import { SITE_URL, personalInfo } from "@/lib/data";
import "./globals.css";
import "./stations.css";
import "./panels.css";

// Body copy is Latin only (Noto Sans JP's Latin glyphs are Source Sans), so one small variable font replaces
// a family that shipped ~370 CJK font-face rules. Mincho keeps its kanji, but its ~120 slices per weight are
// fetched on demand (preload: false) instead of all being preloaded, and only the weights the CSS uses.
const sans = Source_Sans_3({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const ibmMono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["300", "400", "500"], display: "swap" });
const mincho = Kaisei_Tokumin({ subsets: ["latin"], variable: "--font-mincho", weight: ["400", "700"], display: "swap", preload: false });

const description = `${personalInfo.tagline} ${personalInfo.proof}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Ruchit Das — AI Engineer",
  description,
  keywords: [personalInfo.name, personalInfo.role, ...personalInfo.keywords],
  openGraph: {
    title: "Ruchit Das — AI Engineer",
    description,
    type: "website",
    url: "/",
    siteName: "Ruchit Das",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f0e7d1" };

// Runs before first paint: the saved theme never flashes, and a link to another stop never flashes the first one.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="ink")document.documentElement.dataset.theme="ink"}catch(e){}if(location.hash.length>1&&location.pathname==="/")document.documentElement.dataset.deep="1"`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${sans.variable} ${ibmMono.variable} ${mincho.variable} antialiased`}>{children}</body>
    </html>
  );
}
