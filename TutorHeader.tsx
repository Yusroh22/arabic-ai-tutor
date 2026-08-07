"use client";

import Link from "next/link";
import { Level, UiLanguage } from "@/lib/types";

const levels: { value: Level; en: string; ar: string }[] = [
  { value: "beginner", en: "Beginner", ar: "مبتدئ" },
  { value: "intermediate", en: "Intermediate", ar: "متوسط" },
  { value: "advanced", en: "Advanced", ar: "متقدم" },
];

interface Props {
  level: Level;
  onLevelChange: (l: Level) => void;
  uiLanguage: UiLanguage;
  onLanguageChange: (l: UiLanguage) => void;
  onClear: () => void;
}

export default function TutorHeader({
  level,
  onLevelChange,
  uiLanguage,
  onLanguageChange,
  onClear,
}: Props) {
  const t = (en: string, ar: string) => (uiLanguage === "ar" ? ar : en);

  return (
    <header className="border-b border-ink/10 bg-parchment/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-kufi text-xl text-lapis-deep">هُدى</span>
            <span className="hidden font-display text-base text-ink sm:inline">
              {t("Hudā Tutor", "معلمة هُدى")}
            </span>
          </Link>

          {/* language toggle, always visible */}
          <div className="flex items-center rounded-full border border-ink/15 bg-parchment-dim p-0.5 text-xs font-semibold md:hidden">
            <button
              onClick={() => onLanguageChange("en")}
              className={`rounded-full px-3 py-1.5 transition ${
                uiLanguage === "en" ? "bg-lapis-deep text-parchment" : "text-ink-soft"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange("ar")}
              className={`rounded-full px-3 py-1.5 transition ${
                uiLanguage === "ar" ? "bg-lapis-deep text-parchment" : "text-ink-soft"
              }`}
            >
              عربي
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          {/* level selector */}
          <div
            className="flex items-center gap-1 rounded-full border border-ink/15 bg-parchment-dim p-0.5"
            role="group"
            aria-label={t("Learner level", "المستوى")}
          >
            {levels.map((l) => (
              <button
                key={l.value}
                onClick={() => onLevelChange(l.value)}
                className={`rounded-full px-3 py-1.5 font-body text-xs font-medium transition ${
                  level === l.value
                    ? "bg-emerald text-parchment"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {t(l.en, l.ar)}
              </button>
            ))}
          </div>

          {/* language toggle, desktop */}
          <div className="hidden items-center rounded-full border border-ink/15 bg-parchment-dim p-0.5 text-xs font-semibold md:flex">
            <button
              onClick={() => onLanguageChange("en")}
              className={`rounded-full px-3 py-1.5 transition ${
                uiLanguage === "en" ? "bg-lapis-deep text-parchment" : "text-ink-soft"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange("ar")}
              className={`rounded-full px-3 py-1.5 transition ${
                uiLanguage === "ar" ? "bg-lapis-deep text-parchment" : "text-ink-soft"
              }`}
            >
              عربي
            </button>
          </div>

          <button
            onClick={onClear}
            className="rounded-full border border-burgundy/30 px-3 py-1.5 font-body text-xs font-medium text-burgundy transition hover:bg-burgundy/10"
          >
            {t("Clear chat", "مسح المحادثة")}
          </button>
        </div>
      </div>
    </header>
  );
}
