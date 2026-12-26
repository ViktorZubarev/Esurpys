"use client";

import Link from "next/link";
import { useLanguage } from "@/shared/LanguageProvider";

export default function EsurpysFooter() {
  const { language } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-slate-900/30">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-white">
            {language === "en" ? "Contact us" : "Связаться с нами"}
          </h3>

          <a
            href="mailto:esurpys@outlook.com?subject=Esurpys%20-%20Contact"
            className="w-fit rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2.5 text-sm font-medium text-cyan-300 transition hover:border-cyan-400/50 hover:bg-cyan-400/10 sm:py-3"
          >
            {language === "en" ? "Send an email" : "Написать письмо"}
          </a>

          <p className="text-xs text-slate-500">
            {language === "en"
              ? "If the button doesn't work, email us at:"
              : "Если кнопка не работает, напиши на почту:"}{" "}
            <a
              href="mailto:esurpys@outlook.com"
              className="text-slate-400 hover:text-cyan-300"
            >
              esurpys@outlook.com
            </a>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-slate-600">
          <span>© 2026 Esurpys.</span>
          <Link
            href="/disclaimer"
            className="text-slate-400 transition hover:text-cyan-300"
          >
            {language === "en"
              ? "Disclaimer & Legal Notice"
              : "Дисклеймер и правовая информация"}
          </Link>
        </div>
      </div>
    </footer>
  );
}