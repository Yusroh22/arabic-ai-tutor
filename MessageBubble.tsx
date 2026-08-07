import { ChatMessage } from "@/lib/types";

function containsArabic(text: string) {
  return /[\u0600-\u06FF]/.test(text);
}

export default function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  const isArabic = containsArabic(message.content);

  return (
    <div
      className={`flex w-full animate-fade-up ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[75%] ${
          isUser
            ? "rounded-tr-sm bg-lapis-deep text-parchment"
            : "rounded-tl-sm border border-gold/30 bg-parchment-dim text-ink"
        }`}
      >
        {!isUser && (
          <div className="mb-1 flex items-center gap-1.5">
            <span className="font-kufi text-sm text-lapis-deep">هُدى</span>
          </div>
        )}
        <p
          dir={isArabic ? "rtl" : "ltr"}
          className={`whitespace-pre-line text-[15px] leading-relaxed ${
            isArabic ? "ar-text font-naskh" : "font-body"
          }`}
        >
          {message.content}
        </p>
      </div>
    </div>
  );
}
