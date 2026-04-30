"use client";

import { Persona } from "@/lib/personas";
import { PersonaGlyph } from "./PersonaGlyph";

interface Props {
  persona: Persona;
}

export function TypingIndicator({ persona }: Props) {
  return (
    <div className="flex items-start gap-3 animate-fade-up">
      <PersonaGlyph glyph={persona.glyph} accent={persona.accent} size={36} />
      <div
        className="persona-card rounded-2xl pl-5 pr-5 py-3"
        style={{ ["--persona-accent" as string]: persona.accent }}
      >
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.15em]"
            style={{ color: persona.accent }}
          >
            {persona.name.split(" ")[0]} is thinking
          </span>
          <span className="ml-1">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
          </span>
        </div>
      </div>
    </div>
  );
}
