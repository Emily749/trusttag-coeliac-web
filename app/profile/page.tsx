"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { ProfileForm } from "@/components/ProfileForm";
import { getSession, type CoeliacProfile } from "@/lib/session";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<CoeliacProfile | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const existing = getSession();
    // Reads localStorage, so it can only happen client-side after mount —
    // not something we can derive during render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProfile(existing);
    setChecked(true);
    if (!existing) router.push("/signup");
  }, [router]);

  if (!checked) return null;

  if (!profile) {
    return (
      <>
        <NavBar />
        <main className="flex-1 px-6 py-24 text-center text-text-muted">
          Redirecting to sign up…
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl px-6 py-16">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
            My profile
          </span>
          <h1 className="mt-3 font-display text-3xl text-text sm:text-4xl">{profile.email}</h1>
          <p className="mt-3 text-text-muted">
            This is what the AI reads before it checks a product for you. Update it any time.
          </p>

          <div className="mt-6 rounded-2xl border border-border bg-ink-2 p-6 sm:p-8">
            <ProfileForm />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/check"
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand transition hover:bg-brand-strong"
            >
              Ask the AI about a product
            </Link>
            <Link
              href="/extension"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-text transition hover:border-text-muted"
            >
              Browser extension status
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
