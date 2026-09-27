import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl px-6 py-16">
          <h1 className="font-display text-3xl text-text sm:text-4xl">Privacy policy</h1>
          <p className="mt-4 text-sm text-text-muted">
            Placeholder for the IOT6000 mockup. Nothing you enter on this site is stored
            anywhere except your own browser&apos;s local storage, and no ingredient text is
            sent to a real AI model — every &ldquo;AI verdict&rdquo; here is simulated by{" "}
            <code className="rounded bg-ink-2 px-1.5 py-0.5 text-[13px]">lib/mockAI.ts</code>.
          </p>
          <p className="mt-4 text-sm text-text-muted">
            A real privacy policy — covering what&apos;s sent to a model provider, how long
            profiles and query text are retained, and how to delete an account — would replace
            this before any real launch.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
