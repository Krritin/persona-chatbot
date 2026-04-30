"use client";

interface Props {
  suggestions: string[];
  onPick: (text: string) => void;
  disabled?: boolean;
  accent: string;
}

export function SuggestionChips({ suggestions, onPick, disabled, accent }: Props) {
  return (
    <div
      className="flex flex-wrap gap-2 stagger"
      style={{ ["--persona-accent" as string]: accent }}
    >
      {suggestions.map((s) => (
        <button
          key={s}
          type="button"
          disabled={disabled}
          onClick={() => onPick(s)}
          className="chip disabled:opacity-50 disabled:cursor-not-allowed text-left"
        >
          → {s}
        </button>
      ))}
    </div>
  );
}
