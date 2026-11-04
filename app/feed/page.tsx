"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { faker } from "@faker-js/faker";
import FeedLoading from "./loading";

interface FeedItem {
  id: string;
  imageSrc: string;
  title: string;
}

export const generatedFeed: FeedItem[] = [
  {
    id: "1",
    imageSrc: "/daniil-silantev-g-_0cain0bY-unsplash.jpg",
    title: faker.lorem.words(2),
  },
  {
    id: "2",
    imageSrc: "/elidia-paternina-barraza-TasZ9DJqXsA-unsplash.jpg",
    title: faker.lorem.words(2),
  },
  {
    id: "3",
    imageSrc: "/nick-augustat-xxIsLNBq8mk-unsplash.jpg",
    title: faker.lorem.words(2),
  },
  {
    id: "4",
    imageSrc: "/pascal-debrunner-o7_pjm0V9-A-unsplash.jpg",
    title: faker.lorem.words(2),
  },
];

export default function FeedPage() {
  const [feed, setFeed] = useState<FeedItem[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setFeed(generatedFeed);
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, []);

  if (feed.length === 0) {
    return <FeedLoading />;
  }

  return (
    <main className="min-h-screen bg-zinc-950 px-4 pb-16 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between border-b border-white/10 py-5"
        >
          <Link
            href="/feed"
            className="text-lg font-semibold tracking-tight text-white"
          >
            still<span className="text-violet-300">.</span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/feed/gallery"
              className="rounded-full px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white sm:px-4"
            >
              Gallery
            </Link>
            <Link
              href="/pricing"
              className="rounded-full px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white sm:px-4"
            >
              Pricing
            </Link>
            <Link
              href="/feed/profile"
              className="ml-1 inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-amber-200 to-orange-400 text-sm font-bold text-zinc-900 transition hover:ring-2 hover:ring-violet-300/60 sm:ml-2"
              aria-label="View profile"
            >
              A
            </Link>
          </div>
        </nav>

        <header className="py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
            A little inspiration
          </p>
          <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Moments, in focus.
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">
                A collection of places, details, and small moments worth
                remembering.
              </p>
            </div>
            <Link
              href="/feed/gallery"
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:bg-violet-100 sm:self-auto"
            >
              Explore gallery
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
        </header>

        <section aria-label="Featured photos">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-medium text-zinc-300">
              Featured photos
            </h2>
            <span className="text-xs text-zinc-500">
              {feed.length} moments
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {feed.map((item, index) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-xl hover:shadow-black/20"
              >
                <Link
                  href={`/photo/${item.id}`}
                  aria-label={`View photo: ${item.title}`}
                  className="relative block aspect-[4/5] overflow-hidden"
                >
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    priority={index < 2}
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur">
                    Photo {item.id}
                  </span>
                </Link>
                <div className="flex items-center justify-between gap-3 p-4">
                  <h3 className="truncate text-sm font-medium capitalize text-zinc-200">
                    {item.title}
                  </h3>
                  <Link
                    href="/feed/profile"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-orange-400 text-xs font-bold text-zinc-900 transition hover:ring-2 hover:ring-violet-300/60"
                    aria-label="View photographer profile"
                  >
                    A
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-14 border-t border-white/10 pt-5 text-center text-xs text-zinc-500">
          A space for the moments that stay with you.
        </footer>
      </div>
    </main>
  );
}
