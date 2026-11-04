import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const photoMap: Record<string, { src: string; title: string; credit: string }> =
  {
    "1": {
      src: "/daniil-silantev-g-_0cain0bY-unsplash.jpg",
      title: "Forest path",
      credit: "Photo 1",
    },
    "2": {
      src: "/elidia-paternina-barraza-TasZ9DJqXsA-unsplash.jpg",
      title: "Coastal breeze",
      credit: "Photo 2",
    },
    "3": {
      src: "/nick-augustat-xxIsLNBq8mk-unsplash.jpg",
      title: "Golden hour",
      credit: "Photo 3",
    },
    "4": {
      src: "/pascal-debrunner-o7_pjm0V9-A-unsplash.jpg",
      title: "Mountain light",
      credit: "Photo 4",
    },
  };

const SinglePhoto = async ({ params }: { params: Promise<{ id: string }> }) => {
  await new Promise((resolve) => setTimeout(resolve, 3000)); // Simulate a delay for demonstration purposes
  const { id } = await params;
  const photo = photoMap[id];

  if (!photo) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/feed"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800">
          ← Back to feed
        </Link>

        <div className="mt-8 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl">
          <Image
            src={photo.src}
            alt={photo.title}
            width={1400}
            height={1000}
            className="h-[72vh] w-full object-cover"
          />
        </div>

        <div className="mt-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              {photo.credit}
            </p>
            <h1 className="mt-2 text-4xl font-semibold">{photo.title}</h1>
          </div>
          <p className="text-sm text-zinc-400">Photo #{id}</p>
        </div>
      </div>
    </main>
  );
};

export default SinglePhoto;
