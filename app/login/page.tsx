"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthShell } from "@/components/AuthShell";
import { createMockAccount, getSession } from "@/lib/session";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    const existing = getSession();
    if (existing && existing.email === email.trim() && existing.onboarded) {
      router.push("/profile");
      return;
    }
    createMockAccount(email.trim());
    router.push("/onboarding");
  }

  return (
    <AuthShell
      title="Log in"
      subtitle="Mocked sign-in — any email works, there's no password check yet."
      footer={
        <>
          New here?{" "}
          <Link href="/signup" className="text-brand underline">
            Create a free profile
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-border bg-ink px-3 py-2 text-sm text-text placeholder:text-text-muted/60 focus:border-brand focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-on-brand transition hover:bg-brand-strong"
        >
          Continue
        </button>
      </form>
    </AuthShell>
  );
}
