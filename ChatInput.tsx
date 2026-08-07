"use client";

import { useState, KeyboardEvent } from "react";
import { UiLanguage } from "@/lib/types";

interface Props {
  onSend: (text: string) => void;
  disabled?: boolean;
  uiLanguage: UiLanguage;
}

export default function ChatInput({ onSend, disabled, uiLanguage }: Props) {
  const [value, setValue] = useState("");
  const isRtl = uiLanguage === "ar";

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="border-t border-ink/10 bg-parchment/95 px-4 py-3 md:px-6 md:py-4">
      <div className="mx-auto flex max-w-4xl items-end gap-2">
        <textarea
          dir={isRtl ? "rtl" : "ltr"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder={
            isRtl ? "اكتب سؤالك عن اللغة العربية…" : "Ask anything about Arabic…"
          }
          className={`max-h-32 min-h-[46px] flex-1 resize-none rounded-2xl border border-ink/15 bg-white/70 px-4 py-3 font-body text-[15px] text-ink placeholder:text-ink-soft/60 focus:border-gold ${
            isRtl ? "ar-text font-naskh" : ""
          }`}
        />
        <button
          onClick={submit}
          disabled={disabled || !value.trim()}
          aria-label={isRtl ? "إرسال" : "Send"}
          className="flex h-[46px] shrink-0 items-center gap-1.5 rounded-2xl bg-lapis-deep px-5 font-body text-sm font-semibold text-parchment transition hover:bg-lapis disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isRtl ? "إرسال" : "Send"}
          <svg
            width="15"
            height="15"
            viewBox="0 0 20 20"
            fill="none"
            className={isRtl ? "rotate-180" : ""}
          >
            <path
              d="M3 10h13M11 5l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
