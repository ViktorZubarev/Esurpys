"use client";

import Link from "next/link";
import EsurpysNavigation from "@/shared/EsurpysNavigation";
import { useLanguage } from "@/shared/LanguageProvider";

const content = {
  en: {
    badge: "LEGAL & INFORMATIONAL NOTICE",
    title: "Disclaimer",
    intro:
      "Please read this notice carefully before using Esurpys quizzes, country guides, or AI advisor tools.",
    backHome: "← Back to home",
    openNavigator: "Open Visa Navigator →",
    sections: [
      {
        number: "01",
        title: "Informational purpose only — not legal advice",
        text: "All content on Esurpys, including visa quizzes, country overviews, checklists, and route comparisons, is provided solely for general informational and educational navigation. Esurpys is not a law firm, does not provide legal, immigration, tax, or financial advice, and no attorney-client relationship is created by using this website.",
      },
      {
        number: "02",
        title: "No guarantee of visa eligibility or approval",
        text: "Match scores, percentages, and route rankings reflect simplified profile heuristics and do not represent official government decisions or approval probabilities. Final visa eligibility is determined exclusively by immigration officers and consular authorities of the respective country based on your full documentation and interview.",
      },
      {
        number: "03",
        title: "AI Advisor limitations",
        text: "The optional AI Visa Advisor generates automated preliminary summaries based on the details you enter. AI outputs may contain simplifications, inaccuracies, or outdated interpretations of policy thresholds. Always treat AI suggestions as a starting checklist rather than a formal eligibility assessment.",
      },
      {
        number: "04",
        title: "Changing immigration laws & thresholds",
        text: "Visa rules, salary thresholds, points cut-offs, processing fees, proof-of-funds amounts, and bilateral agreements change frequently. Esurpys does not warrant that all numbers or program details remain current at the moment you apply.",
      },
      {
        number: "05",
        title: "Personal responsibility & licensed counsel",
        text: "Before submitting any visa application, paying fees, signing employment or study contracts, or making relocation commitments, you should verify every requirement on official government portals and, when dealing with complex cases (prior refusals, status violations, protection claims), consult a licensed immigration lawyer or regulated adviser.",
      },
    ],
    sourcesTitle: "Official government immigration sources",
    sourcesSubtitle:
      "Always cross-check current rules directly on official government websites:",
    updated: "Last updated: December 2026 · Esurpys Platform",
  },
  ru: {
    badge: "ПРАВОВАЯ ИНФОРМАЦИЯ",
    title: "Дисклеймер и отказ от ответственности",
    intro:
      "Пожалуйста, внимательно ознакомьтесь с этими условиями перед использованием визовых тестов, справочника стран и ИИ-советника Esurpys.",
    backHome: "← На главную",
    openNavigator: "Открыть навигатор →",
    sections: [
      {
        number: "01",
        title: "Только справочная информация — не юридическая консультация",
        text: "Все материалы на сайте Esurpys — визовые тесты, описания программ, сравнения стран и чек-листы — носят исключительно ознакомительный и навигационный характер. Esurpys не является юридической компанией, не оказывает иммиграционных, правовых, налоговых или финансовых консультаций, а использование сервиса не создаёт отношений «юрист — клиент».",
      },
      {
        number: "02",
        title: "Отсутствие гарантий получения визы или ВНЖ",
        text: "Проценты совпадения, баллы и рейтинг направлений отражают упрощённую предварительную оценку по введённым ответам и не являются вероятностью одобрения. Окончательное решение о выдаче визы, разрешения на работу, учёбу или ВНЖ принимают исключительно государственные миграционные и консульские органы соответствующей страны.",
      },
      {
        number: "03",
        title: "Ограничения ИИ-советника",
        text: "Встроенный ИИ-советник автоматически формирует ориентировочный разбор на основе вашего описания. Ответы нейросети могут содержать упрощения, неточности или не учитывать редкие исключения и свежие поправки. Используйте выводы ИИ только как черновой список вопросов для дальнейшей проверки.",
      },
      {
        number: "04",
        title: "Изменение законов, порогов и требований",
        text: "Иммиграционное законодательство, минимальные пороги зарплат, проходные баллы, размеры сборов, требования к финансовым гарантиям и консульская практика регулярно меняются. Мы стараемся поддерживать актуальность данных, но не гарантируем, что все детали полностью соответствуют действующим правилам на момент вашей подачи.",
      },
      {
        number: "05",
        title: "Личная ответственность и профильные специалисты",
        text: "Перед подачей документов, оплатой пошлин, поступлением или переездом обязательно перепроверяйте требования на официальных правительственных порталах. В сложных ситуациях (предыдущие отказы, нарушения сроков пребывания, нестандартный статус) рекомендуем обратиться к лицензированному иммиграционному адвокату в выбранной стране.",
      },
    ],
    sourcesTitle: "Официальные государственные источники",
    sourcesSubtitle:
      "Проверяйте актуальные визовые требования напрямую на сайтах миграционных ведомств:",
    updated: "Обновлено: декабрь 2026 · Платформа Esurpys",
  },
} as const;

const OFFICIAL_SOURCES = [
  { name: "USA — USCIS", url: "https://www.uscis.gov/" },
  { name: "USA — Travel.State.Gov", url: "https://travel.state.gov/" },
  { name: "UK — GOV.UK Visas", url: "https://www.gov.uk/browse/visas-immigration" },
  { name: "Germany — Make it in Germany", url: "https://www.make-it-in-germany.com/en/" },
  { name: "Canada — IRCC", url: "https://www.canada.ca/en/immigration-refugees-citizenship.html" },
  { name: "Australia — Home Affairs", url: "https://immi.homeaffairs.gov.au/" },
  { name: "Netherlands — IND", url: "https://ind.nl/en" },
] as const;

export default function DisclaimerPage() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <EsurpysNavigation />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-amber-500/[0.07] blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-[120px]" />

        <div className="relative mx-auto max-w-5xl px-4 py-9 sm:px-8 sm:py-24">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-amber-300">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            {t.badge}
          </div>

          <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            {t.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
            >
              {t.backHome}
            </Link>
            <Link
              href="/navigator"
              className="inline-flex items-center rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              {t.openNavigator}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-9 sm:px-8 sm:py-20">
        <div className="space-y-6">
          {t.sections.map((section) => (
            <article
              key={section.number}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 sm:rounded-3xl sm:p-8"
            >
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                {section.number}
              </span>
              <h2 className="mt-1.5 text-lg font-bold text-white sm:mt-2 sm:text-2xl">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                {section.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-cyan-400/20 bg-slate-900/60 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white sm:text-xl">
            {t.sourcesTitle}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            {t.sourcesSubtitle}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {OFFICIAL_SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
              >
                {source.name} ↗
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-xs text-slate-500">{t.updated}</p>
      </section>
    </main>
  );
}