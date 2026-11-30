"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type ShareResultsBarProps = {
  lang: "ru" | "en";
  summaryText: string;
  compact?: boolean;
};

const SITE_URL = "https://esurpys.vercel.app";

const TEXT = {
  ru: {
    title: "Поделиться результатом",
    subtitle: "Отправьте подборку в мессенджер, соцсети или скопируйте текст",
    shareBtn: "Поделиться",
    copyBtn: "Скопировать",
    copiedBtn: "✓ Скопировано",
    instagramHint: "✓ Текст и ссылка скопированы — вставьте в Instagram Stories или Direct",
  },
  en: {
    title: "Share your result",
    subtitle: "Send your breakdown to messengers, social media, or copy it",
    shareBtn: "Share",
    copyBtn: "Copy text",
    copiedBtn: "✓ Copied",
    instagramHint: "✓ Text & link copied — paste into Instagram Stories or Direct",
  },
} as const;

export default function ShareResultsBar({
  lang,
  summaryText,
  compact = false,
}: ShareResultsBarProps) {
  const t = TEXT[lang];
  const pathname = usePathname() || "/";
  const shareUrl = `${SITE_URL}${pathname}`;
  const [copiedMode, setCopiedMode] = useState<"default" | "instagram" | null>(
    null
  );
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function markCopied(mode: "default" | "instagram") {
    setCopiedMode(mode);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopiedMode(null);
    }, 3500);
  }

  async function copyPayload(mode: "default" | "instagram") {
    const currentUrl =
      typeof window !== "undefined" ? window.location.href : shareUrl;
    const payload = `${summaryText}\n${currentUrl}`;
    try {
      await navigator.clipboard.writeText(payload);
      markCopied(mode);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  }

  async function handleNativeShare() {
    const currentUrl =
      typeof window !== "undefined" ? window.location.href : shareUrl;
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: "Esurpys",
          text: summaryText,
          url: currentUrl,
        });
        return;
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
      }
    }
    await copyPayload("default");
  }

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(summaryText);
  const encodedFull = encodeURIComponent(`${summaryText} ${shareUrl}`);

  const socialLinks = [
    {
      name: "Telegram",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      className:
        "border-sky-400/35 bg-sky-500/15 text-sky-200 hover:border-sky-400/70 hover:bg-sky-500/25",
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodedFull}`,
      className:
        "border-emerald-400/35 bg-emerald-500/15 text-emerald-200 hover:border-emerald-400/70 hover:bg-emerald-500/25",
    },
    {
      name: "VK",
      href: `https://vk.com/share.php?url=${encodedUrl}&title=${encodedText}`,
      className:
        "border-blue-400/35 bg-blue-500/15 text-blue-200 hover:border-blue-400/70 hover:bg-blue-500/25",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/",
      onClick: () => {
        void copyPayload("instagram");
      },
      className:
        "border-pink-400/35 bg-gradient-to-r from-pink-500/15 via-rose-500/15 to-amber-500/15 text-pink-200 hover:border-pink-400/70 hover:from-pink-500/25 hover:to-amber-500/25",
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
      className:
        "border-white/20 bg-white/[0.06] text-slate-100 hover:border-white/45 hover:bg-white/15",
    },
    {
      name: "Threads",
      href: `https://www.threads.net/intent/post?text=${encodedFull}`,
      className:
        "border-slate-400/30 bg-slate-800/80 text-slate-200 hover:border-slate-300/60 hover:bg-slate-700/80",
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      className:
        "border-indigo-400/35 bg-indigo-500/15 text-indigo-200 hover:border-indigo-400/70 hover:bg-indigo-500/25",
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      className:
        "border-cyan-400/30 bg-cyan-500/15 text-cyan-200 hover:border-cyan-400/60 hover:bg-cyan-500/25",
    },
    {
      name: "Reddit",
      href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedText}`,
      className:
        "border-orange-400/35 bg-orange-500/15 text-orange-200 hover:border-orange-400/70 hover:bg-orange-500/25",
    },
  ];

  return (
    <div
      className={`rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/[0.1] via-slate-900/90 to-blue-500/[0.1] shadow-lg shadow-black/20 ${
        compact ? "p-4" : "p-4 sm:p-5"
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-white">{t.title}</p>
          <p className="text-xs text-slate-300">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-3.5 w-3.5"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            {t.shareBtn}
          </button>

          <button
            type="button"
            onClick={() => void copyPayload("default")}
            className="rounded-xl border border-white/20 bg-slate-950/75 px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-white"
          >
            {copiedMode === "default" ? t.copiedBtn : t.copyBtn}
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {socialLinks.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={item.onClick}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${item.className}`}
          >
            {item.name} ↗
          </a>
        ))}
      </div>

      {copiedMode === "instagram" && (
        <p className="mt-2.5 text-xs font-medium text-pink-200">
          {t.instagramHint}
        </p>
      )}
    </div>
  );
}