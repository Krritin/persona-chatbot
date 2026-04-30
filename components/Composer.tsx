"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef } from "react";
import { Persona } from "@/lib/personas";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  persona: Persona;
}

export function Composer({ value, onChange, onSubmit, disabled, persona }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (disabled || !value.trim()) return;
    onSubmit();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && value.trim()) onSubmit();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="px-4 sm:px-6 pb-4 pt-2"
      style={{ ["--persona-accent" as string]: persona.accent }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex items-end gap-2 sm:gap-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            rows={1}
            placeholder={`Ask ${persona.name.split(" ")[0]} something…`}
            className="composer-input flex-1 rounded-2xl px-4 py-3 max-h-[200px]"
            aria-label={`Message ${persona.name}`}
          />
          <button
            type="submit"
            className="send-btn shrink-0"
            disabled={disabled || !value.trim()}
            aria-label="Send message"
          >
            Send →
          </button>
        </div>
        <p
          className="font-mono text-[10px] tracking-[0.12em] uppercase mt-2 text-center sm:text-left"
          style={{ color: "var(--text-muted)" }}
        >
          Enter to send · Shift+Enter for newline
        </p>
      </div>
    </form>
  );
}
