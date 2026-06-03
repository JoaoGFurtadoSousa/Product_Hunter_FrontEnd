"use client";

import { ChevronDown, LogIn, Search } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";
import { getInitials } from "@/lib/utils";

const AuthDialog = dynamic(
  () => import("@/components/auth/auth-dialog").then((module) => module.AuthDialog),
  {
    ssr: false,
  }
);

export function AppHeader() {
  const { session, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const searchParamsString = searchParams.toString();
  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const user = session?.user;
  const displayName = user?.name ?? user?.username ?? "Usuário";

  useEffect(() => {
    const currentSearch = new URLSearchParams(searchParamsString).get("q") ?? "";
    setSearch(currentSearch);
  }, [searchParamsString]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(searchParamsString);
      const trimmedSearch = search.trim();

      if (trimmedSearch) {
        params.set("q", trimmedSearch);
      } else {
        params.delete("q");
      }

      const nextUrl = params.size ? `${pathname}?${params.toString()}` : pathname;
      const currentUrl = searchParamsString ? `${pathname}?${searchParamsString}` : pathname;

      if (nextUrl === currentUrl) return;

      router.replace(nextUrl, { scroll: false });
    }, 300);

    return () => window.clearTimeout(timer);
  }, [pathname, router, search, searchParamsString]);

  const focusSearch = useCallback((event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const input = isDesktop ? desktopInputRef.current : mobileInputRef.current;
      input?.focus();
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, [focusSearch]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#eaecf0]/80 bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 py-4 sm:px-8 lg:px-14">
        <div className="flex min-w-fit items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff4d2e] text-lg font-black text-white shadow-sm">
            A
          </div>
          <span className="text-xl font-extrabold tracking-[0] text-[#101828]">AppHunter</span>
        </div>

        <nav className="hidden flex-1 items-center justify-center md:flex">
          <a
            href="#apps"
            className="border-b-2 border-[#ff4d2e] px-2 py-5 text-sm font-semibold text-[#ff4d2e]"
          >
            Início
          </a>
        </nav>

        <div className="hidden w-full max-w-sm items-center rounded-2xl border border-[#e6e8ee] bg-white px-3 shadow-sm lg:flex">
          <Search className="h-5 w-5 text-[#667085]" />
          <Input
            ref={desktopInputRef}
            aria-label="Buscar apps"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-10 border-0 px-3 shadow-none focus:border-0"
            placeholder="Buscar apps..."
          />
          <kbd className="rounded-lg border border-[#eaecf0] px-2 py-1 text-xs text-[#667085]">
            ⌘ K
          </kbd>
        </div>

        {isAuthenticated ? (
          <div className="ml-auto flex items-center gap-3">
            <Avatar>
              <AvatarImage src={user?.avatar} alt={displayName} />
              <AvatarFallback>{getInitials(displayName)}</AvatarFallback>
            </Avatar>
            <Link
              href="/dashboard"
              className="hidden items-center gap-1 text-sm font-semibold text-[#101828] sm:flex"
            >
              {displayName}
              <ChevronDown className="h-4 w-4 text-[#667085]" />
            </Link>
            <Button variant="link" className="px-0" onClick={logout}>
              Logout
            </Button>
          </div>
        ) : (
          <AuthDialog>
            <Button className="ml-auto">
              <LogIn className="h-4 w-4" />
              Entrar
            </Button>
          </AuthDialog>
        )}
      </div>

      <div className="px-5 pb-4 sm:px-8 lg:hidden">
        <div className="flex items-center rounded-2xl border border-[#e6e8ee] bg-white px-3 shadow-sm">
          <Search className="h-5 w-5 text-[#667085]" />
          <Input
            ref={mobileInputRef}
            aria-label="Buscar apps"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-10 border-0 px-3 shadow-none focus:border-0"
            placeholder="Buscar apps..."
          />
        </div>
      </div>
    </header>
  );
}
