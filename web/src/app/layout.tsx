import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Esurpys",
      url: "https://esurpys.vercel.app",
      inLanguage: ["en", "ru"],
    },
    {
      "@type": "WebApplication",
      name: "Esurpys — Visa & Immigration Navigator",
      url: "https://esurpys.vercel.app",
      applicationCategory: "ReferenceApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      description:
        "Interactive visa eligibility quizzes and comparison across the USA, UK, Germany, Canada, Australia, and the Netherlands.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://esurpys.vercel.app"),
  title: {
    default: "Esurpys — Visa & Immigration Navigator",
    template: "%s | Esurpys",
  },
  description:
    "Compare visa pathways for the USA, UK, Germany, Canada, Australia, and the Netherlands. Бесплатный тест на визу и иммиграцию для 6 стран (EN / RU).",
  keywords: [
    "visa navigator",
    "immigration quiz",
    "US visa eligibility",
    "Germany Chancenkarte",
    "UK Skilled Worker",
    "Canada Express Entry",
    "Australia skilled visa",
    "Netherlands HSM",
    "визовый навигатор",
    "тест на визу",
    "иммиграция",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          <div className="flex-1">{children}</div>
          <EsurpysFooter />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}