import Link from "next/link";

const plans = [
  {
    name: "Free",
    description: "A lovely place to start sharing.",
    price: "$0",
    featured: false,
    features: [
      "Up to 50 photos",
      "Community gallery",
      "Standard image quality",
    ],
  },
  {
    name: "Plus",
    description: "For the moments you want to keep.",
    price: "$8",
    featured: true,
    features: [
      "Unlimited photos",
      "Full-resolution uploads",
      "Private collections",
    ],
  },
  {
    name: "Studio",
    description: "More room for your creative work.",
    price: "$18",
    featured: false,
    features: [
      "Everything in Plus",
      "Portfolio page",
      "Advanced sharing tools",
    ],
  },
];

export default function PricingContent() {
  return (
    <div>
      <div className="mx-auto mb-7 max-w-lg text-center">
        <p className="text-sm leading-6 text-zinc-400">
          Simple plans for wherever your photography takes you. Every plan
          starts with the essentials.
        </p>
        <p className="mt-3 text-xs text-zinc-500">
          Monthly billing · Cancel anytime
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border p-5 ${
              plan.featured
                ? "border-violet-400/50 bg-violet-400/8 shadow-lg shadow-violet-950/20"
                : "border-white/10 bg-white/3"
            }`}>
            {plan.featured && (
              <span className="mb-3 self-start rounded-full bg-violet-300/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-200">
                Most popular
              </span>
            )}
            <h3 className="text-base font-semibold">{plan.name}</h3>
            <p className="mt-1 min-h-10 text-xs leading-5 text-zinc-400">
              {plan.description}
            </p>
            <p className="mt-4">
              <span className="text-3xl font-semibold tracking-tight">
                {plan.price}
              </span>
              <span className="ml-1 text-xs text-zinc-500">/ month</span>
            </p>

            <ul className="mt-5 flex-1 space-y-3 border-t border-white/10 pt-4">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-5 text-zinc-300">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="mt-0.5 size-4 shrink-0 text-violet-300">
                    <path
                      d="m3.5 8 3 3 6-6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              href="/feed"
              className={`mt-5 inline-flex min-h-10 items-center justify-center rounded-full px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
                plan.featured
                  ? "bg-violet-300 text-zinc-950 hover:bg-violet-200"
                  : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
              }`}>
              Get started
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
