"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, saveSession, type CoeliacProfile } from "@/lib/session";

const DIAGNOSIS_OPTIONS: { value: CoeliacProfile["diagnosis"]; label: string; body: string }[] = [
  {
    value: "diagnosed",
    label: "Diagnosed coeliac",
    body: "Biopsy or blood-test confirmed. The AI treats every match as strict.",
  },
  {
    value: "sensitive",
    label: "Non-coeliac gluten sensitivity",
    body: "Reacts to gluten without a coeliac diagnosis.",
  },
  {
    value: "lifestyle",
    label: "Choosing gluten-free",
    body: "No medical need — avoiding gluten by preference.",
  },
];

export function ProfileForm({ onSaved }: { onSaved?: () => void }) {
  const router = useRouter();
  const existing = getSession();

  const [diagnosis, setDiagnosis] = useState<CoeliacProfile["diagnosis"]>(
    existing?.diagnosis ?? "diagnosed",
  );
  const [traceSensitivity, setTraceSensitivity] = useState<CoeliacProfile["traceSensitivity"]>(
    existing?.traceSensitivity ?? "strict",
  );
  const [oatsPolicy, setOatsPolicy] = useState<CoeliacProfile["oatsPolicy"]>(
    existing?.oatsPolicy ?? "certified-gf-only",
  );
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    const email = existing?.email ?? "you@example.com";
    const profile: CoeliacProfile = {
      email,
      diagnosis,
      traceSensitivity,
      oatsPolicy,
      notes,
      onboarded: true,
    };
    saveSession(profile);
    setSaved(true);
    onSaved?.();
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm font-semibold text-text">Diagnosis status</h3>
        <p className="mt-1 text-xs text-text-muted">
          This tells the AI how strictly to read borderline cases — it isn&apos;t a rule switch,
          just context for its reasoning.
        </p>
        <div className="mt-3 space-y-2">
          {DIAGNOSIS_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                diagnosis === opt.value
                  ? "border-brand/50 bg-brand-soft"
                  : "border-border bg-ink hover:border-text-muted/40"
              }`}
            >
              <input
                type="radio"
                name="diagnosis"
                className="mt-1 accent-[var(--brand)]"
                checked={diagnosis === opt.value}
                onChange={() => setDiagnosis(opt.value)}
              />
              <span>
                <span className="block text-sm font-medium text-text">{opt.label}</span>
                <span className="block text-xs text-text-muted">{opt.body}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-text">“May contain” traces</h3>
        <p className="mt-1 text-xs text-text-muted">
          How the AI should treat precautionary trace warnings, not confirmed ingredients.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTraceSensitivity("strict")}
            className={`rounded-xl border p-3 text-left text-sm transition ${
              traceSensitivity === "strict"
                ? "border-brand/50 bg-brand-soft text-text"
                : "border-border bg-ink text-text-muted hover:border-text-muted/40"
            }`}
          >
            <span className="block font-medium">Strict</span>
            <span className="block text-xs">Flag every trace warning as caution.</span>
          </button>
          <button
            type="button"
            onClick={() => setTraceSensitivity("relaxed")}
            className={`rounded-xl border p-3 text-left text-sm transition ${
              traceSensitivity === "relaxed"
                ? "border-brand/50 bg-brand-soft text-text"
                : "border-border bg-ink text-text-muted hover:border-text-muted/40"
            }`}
          >
            <span className="block font-medium">Relaxed</span>
            <span className="block text-xs">Only flag confirmed ingredients.</span>
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-text">Oats</h3>
        <p className="mt-1 text-xs text-text-muted">
          Oats are naturally gluten-free but are commonly cross-contaminated during farming.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setOatsPolicy("certified-gf-only")}
            className={`rounded-xl border p-3 text-left text-sm transition ${
              oatsPolicy === "certified-gf-only"
                ? "border-brand/50 bg-brand-soft text-text"
                : "border-border bg-ink text-text-muted hover:border-text-muted/40"
            }`}
          >
            <span className="block font-medium">Certified GF only</span>
            <span className="block text-xs">Flag uncertified oats as caution.</span>
          </button>
          <button
            type="button"
            onClick={() => setOatsPolicy("any-oats-ok")}
            className={`rounded-xl border p-3 text-left text-sm transition ${
              oatsPolicy === "any-oats-ok"
                ? "border-brand/50 bg-brand-soft text-text"
                : "border-border bg-ink text-text-muted hover:border-text-muted/40"
            }`}
          >
            <span className="block font-medium">Any oats are fine</span>
            <span className="block text-xs">Don&apos;t flag oats on their own.</span>
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-text">Anything else the AI should know</h3>
        <p className="mt-1 text-xs text-text-muted">
          Free text, not a fixed field — the AI reads this alongside every label it checks.
        </p>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="e.g. also cautious with rolled oats in muesli, fine with codex wheat starch"
          className="mt-3 w-full rounded-xl border border-border bg-ink px-3 py-2 text-sm text-text placeholder:text-text-muted/60 focus:border-brand focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-on-brand transition hover:bg-brand-strong"
        >
          Save profile
        </button>
        {saved && <span className="text-xs text-brand">Saved to this browser.</span>}
      </div>
    </div>
  );
}
