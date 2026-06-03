import { ProtectedRoute } from "@/components/auth/protected-route";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <main className="mx-auto min-h-screen max-w-5xl px-5 py-12 sm:px-8">
        <div className="rounded-3xl border border-[#eaecf0] bg-white p-8 shadow-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#ff4d2e]">
            AppHunter
          </p>
          <h1 className="mt-3 text-3xl font-black text-[#090b1a]">Área autenticada</h1>
          <p className="mt-4 max-w-2xl leading-7 text-[#667085]">
            Sessão ativa com JWT persistido, interceptors configurados e refresh token automático preparado para a API.
          </p>
        </div>
      </main>
    </ProtectedRoute>
  );
}
