"use client";

interface Props {
  glyph: "moss" | "marigold" | "terracotta";
  accent: string;
  size?: number;
}

/**
 * Per-persona organic SVG glyph — one of the small touches that
 * makes this not feel template-generated. Each persona gets a hand-drawn
 * mark inspired by the natural element their accent color comes from.
 */
export function PersonaGlyph({ glyph, accent, size = 44 }: Props) {
  if (glyph === "moss") {
    // Anshuman — fern frond, structured, layered
    return (
      <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="21" fill="#fbf6e8" stroke={accent} strokeWidth="1" />
        <path d="M22 8 L22 36" stroke={accent} strokeWidth="1.4" />
        <path d="M22 12 Q 16 14 14 18" stroke={accent} strokeWidth="1.2" fill="none" />
        <path d="M22 12 Q 28 14 30 18" stroke={accent} strokeWidth="1.2" fill="none" />
        <path d="M22 18 Q 14 20 12 25" stroke={accent} strokeWidth="1.2" fill="none" />
        <path d="M22 18 Q 30 20 32 25" stroke={accent} strokeWidth="1.2" fill="none" />
        <path d="M22 25 Q 14 27 12 32" stroke={accent} strokeWidth="1.2" fill="none" />
        <path d="M22 25 Q 30 27 32 32" stroke={accent} strokeWidth="1.2" fill="none" />
      </svg>
    );
  }
  if (glyph === "marigold") {
    // Abhimanyu — sun + petals, warm and radiating
    return (
      <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="21" fill="#fbf6e8" stroke={accent} strokeWidth="1" />
        <circle cx="22" cy="22" r="5" fill={accent} />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 45 * Math.PI) / 180;
          const x1 = 22 + Math.cos(angle) * 8;
          const y1 = 22 + Math.sin(angle) * 8;
          const x2 = 22 + Math.cos(angle) * 14;
          const y2 = 22 + Math.sin(angle) * 14;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={accent}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    );
  }
  // terracotta — Kshitij — concentric rings, energetic
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="21" fill="#fbf6e8" stroke={accent} strokeWidth="1" />
      <circle cx="22" cy="22" r="14" stroke={accent} strokeWidth="1.2" fill="none" />
      <circle cx="22" cy="22" r="9" stroke={accent} strokeWidth="1.2" fill="none" />
      <circle cx="22" cy="22" r="4" fill={accent} />
      <line x1="22" y1="4" x2="22" y2="8" stroke={accent} strokeWidth="1.4" />
      <line x1="22" y1="36" x2="22" y2="40" stroke={accent} strokeWidth="1.4" />
      <line x1="4" y1="22" x2="8" y2="22" stroke={accent} strokeWidth="1.4" />
      <line x1="36" y1="22" x2="40" y2="22" stroke={accent} strokeWidth="1.4" />
    </svg>
  );
}
