"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CheckCircle2, Info, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Toast = {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "error";
};

type ToastContextValue = {
  toast: (toast: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((nextToast: Omit<Toast, "id">) => {
    const id = crypto.randomUUID();
    setToasts((currentToasts) => [...currentToasts, { ...nextToast, id }]);
    window.setTimeout(() => {
      setToasts((currentToasts) => currentToasts.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-[80] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
        {toasts.map((item) => {
          const Icon =
            item.variant === "success"
              ? CheckCircle2
              : item.variant === "error"
                ? XCircle
                : Info;

          return (
            <div
              key={item.id}
              className={cn(
                "flex gap-3 rounded-2xl border bg-white p-4 shadow-xl",
                item.variant === "success" && "border-emerald-100",
                item.variant === "error" && "border-red-100"
              )}
            >
              <Icon
                className={cn(
                  "mt-0.5 h-5 w-5",
                  item.variant === "success" && "text-emerald-500",
                  item.variant === "error" && "text-red-500",
                  (!item.variant || item.variant === "default") && "text-[#ff4d2e]"
                )}
              />
              <div>
                <p className="text-sm font-semibold text-[#101828]">{item.title}</p>
                {item.description ? (
                  <p className="mt-1 text-sm leading-5 text-[#667085]">{item.description}</p>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function Toaster() {
  return null;
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
}
