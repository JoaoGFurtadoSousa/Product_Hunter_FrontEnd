import { ApplicationGridSkeleton } from "@/components/applications/application-grid-skeleton";

export default function Loading() {
  return (
    <main className="min-h-screen px-5 py-10 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1440px]">
        <div className="h-10 w-40 rounded-full bg-[#f2f4f7]" />
        <div className="mt-10 h-16 max-w-2xl rounded-2xl bg-[#f2f4f7]" />
        <div className="mt-5 h-8 max-w-xl rounded-2xl bg-[#f2f4f7]" />
        <div className="mt-10">
          <ApplicationGridSkeleton />
        </div>
      </div>
    </main>
  );
}
