"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthShell } from "@/components/AuthShell";
import { createMockAccount } from "@/lib/session";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    createMockAccount(email.trim());
    router.push("/onboarding");
  }

  return (
    <AuthShell
      title="Create your profile"
      subtitle="No password checks in this mockup — enter any email to continue."
      footer={
        <>
          Already have a profile?{" "}
          <Link href="/login" className="text-brand underline">
            Log in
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
