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

const PhotoModal = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const photo = photoMap[id];

  if (!photo) {
    notFound();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-zinc-900 text-white shadow-2xl">
        <Link
          href="/feed"
          className="absolute right-4 top-4 z-10 rounded-full bg-black/70 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-black"
          aria-label="Close photo">
          Close
        </Link>

        <Image
          src={photo.src}
          alt={photo.title}
          width={1400}
          height={1000}
          className="h-[70vh] w-full object-cover"
        />

        <div className="flex items-center justify-between gap-4 p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              {photo.credit}
            </p>
            <h2 className="mt-2 text-2xl font-semibold">{photo.title}</h2>
          </div>

          <Link
            href={`/photo/${id}`}
            className="rounded-full border border-zinc-600 px-4 py-2 text-sm font-medium text-white transition hover:border-white hover:bg-white hover:text-zinc-900">
            Open full page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PhotoModal;
