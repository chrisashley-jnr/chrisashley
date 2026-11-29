import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Christian Ashley — Product Portfolio",
  description:
    "Christian Ashley's product portfolio, featuring fintech product management experience and selected product design work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans text-sm leading-relaxed">
        <a
          href="#main"
          className="absolute left-4 top-4 -translate-y-[200%] bg-white focus:translate-y-0 transition-transform"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
