import './globals.css';
import type { Metadata, Viewport } from "next";
import { Oswald, Geist, Geist_Mono, Castoro_Titling } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: '#000000',
};

// Headline font (masculine, statement)
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-oswald",
});

// Hero title font (only ships in weight 400)
const castoroTitling = Castoro_Titling({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-castoro-titling",
});

// Body / section font (clean, flexible)
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

// Accent font (subtle, monospaced)
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Barber in Edmonton, AB`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: SITE_NAME,
    url: "/",
    title: `${SITE_NAME} | Barber in Edmonton, AB`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`
          ${oswald.variable}
          ${geistSans.variable}
          ${geistMono.variable}
          ${castoroTitling.variable}
          antialiased
        `}
      >
        <LocalBusinessSchema />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
