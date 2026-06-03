"use client";

import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <section className="max-w-md rounded-3xl border border-[#eaecf0] bg-white p-8 text-center shadow-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#fff3ef] text-[#ff4d2e]">
          <AlertCircle className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-[#101828]">Erro ao renderizar</h1>
        <p className="mt-3 text-sm leading-6 text-[#667085]">
          A tela encontrou uma falha inesperada. Tente recarregar o fluxo.
        </p>
        <Button className="mt-6" onClick={reset}>
          Tentar novamente
        </Button>
      </section>
    </main>
  );
}
