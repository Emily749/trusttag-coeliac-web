import Link from "next/link";
import { LogoMark } from "./LogoMark";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <Link href="/" className="mb-8 flex items-center gap-2.5">
        <LogoMark />
        <span className="text-[17px] font-semibold tracking-tight text-text">
          TrustTag <span className="text-brand">Coeliac</span>
        </span>
      </Link>

      <div className="w-full max-w-sm rounded-2xl border border-border bg-ink-2 p-8">
        <h1 className="font-display text-2xl text-text">{title}</h1>
        <p className="mt-2 text-sm text-text-muted">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>

      {footer && <div className="mt-6 text-sm text-text-muted">{footer}</div>}
    </main>
  );
}
