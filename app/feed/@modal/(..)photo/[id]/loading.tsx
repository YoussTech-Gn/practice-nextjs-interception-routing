import Skeleton from "../../../../ui/skeleton";

export default function PhotoModalLoading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-4xl overflow-hidden rounded-3xl bg-zinc-900 p-4 shadow-2xl">
        <div className="mb-4 flex justify-end">
          <Skeleton className="h-9 w-20 rounded-full" />
        </div>

        <Skeleton className="h-[70vh] w-full rounded-2xl" />

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="space-y-3">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-8 w-40" />
          </div>

          <Skeleton className="h-10 w-32 rounded-full" />
        </div>
      </div>
    </div>
  );
}
