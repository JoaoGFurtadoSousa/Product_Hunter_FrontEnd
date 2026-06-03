import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import { env } from "@/lib/env";
import {
  clearStoredSession,
  getStoredSession,
  getStoredTokens,
  setStoredSession,
} from "@/lib/storage";

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
  _skipAuthRefresh?: boolean;
};

type RefreshResponse = {
  access: string;
  refresh?: string;
};

export const apiClient = createApiClient();

function createApiClient(): AxiosInstance {
  const client = axios.create({
    baseURL: env.apiUrl,
    timeout: env.apiTimeoutMs,
    headers: {
      "Content-Type": "application/json",
    },
  });

  client.interceptors.request.use((config) => {
    const tokens = getStoredTokens();

    if (tokens?.access) {
      config.headers.Authorization = `Bearer ${tokens.access}`;
    }

    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => handleUnauthorizedResponse(client, error)
  );

  return client;
}

let refreshPromise: Promise<string | null> | null = null;

async function handleUnauthorizedResponse(client: AxiosInstance, error: AxiosError) {
  const originalRequest = error.config as RetriableRequestConfig | undefined;

  if (!originalRequest || error.response?.status !== 401) {
    return Promise.reject(error);
  }

  if (originalRequest._retry || originalRequest._skipAuthRefresh) {
    clearStoredSession();
    return Promise.reject(error);
  }

  originalRequest._retry = true;

  try {
    refreshPromise = refreshPromise ?? refreshAccessToken();
    const accessToken = await refreshPromise;
    refreshPromise = null;

    if (!accessToken) {
      clearStoredSession();
      return Promise.reject(error);
    }

    originalRequest.headers.Authorization = `Bearer ${accessToken}`;
    return client(originalRequest);
  } catch (refreshError) {
    refreshPromise = null;
    clearStoredSession();
    return Promise.reject(refreshError);
  }
}

async function refreshAccessToken() {
  const session = getStoredSession();
  const refresh = session?.tokens.refresh;

  if (!session || !refresh) return null;

  const response = await axios.post<RefreshResponse>(
    `${env.apiUrl}/api/token/refresh/`,
    { refresh },
    {
      timeout: env.apiTimeoutMs,
      headers: { "Content-Type": "application/json" },
    } satisfies AxiosRequestConfig
  );

  const tokens = {
    access: response.data.access,
    refresh: response.data.refresh ?? refresh,
  };

  setStoredSession({
    ...session,
    tokens,
  });

  return tokens.access;
}

export function isHttpError(error: unknown, status?: number) {
  return axios.isAxiosError(error) && (!status || error.response?.status === status);
}
