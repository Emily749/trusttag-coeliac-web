"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoMark } from "./LogoMark";
import { SignOutButton } from "./SignOutButton";
import { getSession, type CoeliacProfile } from "@/lib/session";

export function NavBar() {
  const [profile, setProfile] = useState<CoeliacProfile | null>(null);

  useEffect(() => {
    // Reads localStorage, so it can only happen client-side after mount —
    // not something we can derive during render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProfile(getSession());
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-[17px] font-semibold tracking-tight text-text">
            TrustTag <span className="text-brand">Coeliac</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-text-muted md:flex">
          <Link href="/#how-it-works" className="transition hover:text-text">
            How the AI works
          </Link>
          <Link href="/check" className="transition hover:text-text">
            Try it live
          </Link>
          <Link href="/#mission" className="transition hover:text-text">
            Our mission
          </Link>
          <Link href="/#retailers" className="transition hover:text-text">
            Retailers
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {profile ? (
            <>
              <Link
                href="/profile"
                className="hidden text-sm text-text-muted transition hover:text-text sm:block"
              >
                My profile
              </Link>
              <SignOutButton className="text-sm text-text-muted transition hover:text-text" />
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm text-text-muted transition hover:text-text">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-on-brand transition hover:bg-brand-strong"
              >
                Get started free
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
