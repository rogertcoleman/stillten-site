import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Barlow_Condensed,
  Inter,
  IBM_Plex_Mono,
  VT323,
} from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const vt323 = VT323({
  variable: "--font-camcorder",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stillten.com"),
  title: "Still Ten — Independent Film Studio & Financier",
  description:
    "Backing the next frontier of theatrical talent. Independent film studio & financier. New York.",
  openGraph: {
    title: "Still Ten — Independent Film Studio & Financier",
    description:
      "Backing the next frontier of theatrical talent. Independent film studio & financier. New York.",
    url: "https://stillten.com",
    siteName: "Still Ten",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/camcorder-backyard.jpg",
        width: 1408,
        height: 768,
        alt: "Sunny golden-hour suburban backyard viewed through a nostalgic 2000s MiniDV camcorder viewfinder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Still Ten — Independent Film Studio & Financier",
    description:
      "Backing the next frontier of theatrical talent. Independent film studio & financier. New York.",
    images: ["/images/camcorder-backyard.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${cormorantGaramond.variable} ${barlowCondensed.variable} ${inter.variable} ${ibmPlexMono.variable} ${vt323.variable}`}
    >
      <body className="min-h-screen bg-[#15110B] text-[#FAF6EE] font-sans antialiased overflow-x-hidden selection:bg-[#F2D399]/35 selection:text-[#FAF6EE]">
        {children}
      </body>
    </html>
  );
}
