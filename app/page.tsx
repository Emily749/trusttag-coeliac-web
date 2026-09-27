import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { RetailerBadge } from "@/components/RetailerBadge";
import { AIVerdictCard } from "@/components/AIVerdictCard";
import { RETAILERS } from "@/lib/retailers";
import { DEMO_PRODUCTS, demoVerdict } from "@/lib/demoProducts";

const STEPS = [
  {
    number: "01",
    title: "Tell the AI about you",
    body: "Diagnosis status, how strict to be on “may contain” traces, and your oats policy — in your own words if you like. No 17-item checkbox list.",
  },
  {
    number: "02",
    title: "Add the companion",
    body: "A small browser extension reads your saved profile so it can ask the AI about products as you browse.",
  },
  {
    number: "03",
    title: "The AI reads the label",
    body: "Every ingredient, every alias, every trace warning — reasoned about in context, not matched against a list. You get a verdict and why.",
  },
];

const STATS = [
  { value: "0", label: "Hardcoded gluten keyword rules" },
  { value: "100%", label: "Verdicts reasoned by AI, with an explanation" },
  { value: "1", label: "Diet covered — coeliac, done properly" },
];

const SHOWCASE_IDS = ["malt-vinegar", "porridge-oats", "gf-bread"];

export default function Home() {
  const showcase = DEMO_PRODUCTS.filter((p) => SHOWCASE_IDS.includes(p.id));

  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 -top-40 h-[520px] opacity-40"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 0%, var(--brand-soft) 0%, transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-ink-2 px-3 py-1 text-xs font-medium text-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-ai" />
              Coeliac-only · every verdict reasoned by AI, not a keyword list
            </span>

            <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[1.08] tracking-tight text-text sm:text-6xl">
              Every label, read by AI — for one diet,{" "}
              <span className="italic text-brand">done properly.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">
              TrustTag Coeliac drops the allergen checklist entirely. Tell it about your
              diagnosis once, and an AI reads the full ingredients and “may contain” line on
              every product — catching hidden gluten sources a keyword match would miss.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/check"
                className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-on-brand transition hover:bg-brand-strong"
              >
                Ask the AI about a product
              </Link>
              <Link
                href="#how-it-works"
                className="rounded-full border border-border px-6 py-3 text-sm font-medium text-text transition hover:border-text-muted"
              >
                See how it works
              </Link>
            </div>
          </div>

          <div className="relative mx-auto max-w-6xl px-6 pb-24">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-ink-2 px-6 py-8">
                  <p className="font-display text-3xl text-text">{stat.value}</p>
                  <p className="mt-1 text-sm text-text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-border/80 bg-ink-2/40">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="max-w-xl">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
                How it works
              </span>
              <h2 className="mt-3 font-display text-3xl text-text sm:text-4xl">
                Three steps between you and a straight answer.
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
              {STEPS.map((step) => (
                <div key={step.number}>
                  <span className="font-display text-2xl text-brand">{step.number}</span>
                  <h3 className="mt-3 text-lg font-semibold text-text">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className="border-t border-border/80">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="max-w-xl">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-ai">
                See the AI think
              </span>
              <h2 className="mt-3 font-display text-3xl text-text sm:text-4xl">
                Not just a verdict — the reasoning behind it.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-text-muted">
                Three real coeliac edge cases: a hidden barley source, an oats product that
                depends on certification, and a certified gluten-free loaf. These are simulated
                responses for this mockup — try your own on{" "}
                <Link href="/check" className="text-brand underline">
                  the live tool
                </Link>
                .
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {showcase.map((product) => (
                <AIVerdictCard
                  key={product.id}
                  productName={`${product.name} · ${product.retailer}`}
                  result={demoVerdict(product)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/80">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="max-w-xl">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
                Why AI, not a checklist
              </span>
              <h2 className="mt-3 font-display text-3xl text-text sm:text-4xl">
                Keyword lists miss the aliases. AI doesn&apos;t.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-border bg-ink-2 p-7">
                <span className="text-xs font-medium uppercase tracking-wide text-text-muted">
                  A fixed keyword list
                </span>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-text-muted">
                  <li>Matches literal words like &ldquo;wheat&rdquo; or &ldquo;barley&rdquo;.</li>
                  <li>
                    Misses aliases — &ldquo;hydrolysed wheat protein&rdquo;, &ldquo;brewer&apos;s
                    yeast&rdquo;, ancient grains like spelt or kamut.
                  </li>
                  <li>
                    Can&apos;t weigh context — treats oats the same whether certified
                    gluten-free or not.
                  </li>
                  <li>Needs a human to keep extending the list, forever.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand/30 bg-brand-soft p-7">
                <span className="text-xs font-medium uppercase tracking-wide text-brand">
                  TrustTag Coeliac&apos;s AI
                </span>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-text">
                  <li>Reads the full ingredients and “may contain” text as language.</li>
                  <li>
                    Recognises aliases and hidden sources — malt vinegar, soy sauce, seitan,
                    triticale — without being told each one by name.
                  </li>
                  <li>
                    Weighs context: your diagnosis, your trace sensitivity, and whether oats
                    carry a gluten-free certification.
                  </li>
                  <li>Explains the specific phrase that drove its decision.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="mission" className="border-t border-border/80 bg-ink-2/40">
          <div className="mx-auto max-w-4xl px-6 py-24 text-center">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
              Our mission
            </span>
            <p className="mt-6 font-display text-3xl leading-snug text-text sm:text-4xl">
              &ldquo;A checklist can&apos;t read a label. It can only match words on it. We
              wanted something that actually reads.&rdquo;
            </p>
            <p className="mt-8 text-base leading-relaxed text-text-muted">
              TrustTag Coeliac exists for one diet, done thoroughly. Coeliac disease means
              gluten in any real amount is a problem — and gluten hides behind dozens of names
              a simple keyword match will never fully cover. We built this as a focused,
              AI-first companion: one diet, one job, done with actual reasoning instead of a
              list that&apos;s always one alias behind.
            </p>
          </div>
        </section>

        <section id="retailers" className="border-t border-border/80">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
                  Supported retailers
                </span>
                <h2 className="mt-3 font-display text-3xl text-text sm:text-4xl">
                  Shop the stores you already use.
                </h2>
              </div>
              <p className="max-w-xs text-sm text-text-muted">
                More UK supermarkets are planned — starting with the four below.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RETAILERS.map((retailer) => (
                <div
                  key={retailer.id}
                  className="rounded-2xl border border-border bg-ink-2 p-6 transition hover:border-brand/40"
                >
                  <RetailerBadge retailer={retailer} />
                  <p className="mt-4 text-sm text-text-muted">{retailer.tagline}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/80">
          <div className="mx-auto max-w-4xl px-6 py-24 text-center">
            <h2 className="font-display text-3xl text-text sm:text-4xl">
              Set up your profile once. Let the AI read every label after that.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-text-muted">
              Free to create, takes under a minute — it&apos;s four questions, not
              seventeen.
            </p>
            <Link
              href="/signup"
              className="mt-8 inline-flex rounded-full bg-brand px-7 py-3 text-sm font-semibold text-on-brand transition hover:bg-brand-strong"
            >
              Get started free
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
