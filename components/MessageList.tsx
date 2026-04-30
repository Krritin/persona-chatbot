"use client";

import { useEffect, useRef } from "react";
import { Persona } from "@/lib/personas";
import { PersonaGlyph } from "./PersonaGlyph";
import { TypingIndicator } from "./TypingIndicator";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface Props {
  messages: ChatMessage[];
  persona: Persona;
  isLoading: boolean;
  error: string | null;
}

export function MessageList({ messages, persona, isLoading, error }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  return (
    <div
      ref={scrollRef}
      className="chat-scroll flex-1 overflow-y-auto px-4 sm:px-6 py-6"
    >
      <div className="max-w-3xl mx-auto space-y-5">
        {messages.length === 0 && !isLoading && (
          <div className="text-center py-12 animate-bloom">
            <div className="inline-block">
              <PersonaGlyph glyph={persona.glyph} accent={persona.accent} size={72} />
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl mt-4"
              style={{ color: "var(--text-primary)" }}
            >
              You're talking to{" "}
              <span className="font-display-italic" style={{ color: persona.accent }}>
                {persona.name}
              </span>
            </h2>
            <p
              className="font-display-italic text-base mt-2"
              style={{ color: "var(--text-secondary)" }}
            >
              {persona.tagline}
            </p>
            <p
              className="font-mono text-[11px] mt-4 tracking-[0.15em] uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              Pick a starter below or write your own
            </p>
          </div>
        )}

        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} persona={persona} />
        ))}

        {isLoading && <TypingIndicator persona={persona} />}

        {error && (
          <div
            className="rounded-xl border-2 px-4 py-3 font-mono text-xs animate-fade-up"
            style={{
              borderColor: "#c2613a",
              background: "#f6d6c0",
              color: "#8e3f1e",
            }}
            role="alert"
          >
            <strong className="uppercase tracking-wider">⚠ Error</strong> · {error}
          </div>
        )}
      </div>
    </div>
  );
}

function MessageBubble({
  message,
  persona,
}: {
  message: ChatMessage;
  persona: Persona;
}) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end animate-fade-up">
        <div className="user-bubble rounded-2xl px-5 py-3 max-w-[85%] sm:max-w-[75%]">
          <p className="prose-message" style={{ color: "var(--text-primary)" }}>
            {message.content}
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-3 animate-fade-up">
      <PersonaGlyph glyph={persona.glyph} accent={persona.accent} size={36} />
      <div
        className="persona-card rounded-2xl pl-5 pr-5 py-4 max-w-[85%] sm:max-w-[78%]"
        style={{ ["--persona-accent" as string]: persona.accent }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.15em]"
            style={{ color: persona.accent }}
          >
            {persona.name}
          </span>
        </div>
        <p
          className="prose-message font-sans"
          style={{ color: "var(--text-primary)" }}
        >
          {message.content}
        </p>
      </div>
    </div>
  );
}
