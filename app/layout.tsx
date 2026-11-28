import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pillion — Free Ride | Share the journey, not the cost",
  description:
    "Pillion connects people travelling the same route. Offer a spare seat or ask for a lift — always free, always friendly. Launching soon.",
  openGraph: {
    title: "Pillion — Free Ride",
    description:
      "Share the journey, not the cost. Got an empty seat? Share the ride, free.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pillion — Free Ride",
    description: "Share the journey, not the cost. Launching soon.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
