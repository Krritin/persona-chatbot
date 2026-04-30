"use client";

interface Props {
  accent: string;
  accentSoft: string;
}

export function Atmosphere({ accent, accentSoft }: Props) {
  return (
    <div className="atmosphere">
      <div className="bloom bloom-sun" />
      <div className="bloom bloom-sage" />
      <div
        className="bloom"
        style={{
          width: 420,
          height: 420,
          top: "30%",
          left: "60%",
          background: `radial-gradient(circle, ${accentSoft} 0%, ${accentSoft}00 70%)`,
          opacity: 0.45,
          filter: "blur(90px)",
          transition: "background 600ms ease",
          animation: "drift 22s ease-in-out infinite reverse",
        }}
      />
      {/* organic SVG vine — top left */}
      <svg
        className="leaf-motif"
        style={{ top: 40, left: 40, width: 140, height: 140 }}
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M10 90 Q 30 60, 50 50 T 90 10"
          stroke={accent}
          strokeWidth="1.2"
          fill="none"
        />
        <ellipse cx="40" cy="55" rx="9" ry="4" fill={accent} opacity="0.4" transform="rotate(-30 40 55)" />
        <ellipse cx="62" cy="35" rx="9" ry="4" fill={accent} opacity="0.4" transform="rotate(-30 62 35)" />
        <ellipse cx="78" cy="20" rx="7" ry="3" fill={accent} opacity="0.4" transform="rotate(-30 78 20)" />
      </svg>
      {/* organic SVG vine — bottom right */}
      <svg
        className="leaf-motif"
        style={{
          bottom: 40,
          right: 40,
          width: 180,
          height: 180,
          animationDelay: "2s",
        }}
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M90 90 Q 60 70, 50 50 T 10 10"
          stroke={accent}
          strokeWidth="1.2"
          fill="none"
        />
        <ellipse cx="60" cy="55" rx="10" ry="4" fill={accent} opacity="0.35" transform="rotate(45 60 55)" />
        <ellipse cx="35" cy="30" rx="10" ry="4" fill={accent} opacity="0.35" transform="rotate(45 35 30)" />
        <ellipse cx="20" cy="18" rx="7" ry="3" fill={accent} opacity="0.35" transform="rotate(45 20 18)" />
      </svg>
    </div>
  );
}
