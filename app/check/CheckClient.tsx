"use client";

import { useState } from "react";
import { getAIVerdict, type AIVerdictResult } from "@/lib/mockAI";
import { DEMO_PRODUCTS } from "@/lib/demoProducts";
import { AIVerdictCard } from "@/components/AIVerdictCard";

const EXAMPLES = DEMO_PRODUCTS;

export function CheckClient() {
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [mayContain, setMayContain] = useState("");
  const [thinking, setThinking] = useState(false);
  const [result, setResult] = useState<AIVerdictResult | null>(null);

  function fillExample(id: string) {
    const example = EXAMPLES.find((e) => e.id === id);
    if (!example) return;
    setName(example.name);
    setIngredients(example.ingredients);
    setMayContain(example.mayContain ?? "");
    setResult(null);
  }

  function askAI() {
    if (!ingredients.trim()) return;
    setThinking(true);
    setResult(null);
    // Simulated latency so the "AI is reading the label" framing feels real.
    // Swap this timeout + getAIVerdict() call for a real model request.
    window.setTimeout(() => {
      setResult(getAIVerdict({ name, ingredients, mayContain }));
      setThinking(false);
    }, 900);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="rounded-2xl border border-border bg-ink-2 p-6">
        <label className="block text-sm font-medium text-text">Product name (optional)</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Teriyaki Marinade"
          className="mt-2 w-full rounded-xl border border-border bg-ink px-3 py-2 text-sm text-text placeholder:text-text-muted/60 focus:border-brand focus:outline-none"
        />

        <label className="mt-5 block text-sm font-medium text-text">Ingredients</label>
        <textarea
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          rows={5}
          placeholder="Paste the full ingredients list, exactly as printed on the pack."
          className="mt-2 w-full rounded-xl border border-border bg-ink px-3 py-2 text-sm text-text placeholder:text-text-muted/60 focus:border-brand focus:outline-none"
        />

        <label className="mt-5 block text-sm font-medium text-text">
          &ldquo;May contain&rdquo; statement (optional)
        </label>
        <input
          value={mayContain}
          onChange={(e) => setMayContain(e.target.value)}
          placeholder="e.g. May contain wheat, barley, rye."
          className="mt-2 w-full rounded-xl border border-border bg-ink px-3 py-2 text-sm text-text placeholder:text-text-muted/60 focus:border-brand focus:outline-none"
        />

        <button
          type="button"
          onClick={askAI}
          disabled={!ingredients.trim() || thinking}
          className="mt-6 w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-on-brand transition hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-50"
        >
          {thinking ? "Reading the label…" : "Ask the AI"}
        </button>

        <div className="mt-6">
          <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
            Or try a coeliac edge case
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {EXAMPLES.map((example) => (
              <button
                key={example.id}
                type="button"
                onClick={() => fillExample(example.id)}
                className="rounded-full border border-border px-3 py-1.5 text-xs text-text-muted transition hover:border-brand/50 hover:text-text"
              >
                {example.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        {thinking && (
          <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-ink-2/60 text-sm text-text-muted">
            <span className="flex items-center gap-2">
              <span className="ai-dot h-2 w-2 rounded-full bg-ai" />
              <span className="ai-dot h-2 w-2 rounded-full bg-ai" style={{ animationDelay: "0.15s" }} />
              <span className="ai-dot h-2 w-2 rounded-full bg-ai" style={{ animationDelay: "0.3s" }} />
            </span>
            Reading every ingredient and alias…
          </div>
        )}

        {!thinking && result && <AIVerdictCard productName={name || undefined} result={result} />}

        {!thinking && !result && (
          <div className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-border p-8 text-center text-sm text-text-muted">
            Paste an ingredients list, or pick an edge case on the left, then ask the AI.
          </div>
        )}
      </div>
    </div>
  );
}
