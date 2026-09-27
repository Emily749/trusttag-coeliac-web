import type { Verdict } from "@/lib/mockAI";

const STYLES: Record<Verdict, { bg: string; fg: string; label: string }> = {
  safe: { bg: "var(--safe)", fg: "#f4fbf6", label: "Safe" },
  caution: { bg: "var(--caution)", fg: "#fdf7ec", label: "Caution" },
  unsafe: { bg: "var(--unsafe)", fg: "#fdf1f3", label: "Unsafe" },
};

export function VerdictBadge({ verdict, className = "" }: { verdict: Verdict; className?: string }) {
  const s = STYLES[verdict];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${className}`}
      style={{ background: s.bg, color: s.fg }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.fg, opacity: 0.85 }} />
      {s.label}
    </span>
  );
}
