import PricingContent from "../ui/pricing-content";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-10 text-white sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
            Plans & pricing
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Make room for every moment.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">
            A home for your photos, from your first upload to your next big
            project.
          </p>
        </header>
        <PricingContent />
      </div>
    </main>
  );
}
