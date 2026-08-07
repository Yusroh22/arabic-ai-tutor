export type Level = "beginner" | "intermediate" | "advanced";

export type UiLanguage = "en" | "ar";

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
}

export interface TutorRequestBody {
  messages: { role: ChatRole; content: string }[];
  level: Level;
  uiLanguage: UiLanguage;
}

export interface TutorResponseBody {
  reply: string;
}
