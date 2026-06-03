import { apiClient } from "@/services/api-client";
import type { PaginatedResponse, Review, ReviewPayload } from "@/types/application";

type ReviewsResponse = Review[] | PaginatedResponse<Review>;

const REVIEWS_ENDPOINT = "/api/v1/applications-reviews/";

export async function getReviews(signal?: AbortSignal) {
  const response = await apiClient.get<ReviewsResponse>(REVIEWS_ENDPOINT, { signal });
  return response.data;
}

export async function getReview(id: Review["id"], signal?: AbortSignal) {
  const response = await apiClient.get<Review>(`/api/v1/applications-reviews/${id}/`, {
    signal,
  });
  return response.data;
}

export async function createReview(payload: ReviewPayload) {
  const response = await apiClient.post<Review>(REVIEWS_ENDPOINT, payload);
  return response.data;
}

export async function updateReview(id: Review["id"], payload: Partial<ReviewPayload>) {
  const response = await apiClient.put<Review>(`/api/v1/applications-reviews/${id}/`, payload);
  return response.data;
}

export async function patchReview(id: Review["id"], payload: Partial<ReviewPayload>) {
  const response = await apiClient.patch<Review>(
    `/api/v1/applications-reviews/${id}/`,
    payload
  );
  return response.data;
}

export async function deleteReview(id: Review["id"]) {
  await apiClient.delete(`/api/v1/applications-reviews/${id}/`);
}
