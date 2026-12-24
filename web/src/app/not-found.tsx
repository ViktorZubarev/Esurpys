"use client";

import Link from "next/link";
import EsurpysNavigation from "@/shared/EsurpysNavigation";
import { useLanguage } from "@/shared/LanguageProvider";

export default function NotFound() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <EsurpysNavigation />

      <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-28 text-center">
        <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
          404
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {isEnglish ? "Page not found" : "Страница не найдена"}
        </h1>

        <p className="mt-4 text-base leading-7 text-slate-400">
          {isEnglish
            ? "The page you are looking for may have moved or no longer exists."
            : "Похоже, эта страница переехала или её больше не существует."}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/navigator"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            {isEnglish ? "Open Visa Navigator" : "Открыть навигатор"}
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10"
          >
            {isEnglish ? "Back to home" : "На главную"}
          </Link>
        </div>
      </section>
    </main>
  );
}