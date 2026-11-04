const preferences = [
  {
    title: "Product updates",
    description: "News about features and improvements.",
    defaultChecked: true,
  },
  {
    title: "Community highlights",
    description: "A monthly selection of photos from the community.",
    defaultChecked: false,
  },
  {
    title: "Comment notifications",
    description: "An email when someone comments on your photos.",
    defaultChecked: true,
  },
];

function PreferenceToggle({
  title,
  description,
  defaultChecked,
}: (typeof preferences)[number]) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-5 py-4">
      <span>
        <span className="block text-sm font-medium text-zinc-200">{title}</span>
        <span className="mt-1 block text-xs leading-5 text-zinc-500">
          {description}
        </span>
      </span>
      <span className="relative inline-flex shrink-0">
        <input
          type="checkbox"
          defaultChecked={defaultChecked}
          className="peer sr-only"
        />
        <span className="h-6 w-11 rounded-full bg-zinc-700 transition peer-checked:bg-violet-400 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-violet-300" />
        <span className="pointer-events-none absolute left-1 top-1 size-4 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}

export default function SettingsContent() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="size-5"
            >
              <path
                d="M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4.5 16a5.5 5.5 0 0 1 11 0"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white">Account</p>
            <p className="mt-1 text-xs leading-5 text-zinc-500">
              Your profile details and account preferences.
            </p>
            <p className="mt-3 truncate text-sm text-zinc-300">
              alex.morgan@example.com
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 sm:px-6">
        <div className="border-b border-white/10 py-4">
          <h3 className="text-sm font-semibold text-white">
            Email preferences
          </h3>
          <p className="mt-1 text-xs leading-5 text-zinc-500">
            Choose what you would like to hear about.
          </p>
        </div>
        <div className="divide-y divide-white/10">
          {preferences.map((preference) => (
            <PreferenceToggle key={preference.title} {...preference} />
          ))}
        </div>
      </section>

      <p className="px-1 text-xs leading-5 text-zinc-500">
        You can update these preferences at any time.
      </p>
    </div>
  );
}
