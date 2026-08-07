import { NextRequest, NextResponse } from "next/server";
import { buildSystemPrompt, getMockTutorReply } from "@/lib/mockTutor";
import { TutorRequestBody, TutorResponseBody } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = (await req.json()) as TutorRequestBody;
  const { messages, level, uiLanguage } = body;

  if (!messages || messages.length === 0) {
    return NextResponse.json(
      { error: "No messages provided." },
      { status: 400 }
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  // --- MOCK MODE (default) ---------------------------------------------
  // No API key configured yet, so we answer with the local rule-based
  // tutor. This keeps the UI fully functional during early development.
  if (!apiKey) {
    const reply = getMockTutorReply(messages, level, uiLanguage);
    const response: TutorResponseBody = { reply };
    return NextResponse.json(response);
  }

  // --- LIVE MODE ----------------------------------------------------------
  // Once ANTHROPIC_API_KEY is set in the environment, requests are sent to
  // the real model instead. Swap the model name / params here as needed.
  try {
    const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 700,
        system: buildSystemPrompt(level, uiLanguage),
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!anthropicRes.ok) {
      throw new Error(`Upstream error: ${anthropicRes.status}`);
    }

    const data = await anthropicRes.json();
    const reply: string =
      data.content?.find((c: { type: string }) => c.type === "text")?.text ??
      "";

    const response: TutorResponseBody = { reply };
    return NextResponse.json(response);
  } catch (err) {
    // Fail soft: fall back to the mock tutor rather than breaking the chat.
    const reply = getMockTutorReply(messages, level, uiLanguage);
    const response: TutorResponseBody = { reply };
    return NextResponse.json(response);
  }
}
