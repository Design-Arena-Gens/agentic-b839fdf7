import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Avery Chen — Frontend Developer",
  description:
    "Portfolio for a frontend developer blending React and Angular to ship reliable, scalable experiences.",
  metadataBase: new URL("https://agentic-b839fdf7.vercel.app"),
  openGraph: {
    title: "Avery Chen — Frontend Developer",
    description:
      "Frontend engineer crafting React and Angular experiences, design systems, and dashboards.",
    url: "https://agentic-b839fdf7.vercel.app",
    siteName: "Avery Chen Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avery Chen — Frontend Developer",
    description:
      "Frontend engineer crafting React and Angular experiences, design systems, and dashboards.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-950 text-slate-50`}>
        <Script src="/angular-widget/polyfills.js" strategy="afterInteractive" />
        <Script src="/angular-widget/main.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
