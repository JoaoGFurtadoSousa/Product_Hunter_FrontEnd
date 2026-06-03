import { Skeleton } from "@/components/ui/skeleton";

export function ApplicationGridSkeleton() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="grid gap-5 rounded-2xl border border-[#eaecf0] bg-white p-6 sm:grid-cols-[148px_1fr]"
        >
          <Skeleton className="h-24 w-24 rounded-3xl sm:h-36 sm:w-36" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-2/5" />
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-5 w-3/5" />
            <div className="flex gap-3">
              <Skeleton className="h-9 w-28 rounded-full" />
              <Skeleton className="h-9 w-20 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
