import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

const STATUS_ITEMS = [
  { label: "Companion installed", value: "Not detected", tone: "muted" as const },
  { label: "Profile sync", value: "Ready to sync once installed", tone: "muted" as const },
  { label: "AI verdicts", value: "Simulated in this mockup", tone: "ai" as const },
];

export default function ExtensionPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-6 py-16">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
            Browser companion
          </span>
          <h1 className="mt-3 font-display text-3xl text-text sm:text-4xl">
            TrustTag Coeliac AI extension
          </h1>
          <p className="mt-3 text-text-muted">
            The companion reads your saved profile and asks the AI about each product as you
            browse a supported retailer. This page is a mockup — see{" "}
            <code className="rounded bg-ink-2 px-1.5 py-0.5 text-[13px]">
              trusttag-coeliac-extension
            </code>{" "}
            in the sibling repo for the popup UI itself.
          </p>

          <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-ink-2">
            {STATUS_ITEMS.map((item) => (
              <div key={item.label} className="flex items-center justify-between px-6 py-4">
                <span className="text-sm text-text">{item.label}</span>
                <span
                  className={`text-sm font-medium ${
                    item.tone === "ai" ? "text-ai" : "text-text-muted"
                  }`}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-dashed border-border p-6 text-sm text-text-muted">
            In production, this page would detect the extension via a small content-script
            handshake (the way the original TrustTag companion pings the web app) and show a
            live &ldquo;connected&rdquo; state instead of the static copy above.
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
