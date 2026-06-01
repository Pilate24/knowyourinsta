import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KnowYourInsta — AI-Powered Instagram Intelligence Platform",
  description:
    "KnowYourInsta uses advanced AI to analyze any public Instagram profile. Uncover audience demographics, engagement trends, influencer scores, growth predictions, and AI-driven content recommendations.",
  keywords: ["Instagram analytics", "AI Instagram tool", "social media analytics", "influencer analytics"],
  openGraph: {
    title: "KnowYourInsta — AI-Powered Instagram Intelligence",
    description: "Analyze any public Instagram profile with AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body style={{ background: "#050505", color: "#fff", margin: 0, overflowX: "hidden" }}>
        {children}
      </body>
    </html>
  );
}
