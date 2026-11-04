// app/feed/gallery/page.tsx
import Link from "next/link";
import Image from "next/image";

const photos = [
  {
    id: "1",
    src: "/daniil-silantev-g-_0cain0bY-unsplash.jpg",
    title: "Into the quiet",
    category: "Nature",
    className: "aspect-[4/5]",
  },
  {
    id: "2",
    src: "/elidia-paternina-barraza-TasZ9DJqXsA-unsplash.jpg",
    title: "Where the water meets",
    category: "Coast",
    className: "aspect-[4/3]",
  },
  {
    id: "3",
    src: "/nick-augustat-xxIsLNBq8mk-unsplash.jpg",
    title: "The last warm light",
    category: "Travel",
    className: "aspect-[4/3]",
  },
  {
    id: "4",
    src: "/pascal-debrunner-o7_pjm0V9-A-unsplash.jpg",
    title: "A little closer to the sky",
    category: "Landscape",
    className: "aspect-[4/5]",
  },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-8 text-white sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/feed"
              className="text-sm font-medium text-zinc-400 transition hover:text-white"
            >
              ← Back to feed
            </Link>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
              Curated moments
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              The gallery
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-6 text-zinc-400">
              A collection of places, details, and moments worth pausing for.
            </p>
          </div>
          <Link
            href="/settings"
            className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white sm:self-auto"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="size-4"
            >
              <path
                d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="m16 11.5 1-1.5-1-1.5-1.8-.2-.9-1.5.5-1.7-1.7-1-1.4 1.1h-1.8L7.5 4.1l-1.7 1 .5 1.7-.9 1.5-1.8.2-1 1.5 1 1.5 1.8.2.9 1.5-.5 1.7 1.7 1 1.4-1.1h1.8l1.4 1.1 1.7-1-.5-1.7.9-1.5 1.8-.2Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
            Settings
          </Link>
        </header>

        <section
          aria-label="Photo gallery"
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {photos.map((photo) => (
            <Link
              key={photo.id}
              href={`/photo/${photo.id}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900"
            >
              <div className={`relative ${photo.className}`}>
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-200">
                    {photo.category}
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-white">
                    {photo.title}
                  </h2>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
