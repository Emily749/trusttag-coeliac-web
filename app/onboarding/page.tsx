"use client";

import { useRouter } from "next/navigation";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { ProfileForm } from "@/components/ProfileForm";

export default function OnboardingPage() {
  const router = useRouter();

  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl px-6 py-16">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
            Step 1 of 1
          </span>
          <h1 className="mt-3 font-display text-3xl text-text sm:text-4xl">
            Set up your coeliac profile
          </h1>
          <p className="mt-3 text-text-muted">
            Four questions — that&apos;s it. This is context for the AI, not a rule
            configuration screen.
          </p>

          <div className="mt-10 rounded-2xl border border-border bg-ink-2 p-6 sm:p-8">
            <ProfileForm onSaved={() => router.push("/profile")} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
