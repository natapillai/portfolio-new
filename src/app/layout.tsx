import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Natarajan Pillai — Software Engineer",
  description:
    "Software Engineer with 2+ years of experience building backend systems and cloud infrastructure. Former AWS engineer with experience in distributed storage, security, and observability.",
  openGraph: {
    title: "Natarajan Pillai — Software Engineer",
    description:
      "Software Engineer with 2+ years of experience building backend systems and cloud infrastructure. Former AWS engineer with experience in S3 ShardStore.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
