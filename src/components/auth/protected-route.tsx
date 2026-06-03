"use client";

import { Lock } from "lucide-react";
import { AuthDialog } from "@/components/auth/auth-dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) return <>{children}</>;

  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <section className="max-w-md rounded-3xl border border-[#eaecf0] bg-white p-8 text-center shadow-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#fff3ef] text-[#ff4d2e]">
          <Lock className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-[#101828]">Área autenticada</h1>
        <p className="mt-3 text-sm leading-6 text-[#667085]">
          Entre para acessar recursos privados, acompanhar seus votos e gerenciar apps enviados.
        </p>
        <AuthDialog>
          <Button className="mt-6">Entrar ou cadastrar</Button>
        </AuthDialog>
      </section>
    </main>
  );
}
