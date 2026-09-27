import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { CheckClient } from "./CheckClient";

export default function CheckPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-ai-soft px-3 py-1 text-xs font-medium text-ai">
            <span className="ai-dot h-1.5 w-1.5 rounded-full bg-ai" />
            Live AI demo
          </span>
          <h1 className="mt-4 font-display text-4xl text-text sm:text-5xl">
            Ask the AI about a product.
          </h1>
          <p className="mt-4 max-w-2xl text-text-muted">
            Paste an ingredients list and, optionally, a &ldquo;may contain&rdquo; line. The AI
            reads it and explains its reasoning — no ingredient is checked against a fixed
            keyword list. This mockup simulates the model call; nothing you type is sent
            anywhere.
          </p>

          <div className="mt-12">
            <CheckClient />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
