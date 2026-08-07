import { UiLanguage } from "@/lib/types";
import { suggestedQuestions } from "@/lib/suggestedQuestions";

interface Props {
  uiLanguage: UiLanguage;
  onPick: (q: string) => void;
}

export default function SuggestedQuestions({ uiLanguage, onPick }: Props) {
  const questions = suggestedQuestions[uiLanguage];

  return (
    <div className="mx-auto max-w-2xl px-2">
      <p className="mb-3 text-center font-body text-xs uppercase tracking-[0.14em] text-ink-soft/70">
        {uiLanguage === "ar" ? "جرّب أحد هذه الأسئلة" : "Try one of these"}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {questions.map((q) => (
          <button
            key={q}
            onClick={() => onPick(q)}
            dir={uiLanguage === "ar" ? "rtl" : "ltr"}
            className={`rounded-full border border-gold/40 bg-parchment-dim px-4 py-2 font-body text-sm text-ink-soft transition hover:border-gold hover:text-ink ${
              uiLanguage === "ar" ? "font-naskh" : ""
            }`}
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
