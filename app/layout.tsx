import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { ZkpArtifactLog } from "@/components/ZkpArtifactLog";
import "./globals.css";

export const metadata: Metadata = {
  title: "Privacy-Preserving KYC",
  description: "Browser-first KYC with zero-knowledge proof verification.",
};

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-full flex-col bg-slate-950 font-sans text-slate-100 antialiased">
        <ZkpArtifactLog />
        <div className="flex min-h-screen flex-1 flex-col">
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
