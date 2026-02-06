import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WanderWeird — Hidden Gems Road Trip Planner",
  description:
    "Discover quirky, forgotten, and wonderful places that guidebooks overlook. AI-powered road trip itineraries for the curious traveler.",
  openGraph: {
    title: "WanderWeird — Hidden Gems Road Trip Planner",
    description:
      "Discover quirky, forgotten, and wonderful places that guidebooks overlook.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="noise-bg">{children}</body>
    </html>
  );
}
