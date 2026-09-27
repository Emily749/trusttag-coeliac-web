import type { AIVerdictResult } from "@/lib/mockAI";
import { VerdictBadge } from "./VerdictBadge";

export function AIVerdictCard({
  productName,
  result,
  className = "",
}: {
  productName?: string;
  result: AIVerdictResult;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-border bg-ink-2 p-6 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ai-soft px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-ai">
            <span className="ai-dot h-1.5 w-1.5 rounded-full bg-ai" />
            AI verdict
          </span>
          {productName && <span className="text-sm font-medium text-text">{productName}</span>}
        </div>
        <VerdictBadge verdict={result.verdict} />
      </div>

      <p className="mt-4 text-[15px] font-medium leading-snug text-text">{result.headline}</p>

      <ul className="mt-3 space-y-2">
        {result.reasoning.map((line, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-text-muted">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-text-muted/60" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs text-text-muted">
        <span>{result.model}</span>
        <span>Confidence: {result.confidence}%</span>
      </div>
    </div>
  );
}
