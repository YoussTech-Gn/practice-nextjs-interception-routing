import Modal from "@/app/ui/modal";
import Link from "next/link";

export default function ProfileModal() {
  return (
    <Modal title="Photographer profile">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 ">
        <div className="relative h-28 bg-linear-to-br from-indigo-500 via-violet-600 to-fuchsia-500">
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-24 size-56 rounded-full border border-white/20"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-16 left-1/3 size-40 rounded-full bg-white/10 blur-2xl"
          />
        </div>

        <div className="px-5 mt-15 pb-5 sm:px-6 sm:pb-6">
          <div className="-mt-10 flex items-end gap-3">
            <div className="flex size-20 shrink-0 items-center justify-center rounded-full border-4 border-zinc-900 bg-linear-to-br from-amber-200 to-orange-400 text-2xl font-bold text-zinc-900">
              A
            </div>
            <div className="min-w-0 pb-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                Photographer
              </p>
              <h3 className="mt-1 truncate text-xl font-semibold tracking-tight text-white">
                Alex Morgan
              </h3>
              <p className="text-sm text-zinc-400">@alexmorgan</p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-6 text-zinc-300">
            Chasing quiet moments and the light in between. Sharing little
            pieces of the world, one frame at a time.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="size-4 text-zinc-500">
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
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Sharing since 2021
            </span>
          </div>

          <div className="mt-5 grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-black/20 py-3">
            {[
              { label: "Photos", value: "24" },
              { label: "Followers", value: "1.2k" },
              { label: "Following", value: "386" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-lg font-semibold text-white">{stat.value}</p>
                <p className="mt-0.5 text-[11px] text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Landscapes", "Travel", "Nature", "Film"].map((subject) => (
              <span
                key={subject}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300">
                {subject}
              </span>
            ))}
          </div>

          <Link
            href="/feed/profile"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300">
            View full profile
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="size-4">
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
      </div>
    </Modal>
  );
}
