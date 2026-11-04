import Link from "next/link";

const stats = [
  { label: "Photos", value: "24" },
  { label: "Followers", value: "1.2k" },
  { label: "Following", value: "386" },
];

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-8 text-white sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/feed"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="size-4"
          >
            <path
              d="M12.5 4.5 7 10l5.5 5.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to feed
        </Link>

        <section className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl shadow-black/30">
          <div className="relative h-40 overflow-hidden bg-gradient-to-br from-indigo-500 via-violet-600 to-fuchsia-500 sm:h-56">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-32 size-80 rounded-full border border-white/20"
            />
            <div
              aria-hidden="true"
              className="absolute -right-2 -top-24 size-64 rounded-full border border-white/20"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-28 left-1/4 size-64 rounded-full bg-white/10 blur-3xl"
            />
          </div>

          <div className="px-5 pb-7 sm:px-10 sm:pb-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="-mt-12 flex items-end gap-4 sm:-mt-14">
                <div className="flex size-24 shrink-0 items-center justify-center rounded-full border-4 border-zinc-900 bg-gradient-to-br from-amber-200 to-orange-400 text-3xl font-bold text-zinc-900 shadow-lg sm:size-28">
                  A
                </div>
                <div className="pb-1">
                  <p className="mb-1 text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
                    Photographer
                  </p>
                  <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Alex Morgan
                  </h1>
                  <p className="mt-1 text-sm text-zinc-400">@alexmorgan</p>
                </div>
              </div>

              <Link
                href="/feed"
                className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-violet-100 sm:self-auto"
              >
                Explore photos
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="size-4"
                >
                  <path
                    d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-6 text-zinc-300 sm:text-base">
              Chasing quiet moments and the light in between. Sharing little
              pieces of the world, one frame at a time.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="size-4 text-zinc-500"
                >
                  <path
                    d="M10 17s5.5-4.8 5.5-9A5.5 5.5 0 0 0 4.5 8c0 4.2 5.5 9 5.5 9Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="10"
                    cy="8"
                    r="1.8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                Portland, Oregon
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                Sharing since 2021
              </span>
            </div>

            <div className="mt-8 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-black/20 py-4">
              {stats.map((stat) => (
                <div key={stat.label} className="px-3 text-center">
                  <p className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              About
            </p>
            <h2 className="mt-3 text-xl font-semibold">Finding beauty in the everyday.</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Usually outdoors with a camera in hand. Drawn to natural textures,
              moody skies, and places that make you slow down.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              Favorite subjects
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Landscapes", "Travel", "Nature", "Film"].map((subject) => (
                <span
                  key={subject}
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-zinc-300"
                >
                  {subject}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm text-zinc-500">
              Always looking for a new trail to explore.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
