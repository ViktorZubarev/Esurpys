import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/shared/LanguageProvider";
import EsurpysFooter from "@/shared/EsurpysFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://esurpys.vercel.app"),
  title: {
    default: "Esurpys — Visa & Immigration Navigator",
    template: "%s | Esurpys",
  },
  description:
    "Compare visa pathways for the USA, UK, Germany, Canada, Australia, and the Netherlands with interactive eligibility quizzes and an AI advisor.",
  openGraph: {
    type: "website",
    siteName: "Esurpys",
    title: "Esurpys — Visa & Immigration Navigator",
    description:
      "Compare visa pathways for 6 countries with interactive quizzes, clear requirement checks, and an AI advisor.",
    url: "https://esurpys.vercel.app",
    images: [
      {
        url: "/images/new-york-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Esurpys — Visa & Immigration Navigator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Esurpys — Visa & Immigration Navigator",
    description:
      "Compare visa pathways for 6 countries with interactive quizzes and an AI advisor.",
    images: ["/images/new-york-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <LanguageProvider>
          <div className="flex-1">{children}</div>
          <EsurpysFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}