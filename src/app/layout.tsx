import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Altriax | AI-First Marketing Agency",
  description: "We make AI your brand's biggest fan. Optimize your presence for ChatGPT, Claude, Perplexity—the AI tools reshaping how customers discover and choose products.",
  keywords: ["AI marketing", "AI SEO", "ChatGPT optimization", "AI advertising", "conversational ads", "AI-first marketing"],
  authors: [{ name: "Altriax" }],
  openGraph: {
    title: "Altriax | Make AI Your Brand's Biggest Fan",
    description: "When AI recommends products, we make sure they recommend yours. Welcome to marketing for the AI age.",
    url: "https://altriax.com",
    siteName: "Altriax",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Altriax | AI-First Marketing",
    description: "We make AI your brand's biggest fan. Marketing for the AI age.",
  },
  robots: {
    index: true,
    follow: true,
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
        <meta name="theme-color" content="#fafafa" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
