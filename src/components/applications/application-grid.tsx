"use client";

import { AlertCircle, Search } from "lucide-react";
import { memo } from "react";
import { ApplicationCard } from "@/components/applications/application-card";
import { ApplicationGridSkeleton } from "@/components/applications/application-grid-skeleton";
import { Button } from "@/components/ui/button";
import type { Application } from "@/types/application";

type ApplicationGridProps = {
  applications?: Application[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};

function ApplicationGridComponent({
  applications,
  isLoading,
  isError,
  onRetry,
}: ApplicationGridProps) {
  if (isLoading) {
    return <ApplicationGridSkeleton />;
  }

  if (isError) {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#f2b8aa] bg-[#fff7f4] px-6 text-center">
        <AlertCircle className="h-10 w-10 text-[#ff4d2e]" />
        <h2 className="mt-4 text-xl font-bold text-[#101828]">Não foi possível carregar os apps</h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-[#667085]">
          Verifique a URL da API em `NEXT_PUBLIC_API_URL` e tente novamente.
        </p>
        <Button className="mt-5" onClick={onRetry}>
          Tentar novamente
        </Button>
      </div>
    );
  }

  if (!applications?.length) {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#d0d5dd] bg-white px-6 text-center">
        <Search className="h-10 w-10 text-[#98a2b3]" />
        <h2 className="mt-4 text-xl font-bold text-[#101828]">Nenhum app encontrado</h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-[#667085]">
          Ajuste a busca ou selecione outro filtro para continuar explorando.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {applications.map((application) => (
        <ApplicationCard key={application.id} application={application} />
      ))}
    </div>
  );
}

export const ApplicationGrid = memo(ApplicationGridComponent);
