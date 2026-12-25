"use client";

import Link from "next/link";
import { countries } from "@/lib/countries";
import CountryFlag from "@/components/CountryFlag";
import EsurpysNavigation from "@/shared/EsurpysNavigation";
import { useLanguage } from "@/shared/LanguageProvider";

const QUIZ_HREF_BY_SLUG: Record<string, string> = {
  "united-states": "/us",
  germany: "/de",
  "united-kingdom": "/uk",
  canada: "/ca",
  australia: "/au",
  netherlands: "/nl",
};

type CountryDetailClientProps = {
  slug: string;
};

export default function CountryDetailClient({
  slug,
}: CountryDetailClientProps) {
  const { language } = useLanguage();

  const country = countries.find((item) => item.slug === slug);

  if (!country) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <div className="max-w-lg text-center">
          <h1 className="text-3xl font-bold">
            {language === "en" ? "Country not found" : "Страна не найдена"}
          </h1>

          <Link
            href="/countries"
            className="mt-6 inline-block text-cyan-400 hover:text-cyan-300"
          >
            {language === "en" ? "Back to countries" : "Вернуться к странам"}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <EsurpysNavigation />

      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-14">
        <Link
          href="/countries"
          className="text-sm text-cyan-400 hover:text-cyan-300"
        >
          ← {language === "en" ? "All countries" : "Все страны"}
        </Link>

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
          <CountryFlag
            code={country.flag as "US" | "DE" | "GB" | "CA" | "AU" | "NL"}
            name={country.name.en}
            className="h-16 w-24 rounded-lg ring-1 ring-white/10"
          />

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              {country.region[language]}
            </p>

            <h1 className="mt-1.5 text-lg font-bold sm:text-2xl sm:mt-2 sm:text-6xl">
              {country.name[language]}
            </h1>

            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-400">
              {country.summary[language]}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {country.categories[language].map((category) => (
              <span
                key={category}
                className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300"
              >
                {category}
              </span>
            ))}
          </div>

          {QUIZ_HREF_BY_SLUG[country.slug] && (
            <Link
              href={QUIZ_HREF_BY_SLUG[country.slug]}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-300"
            >
              {language === "en"
                ? `Start ${country.name.en} visa quiz`
                : `Пройти визовый тест (${country.name.ru})`}
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>

        <div className="mt-14 space-y-6">
          {country.sections.map((section) => (
            <section
              key={section.title.en}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:rounded-3xl sm:p-9"
            >
              <h2 className="text-lg font-bold sm:text-2xl">
                {section.title[language]}
              </h2>

              <p className="mt-3 leading-7 text-slate-400">
                {section.description[language]}
              </p>

              <ul className="mt-6 space-y-3">
                {section.points[language].map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 leading-7 text-slate-300"
                  >
                    <span className="text-cyan-400" aria-hidden="true">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-8 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 text-sm leading-6 text-slate-400">
          {language === "en"
            ? "This page is an introductory guide, not legal, immigration, financial or professional advice. Requirements can change. Always verify current information with official sources."
            : "Эта страница — ознакомительный материал, а не юридическая, иммиграционная, финансовая или профессиональная консультация. Требования могут меняться. Всегда проверяй актуальную информацию в официальных источниках."}
        </p>
      </section>
    </main>
  );
}