import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORGE — The Autonomous Outbound Engine",
  description:
    "FORGE researches every prospect, writes genuinely personal emails, follows up at exactly the right moment, and books the meeting — without a human touching it.",
  keywords: "AI sales automation, outbound sales, lead generation, email sequences, B2B SaaS",
  openGraph: {
    title: "FORGE — The Autonomous Outbound Engine",
    description:
      "Your pipeline, already booked. AI-powered outbound that finds leads, writes personalised outreach, and books meetings autonomously.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts with preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-instrument-serif: 'Instrument Serif', Georgia, 'Times New Roman', serif;
            --font-geist: 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
          }
          body {
            font-family: var(--font-geist);
          }
        `}</style>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
