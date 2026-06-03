import axios from "axios";
import { env } from "@/lib/env";
import type { AuthSession, LoginPayload, RegisterPayload } from "@/types/auth";

type TokenResponse = {
  access?: string;
  refresh?: string;
  access_token?: string;
  refresh_token?: string;
  user?: AuthSession["user"];
};

const authClient = axios.create({
  baseURL: env.apiUrl,
  timeout: env.apiTimeoutMs,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function login(payload: LoginPayload): Promise<AuthSession> {
  const response = await authClient.post<TokenResponse>("/login/", payload);
  return normalizeAuthSession(response.data, {
    email: payload.email,
    name: payload.email.split("@")[0],
  });
}

export async function register(payload: RegisterPayload): Promise<AuthSession> {
  const response = await authClient.post<TokenResponse>("/register/", payload);
  return normalizeAuthSession(response.data, {
    email: payload.email,
    name: payload.name,
  });
}

export async function issueToken(payload: LoginPayload): Promise<AuthSession> {
  const response = await authClient.post<TokenResponse>("/api/token/", payload);
  return normalizeAuthSession(response.data, {
    email: payload.email,
    name: payload.email.split("@")[0],
  });
}

function normalizeAuthSession(
  response: TokenResponse,
  fallbackUser: NonNullable<AuthSession["user"]>
): AuthSession {
  const access = response.access ?? response.access_token;
  const refresh = response.refresh ?? response.refresh_token;

  if (!access || !refresh) {
    throw new Error("Auth response does not include access and refresh tokens.");
  }

  return {
    user: response.user ?? fallbackUser,
    tokens: { access, refresh },
  };
}
