import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl px-6 py-16">
          <h1 className="font-display text-3xl text-text sm:text-4xl">Terms of service</h1>
          <p className="mt-4 text-sm text-text-muted">
            Placeholder for the IOT6000 mockup. TrustTag Coeliac is a second check, not a
            substitute for reading the physical label or for medical advice — an AI verdict,
            simulated or real, can be wrong. Always verify anything genuinely uncertain
            yourself before eating it.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
