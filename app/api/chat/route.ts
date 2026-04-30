import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { PERSONAS, PersonaId } from "@/lib/personas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  personaId: PersonaId;
  messages: IncomingMessage[];
}

const MAX_HISTORY = 20;

// Gemini exposes an OpenAI-compatible endpoint, so we keep the OpenAI SDK
// and just point it at Google's base URL. This means swapping providers
// is a one-line change rather than a rewrite.
const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/";

export async function POST(req: NextRequest) {
  // Prefer Gemini, fall back to OpenAI if someone configures that instead.
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  const apiKey = geminiKey || openaiKey;
  const usingGemini = Boolean(geminiKey);

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Server is missing GEMINI_API_KEY (or OPENAI_API_KEY). Add one to your environment.",
      },
      { status: 500 }
    );
  }

  let body: ChatRequestBody;
  try {
    body = (await req.json()) as ChatRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { personaId, messages } = body;
  const persona = personaId ? PERSONAS[personaId] : undefined;

  if (!persona) {
    return NextResponse.json({ error: "Unknown persona." }, { status: 400 });
  }
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "messages must be a non-empty array." }, { status: 400 });
  }

  const trimmedHistory = messages.slice(-MAX_HISTORY).map((m) => ({
    role: m.role,
    content: typeof m.content === "string" ? m.content.slice(0, 4000) : "",
  }));

  const client = new OpenAI({
    apiKey,
    baseURL: usingGemini ? GEMINI_BASE_URL : undefined,
  });

  const model = usingGemini
    ? process.env.GEMINI_MODEL || "gemini-2.5-flash"
    : process.env.OPENAI_MODEL || "gpt-4o-mini";

  try {
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.75,
      max_tokens: 600,
      messages: [
        { role: "system", content: persona.systemPrompt },
        ...trimmedHistory,
      ],
    });

    const reply = completion.choices[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json(
        { error: "The model returned an empty reply. Please try again." },
        { status: 502 }
      );
    }
    return NextResponse.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    const isAuth = /api key|unauthorized|401|invalid_argument/i.test(message);
    const isRate = /rate limit|429|quota|resource_exhausted/i.test(message);
    const userMessage = isAuth
      ? "The API key is invalid or missing. Check your server configuration."
      : isRate
      ? "We're being rate-limited right now. Try again in a moment."
      : "Something went wrong while contacting the model. Please try again.";
    console.error("[chat] provider error:", message);
    return NextResponse.json({ error: userMessage }, { status: 502 });
  }
}
