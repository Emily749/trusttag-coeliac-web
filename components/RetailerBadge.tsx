import type { Retailer } from "@/lib/retailers";

export function RetailerBadge({ retailer }: { retailer: Retailer }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-3 text-xs font-semibold text-text">
        {retailer.initials}
      </span>
      <div>
        <p className="text-sm font-semibold text-text">{retailer.name}</p>
        <p className="text-xs text-text-muted">{retailer.domain}</p>
      </div>
    </div>
  );
}
