import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stillten.com"),
  title: "Still Ten — New York",
  description:
    "Making theatrical films with the next generation of filmmakers. Backing the dream that started at ten.",
  openGraph: {
    title: "Still Ten — New York",
    description:
      "Making theatrical films with the next generation of filmmakers. Backing the dream that started at ten.",
    url: "https://stillten.com",
    siteName: "Still Ten",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Still Ten — New York",
    description:
      "Making theatrical films with the next generation of filmmakers. Backing the dream that started at ten.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${cormorantGaramond.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#0B0B0C] text-[#EFECE6] font-sans antialiased overflow-x-hidden selection:bg-[#EFECE6]/15 selection:text-[#EFECE6]">
        {children}
      </body>
    </html>
  );
}
