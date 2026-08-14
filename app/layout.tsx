import type { Metadata } from "next";
import { headers } from "next/headers";
import { Barlow_Condensed, Rajdhani } from "next/font/google";
import "./globals.css";

const industrialDisplay = Barlow_Condensed({
  variable: "--font-industrial-display",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const technicalSans = Rajdhani({
  variable: "--font-technical-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const metadataBase = new URL(`${protocol}://${host}`);
  const title = "CEN CAL Collision | Auto Body & Collision Repair in Patterson, CA";
  const description = "Professional collision repair, auto body work, paint refinishing, frame repair, and insurance claim assistance at CEN CAL Collision in Patterson, California.";
  const socialImage = new URL("/og.png", metadataBase).toString();

  return {
    metadataBase,
    title,
    description,
    keywords: [
      "collision repair Patterson CA",
      "auto body shop Patterson CA",
      "body shop Patterson CA",
      "automotive paint repair Patterson CA",
    ],
    alternates: { canonical: "/" },
    icons: { icon: "/images/cencal/cencal-logo.jpg", shortcut: "/images/cencal/cencal-logo.jpg" },
    openGraph: {
      type: "website",
      url: metadataBase,
      siteName: "CEN CAL Collision",
      title,
      description,
      locale: "en_US",
      images: [{ url: socialImage, width: 1732, height: 909, alt: "CEN CAL Collision — Collision repair done right in Patterson, California" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
    other: {
      "geo.region": "US-CA",
      "geo.placename": "Patterson",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${industrialDisplay.variable} ${technicalSans.variable}`}>{children}</body>
    </html>
  );
}
