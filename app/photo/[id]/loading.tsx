import Skeleton from "../../ui/skeleton";

export default function PhotoLoading() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <Skeleton className="h-12 w-40 rounded-full" />

        <Skeleton className="mt-8 h-[72vh] w-full rounded-3xl" />

        <div className="mt-6 flex items-end justify-between gap-4">
          <div className="space-y-3">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-10 w-52" />
          </div>
          <Skeleton className="h-5 w-24" />
        </div>
      </div>
    </main>
  );
}
