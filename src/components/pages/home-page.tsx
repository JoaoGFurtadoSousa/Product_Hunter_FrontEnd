import { Flame } from "lucide-react";
import { Suspense } from "react";
import { ApplicationExplorer } from "@/components/applications/application-explorer";
import { ApplicationGridSkeleton } from "@/components/applications/application-grid-skeleton";
import { AppHeader } from "@/components/layout/app-header";

export function HomePage() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<HeaderFallback />}>
        <AppHeader />
      </Suspense>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 sm:px-8 lg:px-14 lg:pt-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#fff3ef] px-4 py-2 text-sm font-medium text-[#bf3b22]">
            <Flame className="h-4 w-4 fill-[#ff4d2e] text-[#ff4d2e]" />
            Descubra os melhores apps
          </div>

          <h1 className="mt-7 text-5xl font-black leading-[1.04] tracking-[0] text-[#090b1a] sm:text-6xl lg:text-7xl">
            Descubra. Apoie. Compartilhe.
          </h1>

          <p className="mt-6 max-w-2xl text-xl leading-8 text-[#475467]">
            AppHunter é o lugar para entusiastas de tecnologia compartilharem e descobrirem os melhores apps do momento.
          </p>
        </div>

        <Suspense
          fallback={
            <section className="mt-8">
              <ApplicationGridSkeleton />
            </section>
          }
        >
          <ApplicationExplorer />
        </Suspense>
      </section>
    </main>
  );
}

function HeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#eaecf0]/80 bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 py-4 sm:px-8 lg:px-14">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-[#ff4d2e]" />
          <div className="h-6 w-32 rounded-full bg-[#f2f4f7]" />
        </div>
        <div className="ml-auto hidden h-11 w-80 rounded-2xl bg-[#f8fafc] lg:block" />
      </div>
    </header>
  );
}
