"use client";

import { useState } from "react";
import Link from "next/link";
import EsurpysNavigation from "@/shared/EsurpysNavigation";
import { useLanguage } from "@/shared/LanguageProvider";
import CountryFlag from "@/components/CountryFlag";

const QUICK_COUNTRIES = [
  { href: "/us", flagCode: "US", en: "USA", ru: "США" },
  { href: "/uk", flagCode: "GB", en: "United Kingdom", ru: "Британия" },
  { href: "/de", flagCode: "DE", en: "Germany", ru: "Германия" },
  { href: "/ca", flagCode: "CA", en: "Canada", ru: "Канада" },
  { href: "/au", flagCode: "AU", en: "Australia", ru: "Австралия" },
  { href: "/nl", flagCode: "NL", en: "Netherlands", ru: "Нидерланды" },
] as const;

const content = {
  en: {
    eyebrow: "YOUR JOURNEY STARTS HERE",
    title: "Your future has no borders.",
    subtitle:
      "Explore countries, discover immigration pathways, and find out what you need to make your next move.",
    primaryCta: "Find my visa options",
    secondaryCta: "Explore countries",
    disclaimerCta: "Disclaimer",
    aboutTitle: "Immigration, made clearer.",
    aboutText:
      "Esurpys helps you explore your options, understand requirements, and prepare for your journey to a new country.",
    navigatorTitle: "Personal Visa Navigator",
    navigatorDescription:
      "Tell us about your background and goals. Explore potential immigration pathways and discover what to prepare next.",
    navigatorButton: "Open navigator",
    countriesTitle: "Explore Countries",
    countriesDescription:
      "Discover destinations and learn about living, working, studying, and relocating around the world.",
    countriesButton: "Browse countries",
    aboutCardTitle: "About Esurpys",
    aboutCardDescription:
      "Learn about our mission and how we want to make immigration information easier to understand.",
    aboutButton: "Learn about us",
    featuresTitle: "One platform. More possibilities.",
    feature1Title: "Explore your options",
    feature1Text:
      "Start with your goals, experience, and plans for the future.",
    feature2Title: "Understand the requirements",
    feature2Text:
      "Identify questions to investigate and documents you may need.",
    feature3Title: "Plan your next steps",
    feature3Text:
      "Turn your research into a clearer preparation plan.",
    disclaimer:
      "Esurpys provides informational guidance, not legal advice. Immigration requirements vary by country and may change. Always verify information with official government sources.",
    footer: "Explore your world with Esurpys.",
  },
  ru: {
    eyebrow: "ТВОЙ ПУТЬ НАЧИНАЕТСЯ ЗДЕСЬ",
    title: "У твоего будущего нет границ.",
    subtitle:
      "Изучай страны, находи возможные иммиграционные маршруты и узнавай, что потребуется для следующего шага.",
    primaryCta: "Подобрать варианты виз",
    secondaryCta: "Изучить страны",
    disclaimerCta: "Дисклеймер",
    aboutTitle: "Иммиграция — понятнее и доступнее.",
    aboutText:
      "Esurpys помогает изучать возможные варианты переезда, разбираться в требованиях и планировать путь в новую страну.",
    navigatorTitle: "Персональный визовый навигатор",
    navigatorDescription:
      "Расскажи о своём опыте и целях. Изучи возможные иммиграционные маршруты и узнай, что стоит подготовить.",
    navigatorButton: "Открыть навигатор",
    countriesTitle: "Каталог стран",
    countriesDescription:
      "Изучай направления и узнавай о жизни, работе, учёбе и переезде в разные страны мира.",
    countriesButton: "Открыть каталог",
    aboutCardTitle: "О проекте Esurpys",
    aboutCardDescription:
      "Узнай о нашей цели и о том, как мы хотим сделать информацию об иммиграции понятнее.",
    aboutButton: "О проекте",
    featuresTitle: "Одна платформа. Больше возможностей.",
    feature1Title: "Изучай свои варианты",
    feature1Text:
      "Начни со своих целей, опыта и планов на будущее.",
    feature2Title: "Разбирайся в требованиях",
    feature2Text:
      "Определи, что нужно уточнить и какие документы могут потребоваться.",
    feature3Title: "Планируй следующие шаги",
    feature3Text:
      "Преврати поиск информации в понятный план подготовки.",
    disclaimer:
      "Esurpys предоставляет информационные материалы, а не юридические консультации. Иммиграционные требования различаются по странам и могут меняться. Всегда проверяй информацию по официальным государственным источникам.",
    footer: "Исследуй мир вместе с Esurpys.",
  },
} as const;

export default function HomePage() {
  const { language } = useLanguage();
  const t = content[language];
  const [heroImageVisible, setHeroImageVisible] = useState(true);

  const cards = [
    {
      href: "/navigator",
      number: "01",
      icon: "◎",
      title: t.navigatorTitle,
      description: t.navigatorDescription,
      button: t.navigatorButton,
      featured: true,
    },
    {
      href: "/countries",
      number: "02",
      icon: "🌎",
      title: t.countriesTitle,
      description: t.countriesDescription,
      button: t.countriesButton,
      featured: false,
    },
    {
      href: "/about",
      number: "03",
      icon: "✳",
      title: t.aboutCardTitle,
      description: t.aboutCardDescription,
      button: t.aboutButton,
      featured: false,
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <EsurpysNavigation />

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          {heroImageVisible && (
            <img
              src="/images/new-york-hero.jpg"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setHeroImageVisible(false)}
              className="h-full w-full object-cover object-center opacity-75"
            />
          )}
          <div className="absolute inset-0 bg-slate-950/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-transparent to-slate-950" />
          <div className="absolute -right-32 -top-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute -left-32 top-52 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-7 px-4 py-9 sm:gap-12 sm:px-6 sm:py-28 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="drop-shadow-[0_2px_18px_rgba(2,6,23,0.9)]">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
              {t.eyebrow}
            </p>
            <h1 className="max-w-3xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-6xl sm:leading-[1.08] lg:text-7xl">
              {t.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-200 sm:mt-7 sm:text-lg sm:leading-8">
              {t.subtitle}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-9 sm:flex sm:flex-wrap sm:gap-4">
              <Link
                href="/navigator"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-3 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-950/40 transition hover:bg-cyan-300 sm:gap-2 sm:px-6 sm:py-3.5 sm:text-base"
              >
                <span className="truncate">{t.primaryCta}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/countries"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-slate-950/60 px-3 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-cyan-400/50 hover:bg-slate-900/80 sm:px-6 sm:py-3.5 sm:text-base"
              >
                {t.secondaryCta}
              </Link>
              <Link
                href="/disclaimer"
                className="hidden items-center justify-center rounded-xl border border-amber-400/35 bg-slate-950/60 px-6 py-3.5 text-base font-semibold text-amber-200 backdrop-blur-sm transition hover:border-amber-400/60 hover:bg-amber-400/15 sm:inline-flex"
              >
                {t.disclaimerCta}
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 sm:mt-6 sm:text-sm">
              <p>
                {language === "en"
                  ? "Work · Study · Business · Family · More"
                  : "Работа · Учёба · Бизнес · Семья · Другое"}
              </p>
              <Link
                href="/disclaimer"
                className="font-medium text-amber-200/90 underline underline-offset-4 transition hover:text-amber-100 sm:hidden"
              >
                {t.disclaimerCta}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-0 rounded-[2rem] bg-cyan-400/15 blur-2xl" />
            <div className="relative rounded-2xl border border-cyan-400/25 bg-slate-900/80 p-4 shadow-2xl backdrop-blur-md sm:rounded-[2rem] sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5 sm:pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-400 sm:text-xs">
                    {language === "en" ? "Quick start" : "Быстрый старт"}
                  </p>
                  <h2 className="mt-0.5 text-lg font-semibold text-white sm:mt-1 sm:text-xl">
                    {language === "en"
                      ? "Choose a country to test"
                      : "Выбери страну для теста"}
                  </h2>
                </div>
                <Link
                  href="/navigator"
                  aria-label={language === "en" ? "Open all tests" : "Открыть все тесты"}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 transition hover:bg-cyan-400/20 sm:h-11 sm:w-11 sm:rounded-2xl"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 sm:h-5 sm:w-5"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </Link>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3">
                {QUICK_COUNTRIES.map((country) => (
                  <Link
                    key={country.href}
                    href={country.href}
                    className="group flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/75 p-2.5 sm:gap-3 sm:rounded-2xl sm:p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-400/10"
                  >
                    <CountryFlag
                      code={country.flagCode}
                      name={language === "en" ? country.en : country.ru}
                      className="h-5 w-7 shrink-0 rounded-[3px] sm:h-7 sm:w-10 sm:rounded-[4px] ring-1 ring-white/15"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-white sm:text-sm">
                        {language === "en" ? country.en : country.ru}
                      </p>
                      <p className="text-[11px] font-medium text-cyan-300 sm:text-xs transition group-hover:text-cyan-200">
                        {language === "en" ? "Start quiz →" : "Пройти тест →"}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                href="/world-navigator"
                className="mt-4 flex w-full items-center justify-between gap-3 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-2.5 text-xs font-semibold text-cyan-200 sm:px-4 sm:py-3.5 sm:text-sm transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
              >
                <span>
                  {language === "en"
                    ? "Not sure? Compare all countries"
                    : "Не выбрал? Сравнить все страны"}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
              Esurpys
            </p>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-4xl">
              {t.aboutTitle}
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-400">
              {t.aboutText}
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { number: "01", title: t.feature1Title, description: t.feature1Text },
              { number: "02", title: t.feature2Title, description: t.feature2Text },
              { number: "03", title: t.feature3Title, description: t.feature3Text },
            ].map((feature) => (
              <div
                key={feature.number}
                className="rounded-2xl border border-white/10 bg-slate-950/60 p-6"
              >
                <p className="text-sm font-bold text-cyan-400">{feature.number}</p>
                <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
              {language === "en" ? "EXPLORE ESURPYS" : "ИЗУЧАЙ ESURPYS"}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">
              {language === "en"
                ? "Where would you like to start?"
                : "С чего хочешь начать?"}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-400">
            {language === "en"
              ? "Choose a section to continue exploring your opportunities."
              : "Выбери раздел, чтобы продолжить изучение своих возможностей."}
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group flex min-h-72 flex-col rounded-2xl border p-6 transition duration-200 hover:-translate-y-1 ${
                card.featured
                  ? "border-cyan-400/30 bg-cyan-400/[0.06] hover:border-cyan-400/60"
                  : "border-white/10 bg-slate-900/60 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${
                    card.featured
                      ? "bg-cyan-400/10 text-cyan-300"
                      : "bg-white/5 text-slate-200"
                  }`}
                >
                  {card.icon}
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  {card.number}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold">{card.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
                {card.description}
              </p>

              <div className="mt-6 flex items-center justify-between text-sm font-semibold text-cyan-300">
                <span>{card.button}</span>
                <span
                  className="transition group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}