import { apiClient } from "@/services/api-client";
import type {
  Application,
  ApplicationPayload,
  ApplicationsParams,
  PaginatedResponse,
} from "@/types/application";

export type ApplicationResponse = Application[] | PaginatedResponse<Application>;

const APPLICATIONS_ENDPOINT = "/api/v1/applications/";

export async function getApplications(params: ApplicationsParams = {}) {
  const response = await apiClient.get<ApplicationResponse>(APPLICATIONS_ENDPOINT, {
    signal: params.signal,
    params: {
      page: params.page,
      ordering: params.sort === "votes" ? "-likes_count" : undefined,
      featured: params.sort === "featured" ? true : undefined,
    },
  });

  return response.data;
}

export async function getRecentApplications(signal?: AbortSignal) {
  const response = await apiClient.get<ApplicationResponse>(
    "/api/v1/applications/recently-apps",
    { signal }
  );

  return response.data;
}

export async function searchApplications(search: string, signal?: AbortSignal) {
  const response = await apiClient.get<ApplicationResponse>(
    "/api/v1/applications/search-app",
    {
      signal,
      params: { search, q: search },
    }
  );

  return response.data;
}

export async function getApplication(id: Application["id"], signal?: AbortSignal) {
  const response = await apiClient.get<Application>(`/api/v1/applications/${id}`, {
    signal,
  });

  return response.data;
}

export async function createApplication(payload: ApplicationPayload) {
  const response = await apiClient.post<Application>(APPLICATIONS_ENDPOINT, payload);
  return response.data;
}

export async function updateApplication(id: Application["id"], payload: Partial<ApplicationPayload>) {
  const response = await apiClient.put<Application>(`/api/v1/applications/${id}`, payload);
  return response.data;
}

export async function deleteApplication(id: Application["id"]) {
  await apiClient.delete(`/api/v1/applications/${id}`);
}

export async function likeApplication(id: Application["id"]) {
  const response = await apiClient.post<Application>(`/api/v1/likes/${id}`);
  return response.data;
}
