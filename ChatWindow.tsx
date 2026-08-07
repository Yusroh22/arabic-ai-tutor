"use client";

import { useEffect, useRef, useState } from "react";
import TutorHeader from "./TutorHeader";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import SuggestedQuestions from "./SuggestedQuestions";
import { ChatMessage, Level, UiLanguage, TutorResponseBody } from "@/lib/types";

const welcomeText: Record<UiLanguage, string> = {
  en: "Ahlan! I'm Hudā, your Arabic tutor. Ask me about reading, vocabulary, grammar, speaking, listening, or writing — or pick a question below to get started.",
  ar: "أهلاً وسهلاً! أنا هُدى، معلمتك للغة العربية. اسألني عن القراءة أو المفردات أو القواعد أو المحادثة أو الاستماع أو الكتابة، أو اختر سؤالاً من الأسفل للبدء.",
};

function makeWelcomeMessage(lang: UiLanguage): ChatMessage {
  return {
    id: "welcome",
    role: "assistant",
    content: welcomeText[lang],
    createdAt: Date.now(),
  };
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-gold/30 bg-parchment-dim px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-lapis-deep/60"
            style={{ animationDelay: `${i * 120}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function ChatWindow() {
  const [level, setLevel] = useState<Level>("beginner");
  const [uiLanguage, setUiLanguage] = useState<UiLanguage>("en");
  const [messages, setMessages] = useState<ChatMessage[]>([
    makeWelcomeMessage("en"),
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleLanguageChange = (lang: UiLanguage) => {
    setUiLanguage(lang);
    // Only the very first welcome bubble is language-locked to the toggle;
    // once a real conversation exists, we leave history untouched.
    if (messages.length === 1 && messages[0].id === "welcome") {
      setMessages([makeWelcomeMessage(lang)]);
    }
  };

  const handleClear = () => {
    setMessages([makeWelcomeMessage(uiLanguage)]);
  };

  const sendMessage = async (text: string) => {
    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      role: "user",
      content: text,
      createdAt: Date.now(),
    };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
          level,
          uiLanguage,
        }),
      });

      const data = (await res.json()) as TutorResponseBody;

      const assistantMessage: ChatMessage = {
        id: `${Date.now()}-assistant`,
        role: "assistant",
        content:
          data.reply ||
          (uiLanguage === "ar"
            ? "عذرًا، حدث خطأ ما. حاول مرة أخرى."
            : "Sorry, something went wrong. Please try again."),
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: `${Date.now()}-error`,
        role: "assistant",
        content:
          uiLanguage === "ar"
            ? "تعذّر الاتصال حاليًا. حاول مرة أخرى بعد قليل."
            : "Couldn't connect right now. Please try again in a moment.",
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const showSuggestions = messages.length === 1 && messages[0].id === "welcome";

  return (
    <div className="flex h-dvh flex-col bg-parchment">
      <TutorHeader
        level={level}
        onLevelChange={setLevel}
        uiLanguage={uiLanguage}
        onLanguageChange={handleLanguageChange}
        onClear={handleClear}
      />

      <div
        ref={scrollRef}
        className="chat-scroll flex-1 overflow-y-auto px-4 py-6 md:px-6"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-4">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
          {loading && <TypingIndicator />}
        </div>

        {showSuggestions && (
          <div className="mt-8">
            <SuggestedQuestions uiLanguage={uiLanguage} onPick={sendMessage} />
          </div>
        )}
      </div>

      <ChatInput onSend={sendMessage} disabled={loading} uiLanguage={uiLanguage} />
    </div>
  );
}
