"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  AUTH_SESSION_CHANGED_EVENT,
  clearStoredSession,
  getStoredSession,
  setStoredSession,
} from "@/lib/storage";
import { login as loginRequest, register as registerRequest } from "@/services/auth-service";
import type { AuthSession, LoginPayload, RegisterPayload } from "@/types/auth";

type AuthContextValue = {
  session: AuthSession | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => getStoredSession());

  useEffect(() => {
    function syncSession() {
      setSession(getStoredSession());
    }

    window.addEventListener("storage", syncSession);
    window.addEventListener(AUTH_SESSION_CHANGED_EVENT, syncSession);

    return () => {
      window.removeEventListener("storage", syncSession);
      window.removeEventListener(AUTH_SESSION_CHANGED_EVENT, syncSession);
    };
  }, []);

  const persistSession = useCallback((nextSession: AuthSession) => {
    setSession(nextSession);
    setStoredSession(nextSession);
  }, []);

  const login = useCallback(
    async (payload: LoginPayload) => {
      persistSession(await loginRequest(payload));
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      persistSession(await registerRequest(payload));
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    setSession(null);
    clearStoredSession();
  }, []);

  const value = useMemo(
    () => ({
      session,
      isAuthenticated: Boolean(session?.tokens.access),
      login,
      register,
      logout,
    }),
    [login, logout, register, session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
