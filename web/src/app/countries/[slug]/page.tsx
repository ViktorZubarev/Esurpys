import type { Metadata } from "next";
import { Suspense } from "react";
import { countries } from "@/lib/countries";
import CountryDetailClient from "./CountryDetailClient";

export function generateStaticParams() {
  return countries.map((country) => ({
    slug: country.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const country = countries.find((item) => item.slug === slug);

  if (!country) {
    return {
      title: "Country not found",
    };
  }

  return {
    title: `${country.name.en} Guide`,
    description: country.summary.en,
    openGraph: {
      title: `${country.name.en} Immigration Guide | Esurpys`,
      description: country.summary.en,
    },
  };
}

export default async function CountryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100">
          <p className="text-slate-400">Loading...</p>
        </div>
      }
    >
      <CountryDetailClient slug={slug} />
    </Suspense>
  );
}