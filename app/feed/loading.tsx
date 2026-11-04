import Skeleton from "../ui/skeleton";

export default function FeedLoading() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 pb-16 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between border-b border-white/10 py-5"
        >
          <span className="text-lg font-semibold tracking-tight">
            still<span className="text-violet-300">.</span>
          </span>
          <div className="flex items-center gap-3">
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-4 w-14" />
            <Skeleton className="size-9 rounded-full" />
          </div>
        </nav>

        <header className="py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
            A little inspiration
          </p>
          <Skeleton className="mt-4 h-10 w-72 sm:h-12 sm:w-96" />
          <Skeleton className="mt-4 h-4 w-full max-w-lg" />
        </header>

        <section aria-label="Loading featured photos">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-300">
              Featured photos
            </span>
            <Skeleton className="h-3 w-16" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900"
              >
                <Skeleton className="aspect-[4/5] w-full rounded-none" />
                <div className="flex items-center justify-between gap-3 p-4">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="size-8 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
