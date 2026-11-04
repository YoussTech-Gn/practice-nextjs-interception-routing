import Link from "next/link";
import SettingsContent from "../ui/settings-content";

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-8 text-white sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/feed/gallery"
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
          Back to gallery
        </Link>

        <header className="mb-7 mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-300">
            Your account
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Settings
          </h1>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Manage your account and choose which updates you receive.
          </p>
        </header>
        <SettingsContent />
      </div>
    </main>
  );
}