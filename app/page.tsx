"use client";

import { useState, useCallback } from "react";
import { PERSONAS, PersonaId } from "@/lib/personas";
import { PersonaSwitcher } from "@/components/PersonaSwitcher";
import { MessageList, ChatMessage } from "@/components/MessageList";
import { SuggestionChips } from "@/components/SuggestionChips";
import { Composer } from "@/components/Composer";
import { Atmosphere } from "@/components/Atmosphere";

let messageCounter = 0;
const nextId = () => `m_${Date.now()}_${++messageCounter}`;

export default function Home() {
  const [activePersonaId, setActivePersonaId] = useState<PersonaId>("anshuman");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const persona = PERSONAS[activePersonaId];

  const handleSwitchPersona = useCallback(
    (id: PersonaId) => {
      if (id === activePersonaId) return;
      // Switching persona resets the conversation — assignment requirement
      setMessages([]);
      setError(null);
      setInput("");
      setActivePersonaId(id);
    },
    [activePersonaId]
  );

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      const userMessage: ChatMessage = {
        id: nextId(),
        role: "user",
        content: trimmed,
      };
      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setInput("");
      setError(null);
      setIsLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            personaId: activePersonaId,
            messages: nextMessages.map(({ role, content }) => ({ role, content })),
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || "The request failed.");
        }

        const assistantMessage: ChatMessage = {
          id: nextId(),
          role: "assistant",
          content: data.reply,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Something went wrong.";
        setError(msg);
      } finally {
        setIsLoading(false);
      }
    },
    [activePersonaId, isLoading, messages]
  );

  const handleSuggestionPick = useCallback(
    (text: string) => {
      sendMessage(text);
    },
    [sendMessage]
  );

  const handleSubmit = useCallback(() => {
    sendMessage(input);
  }, [sendMessage, input]);

  return (
    <main
      className="min-h-screen flex flex-col"
      style={{ ["--persona-accent" as string]: persona.accent }}
    >
      <Atmosphere accent={persona.accent} accentSoft={persona.accentSoft} />

      {/* Header */}
      <header className="px-4 sm:px-6 pt-6 pb-4">
        <div className="max-w-5xl mx-auto">
          <div className="animate-fade-up">
            <h1
              className="font-display text-3xl sm:text-5xl leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              Persona{" "}
              <span className="font-display-italic" style={{ color: persona.accent }}>
                conversations
              </span>
            </h1>
          </div>
        </div>
      </header>

      {/* Persona Switcher */}
      <section className="px-4 sm:px-6 pb-4">
        <div className="max-w-5xl mx-auto">
          <PersonaSwitcher
            active={activePersonaId}
            onChange={handleSwitchPersona}
            disabled={isLoading}
          />
        </div>
      </section>

      {/* Chat panel */}
      <section className="flex-1 px-4 sm:px-6 pb-6 flex flex-col min-h-0">
        <div
          className="max-w-5xl w-full mx-auto flex-1 flex flex-col rounded-3xl border overflow-hidden animate-fade-up"
          style={{
            background: "rgba(251, 246, 232, 0.55)",
            borderColor: "var(--hairline)",
            backdropFilter: "blur(6px)",
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.6) inset, 0 30px 60px -30px rgba(74, 58, 42, 0.2)",
            minHeight: "60vh",
          }}
        >
          <MessageList
            messages={messages}
            persona={persona}
            isLoading={isLoading}
            error={error}
          />

          {messages.length === 0 && (
            <div className="px-4 sm:px-6 pb-2">
              <SuggestionChips
                suggestions={persona.suggestions}
                onPick={handleSuggestionPick}
                disabled={isLoading}
                accent={persona.accent}
              />
            </div>
          )}

          <Composer
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            disabled={isLoading}
            persona={persona}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 sm:px-6 pb-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p
            className="font-mono text-[10px] tracking-[0.15em] uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            Personas reset on switch · Conversations are not stored
          </p>
          <p
            className="font-display-italic text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            "Working beats pretty."
          </p>
        </div>
      </footer>
    </main>
  );
}
