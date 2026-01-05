import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GammaSweep | Enterprise Sweepstakes & Gaming Infrastructure",
  description: "Scalable, compliant infrastructure for social sweepstakes and gaming platforms. Built for founders, operators, and technical decision-makers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}

