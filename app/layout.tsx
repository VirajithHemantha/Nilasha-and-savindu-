import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { invitation } from "./data";
import "./globals.css";

// Fonts are self-hosted (app/fonts) so builds never depend on downloading from Google Fonts.
const cinzel = localFont({
  src: [
    { path: "./fonts/CinzelDecorative-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/CinzelDecorative-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cinzel-decorative",
  display: "swap",
});
const mea = localFont({ src: "./fonts/MeaCulpa-400-normal.woff2", weight: "400", variable: "--font-mea", display: "swap" });
const montserrat = localFont({ src: "./fonts/Montserrat.woff2", weight: "100 900", variable: "--font-montserrat", display: "swap" });
const cormorant = localFont({
  src: [
    { path: "./fonts/CormorantGaramond-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/CormorantGaramond-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-sn-body",
  display: "swap",
});
const playfair = localFont({ src: "./fonts/PlayfairDisplay.woff2", weight: "400 900", variable: "--font-serif", display: "swap" });
const marcellus = localFont({ src: "./fonts/Marcellus-400-normal.woff2", weight: "400", variable: "--font-marcellus", display: "swap" });

export const metadata: Metadata = {
  title: `${invitation.bride} & ${invitation.groom} — Wedding Invitation`,
  description: `Join us for the wedding of ${invitation.bride} & ${invitation.groom} on ${invitation.dateLong}.`,
  openGraph: { images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#4A6151" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [cinzel, mea, montserrat, cormorant, playfair, marcellus].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={`${fonts} h-full antialiased`} style={{ scrollBehavior: "smooth" }}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
