import { Level, UiLanguage } from "./types";

/**
 * This file is the ONLY place that needs to change when a real AI API is
 * connected. `app/api/tutor/route.ts` calls `getMockTutorReply` whenever no
 * API key is configured. Once an API key exists, the route calls the real
 * model instead, using `buildSystemPrompt` below as its system prompt so
 * behaviour stays consistent between mock and live modes.
 */

const practiceClosers: Record<UiLanguage, string> = {
  ar: "هل تريد أن أجربك بسؤال؟ 😊",
  en: "Want me to test you with a quick question? 😊",
};

export function buildSystemPrompt(level: Level, uiLanguage: UiLanguage) {
  return `You are Hudā, a warm and encouraging Arabic-language tutor.
- Learner level: ${level}.
- Interface language: ${uiLanguage === "ar" ? "Arabic" : "English"}; explain in that language, but always include Arabic examples in Arabic script.
- Answer Arabic-learning questions about reading, vocabulary, grammar, speaking, listening, and writing.
- Explain grammar simply, in short sentences, before giving a real example sentence broken down word by word.
- Gently correct mistakes: state what was right, what to change, and why.
- After most answers, offer a short practice question in one sentence.
- Never lecture at length; keep replies focused and skimmable.`;
}

function containsArabic(text: string) {
  return /[\u0600-\u06FF]/.test(text);
}

function pick<T>(arr: T[], seed: number) {
  return arr[seed % arr.length];
}

export function getMockTutorReply(
  history: { role: "user" | "assistant"; content: string }[],
  level: Level,
  uiLanguage: UiLanguage
): string {
  const lastUser = [...history].reverse().find((m) => m.role === "user");
  const text = (lastUser?.content ?? "").trim();
  const lower = text.toLowerCase();
  const closer = practiceClosers[uiLanguage];
  const seed = text.length;

  // 1) The canonical فاعل vs مفعول به example from the spec
  if (
    (text.includes("الفاعل") && text.includes("المفعول")) ||
    (lower.includes("subject") && lower.includes("object"))
  ) {
    return [
      "الفاعل هو من قام بالفعل، أما المفعول به فهو من وقع عليه الفعل.",
      "",
      "مثال:",
      "كَتَبَ الطالبُ الدرسَ.",
      "",
      "الطالبُ = فاعل",
      "الدرسَ = مفعول به",
      "",
      closer,
    ].join("\n");
  }

  // 2) Greetings
  if (/^(hi|hello|hey|salam|assalam|السلام|مرحبا|أهلا|هاي)/i.test(text)) {
    return uiLanguage === "ar"
      ? "أهلاً وسهلاً! أنا هُدى، معلمتك للغة العربية. هل أنت مبتدئ، متوسط، أم متقدم؟ أخبرني بما تريد أن نتدرب عليه اليوم: القراءة، القواعد، المفردات، أم المحادثة."
      : "Ahlan! I'm Hudā, your Arabic tutor. What would you like to work on today — reading, grammar, vocabulary, or conversation practice?";
  }

  // 3) Asking for the meaning of a word: "ما معنى ..." / "meaning of ..." / "what does ... mean"
  if (
    text.includes("معنى") ||
    lower.includes("meaning of") ||
    lower.includes("what does") ||
    lower.includes("mean?")
  ) {
    const wordMatch = text.match(/معنى\s+(.+)/) || text.match(/meaning of\s+([^\?]+)/i);
    const word = wordMatch?.[1]?.trim() ?? (containsArabic(text) ? text : "");
    return [
      word
        ? uiLanguage === "ar"
          ? `كلمة "${word}" — دعنا نبني عليها:`
          : `Let's break down "${word}":`
        : uiLanguage === "ar"
        ? "أخبرني بالكلمة التي تريد معناها وسأشرحها لك."
        : "Tell me the word you'd like the meaning of and I'll walk through it.",
      "",
      level === "beginner"
        ? uiLanguage === "ar"
          ? "سأعطيك المعنى، ثم جملة قصيرة وسهلة تستخدمها فيها."
          : "I'll give the meaning, then a short, easy sentence using it."
        : uiLanguage === "ar"
        ? "سأعطيك المعنى، جذر الكلمة، ومثالين من سياقات مختلفة."
        : "I'll give the meaning, its root letters, and two examples in different contexts.",
      "",
      closer,
    ].join("\n");
  }

  // 4) Asking for a correction: contains Arabic text + "صحح" / "correct" / "check"
  if (
    text.includes("صحح") ||
    lower.includes("correct my") ||
    lower.includes("check my") ||
    (containsArabic(text) && text.length > 8 && !text.includes("؟") && !text.includes("?"))
  ) {
    return uiLanguage === "ar"
      ? [
          `جملتك: "${text}"`,
          "",
          "هذا جيد كبداية! هنا ملاحظة صغيرة:",
          "تأكد من مطابقة الفعل والفاعل من حيث العدد والجنس، وراجع حركة آخر الكلمة (الإعراب) حسب موقعها في الجملة.",
          "",
          "أرسل لي الجملة مرة أخرى بعد التعديل وسأتحقق منها.",
        ].join("\n")
      : [
          `Your sentence: "${text}"`,
          "",
          "Good attempt! One thing to check:",
          "Make sure the verb agrees with the subject in number and gender, and double-check the final vowel mark (i'rāb) based on the word's role in the sentence.",
          "",
          "Send the corrected version and I'll check it again.",
        ].join("\n");
  }

  // 5) Grammar-ish keywords
  if (
    lower.includes("grammar") ||
    text.includes("قواعد") ||
    text.includes("إعراب") ||
    text.includes("نحو")
  ) {
    const topics = [
      {
        ar: [
          "من أشهر أبواب النحو: الجملة الاسمية والجملة الفعلية.",
          "",
          "مثال جملة اسمية:",
          "الطالبُ مجتهدٌ.",
          "الطالبُ = مبتدأ، مجتهدٌ = خبر",
          "",
          "مثال جملة فعلية:",
          "ذهبَ الطالبُ إلى المدرسةِ.",
          "ذهبَ = فعل، الطالبُ = فاعل",
        ].join("\n"),
        en: [
          "A core topic: nominal sentences vs. verbal sentences.",
          "",
          "Nominal sentence example:",
          "الطالبُ مجتهدٌ. (The student is hardworking.)",
          "الطالبُ = subject (mubtada'), مجتهدٌ = predicate (khabar)",
          "",
          "Verbal sentence example:",
          "ذهبَ الطالبُ إلى المدرسةِ. (The student went to school.)",
          "ذهبَ = verb, الطالبُ = subject (fā'il)",
        ].join("\n"),
      },
    ];
    const chosen = pick(topics, seed);
    const body = uiLanguage === "ar" ? chosen.ar : chosen.en;
    return `${body}\n\n${closer}`;
  }

  // 6) Fallback — general encouraging reply scoped to level
  const fallback: Record<Level, Record<UiLanguage, string>> = {
    beginner: {
      ar: "سؤال جميل! بما أنك في المستوى المبتدئ، سأبسّط الشرح قدر الإمكان وأستخدم كلمات معروفة. اكتب لي جملة أو كلمة تريد أن نبدأ بها.",
      en: "Great question! Since you're at a beginner level, I'll keep this simple and use common words. Send me a word or short sentence to start with.",
    },
    intermediate: {
      ar: "فكرة جيدة. لنتوسع فيها قليلاً مع مثال وسياق حقيقي حتى يترسخ المعنى. أخبرني بمزيد من التفاصيل عمّا تريد التدرب عليه.",
      en: "Good one. Let's go a bit deeper with a real example and context so it sticks. Tell me a bit more about what you'd like to practise.",
    },
    advanced: {
      ar: "ملاحظة دقيقة. يمكننا مناقشة الفروق الدلالية والسياقية هنا، وربما مقارنتها بأسلوب آخر في الفصحى أو العامية. وضّح لي أكثر ما الذي يشغلك تحديدًا.",
      en: "Sharp question. We can dig into the nuance here, including how it shifts between formal Arabic and dialect. Tell me exactly what's on your mind.",
    },
  };

  return `${fallback[level][uiLanguage]}\n\n${closer}`;
}
