import { apiClient } from "@/services/api-client";
import type {
  Application,
  Category,
  CategoryPayload,
  PaginatedResponse,
} from "@/types/application";

type CategoryResponse = Category[] | PaginatedResponse<Category>;
type CategoryAppsResponse = Application[] | PaginatedResponse<Application>;

const CATEGORY_ENDPOINT = "/api/v1/category/";

export async function getCategories(signal?: AbortSignal) {
  const response = await apiClient.get<CategoryResponse>(CATEGORY_ENDPOINT, { signal });
  return response.data;
}

export async function getCategory(id: Category["id"], signal?: AbortSignal) {
  const response = await apiClient.get<Category>(`/api/v1/category/${id}`, { signal });
  return response.data;
}

export async function createCategory(payload: CategoryPayload) {
  const response = await apiClient.post<Category>(CATEGORY_ENDPOINT, payload);
  return response.data;
}

export async function updateCategory(id: Category["id"], payload: Partial<CategoryPayload>) {
  const response = await apiClient.put<Category>(`/api/v1/category/${id}`, payload);
  return response.data;
}

export async function deleteCategory(id: Category["id"]) {
  await apiClient.delete(`/api/v1/category/${id}`);
}

export async function getCategoryApplications(id: Category["id"], signal?: AbortSignal) {
  const response = await apiClient.get<CategoryAppsResponse>(
    `/api/v1/category/apps/${id}`,
    { signal }
  );
  return response.data;
}
