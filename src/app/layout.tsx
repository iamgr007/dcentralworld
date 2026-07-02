import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "dcentral.world — A Civilization, Decentralized",
  description:
    "The umbrella of the dcentral federation: energy, music, media, education, healthcare, and clothing — every pillar of a civilization, rebuilt without middlemen. Owned by the people who use it.",
  keywords: [
    "decentralization",
    "decentralized energy",
    "decentralized music",
    "web3",
    "virtual power plant",
    "circular economy",
    "decentralized education",
    "ownership",
    "dcentral",
  ],
  openGraph: {
    title: "dcentral.world — A Civilization, Decentralized",
    description:
      "Energy, music, media, education, healthcare, clothing. Every pillar of civilization, rebuilt without middlemen.",
    type: "website",
    siteName: "dcentral.world",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
