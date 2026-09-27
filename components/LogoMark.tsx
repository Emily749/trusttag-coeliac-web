// A wheat ear with a strike-through, inside a rounded badge — reads as
// "coeliac / gluten-free" at a glance, distinct from TrustTag's checkmark.
export function LogoMark({ size = 30, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="29" height="29" rx="9.5" fill="var(--brand)" />
      <g stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M16 24V9" />
        <path d="M16 10.5c-1.6-1.6-3-1.6-4.4 0" />
        <path d="M16 13.5c-1.6-1.6-3-1.6-4.4 0" />
        <path d="M16 16.5c-1.6-1.6-3-1.6-4.4 0" />
        <path d="M16 10.5c1.6-1.6 3-1.6 4.4 0" />
        <path d="M16 13.5c1.6-1.6 3-1.6 4.4 0" />
        <path d="M16 16.5c1.6-1.6 3-1.6 4.4 0" />
      </g>
      <path d="M9 23L23 9" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
