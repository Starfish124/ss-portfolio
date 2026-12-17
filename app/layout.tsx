import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

// Closest free face to Alliance No.1 (the palantir.com typeface)
const display = Schibsted_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ss-portfolio-delta.vercel.app"),
  title: "SARVESH SINGH · AI SYSTEMS",
  description:
    "Thirteen AI systems shipped in 2026. Local coding agents and audit copilots for a Big Six firm, the Stride agent products, and a language model powered by living plants. Local models, sovereign data.",
  openGraph: {
    title: "SARVESH SINGH · AI SYSTEMS",
    description:
      "Thirteen AI systems shipped in 2026. Scroll to take the processor apart.",
    type: "website",
    siteName: "SARVESH SINGH",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "SARVESH SINGH · AI SYSTEMS",
    description:
      "Thirteen AI systems shipped in 2026. Scroll to take the processor apart.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4f2ed",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[70]" />
      </body>
    </html>
  );
}
