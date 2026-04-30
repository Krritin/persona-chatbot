"use client";

import { PERSONAS, PERSONA_ORDER, PersonaId } from "@/lib/personas";
import { PersonaGlyph } from "./PersonaGlyph";

interface Props {
  active: PersonaId;
  onChange: (id: PersonaId) => void;
  disabled?: boolean;
}

export function PersonaSwitcher({ active, onChange, disabled }: Props) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-3 gap-3"
      role="tablist"
      aria-label="Switch persona"
    >
      {PERSONA_ORDER.map((id) => {
        const p = PERSONAS[id];
        const isActive = id === active;
        return (
          <button
            key={id}
            role="tab"
            aria-selected={isActive}
            disabled={disabled}
            onClick={() => onChange(id)}
            className="group text-left transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              ["--persona-accent" as string]: p.accent,
            }}
          >
            <div
              className="relative rounded-2xl border p-4 backdrop-blur-sm transition-all"
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${p.accentSoft}55 0%, #fbf6e8 100%)`
                  : "rgba(251, 246, 232, 0.6)",
                borderColor: isActive ? p.accent : "var(--hairline)",
                boxShadow: isActive
                  ? `0 8px 24px -10px ${p.accent}55, inset 0 1px 0 rgba(255,255,255,0.8)`
                  : "inset 0 1px 0 rgba(255,255,255,0.6)",
                transform: isActive ? "translateY(-2px)" : "translateY(0)",
              }}
            >
              {isActive && (
                <span
                  className="absolute top-3 right-3 font-mono text-[10px] tracking-[0.15em] uppercase"
                  style={{ color: p.accent }}
                >
                  ● Live
                </span>
              )}
              <div className="flex items-center gap-3">
                <PersonaGlyph glyph={p.glyph} accent={p.accent} size={40} />
                <div className="min-w-0">
                  <div
                    className="font-display text-lg leading-tight truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {p.name}
                  </div>
                  <div
                    className="font-mono text-[10px] tracking-wider uppercase truncate"
                    style={{ color: isActive ? p.accent : "var(--text-muted)" }}
                  >
                    {p.title}
                  </div>
                </div>
              </div>
              <p
                className="font-display-italic text-sm mt-3 leading-snug"
                style={{ color: "var(--text-secondary)" }}
              >
                "{p.tagline}"
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
