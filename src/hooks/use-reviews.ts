"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { normalizeListResponse } from "@/lib/utils";
import { queryKeys } from "@/queries/query-keys";
import {
  createReview,
  deleteReview,
  getReview,
  getReviews,
  patchReview,
  updateReview,
} from "@/services/reviews-service";
import type { Review, ReviewPayload } from "@/types/application";

export function useReviews() {
  return useQuery({
    queryKey: queryKeys.reviews.all,
    queryFn: async ({ signal }) => normalizeListResponse(await getReviews(signal)),
    staleTime: 1000 * 60,
  });
}

export function useReview(id: Review["id"]) {
  return useQuery({
    queryKey: queryKeys.reviews.detail(id),
    queryFn: ({ signal }) => getReview(id, signal),
    enabled: Boolean(id),
  });
}

export function useCreateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createReview,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.reviews.all });
      void queryClient.invalidateQueries({ queryKey: queryKeys.applications.all });
    },
  });
}

export function useUpdateReview(id: Review["id"]) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<ReviewPayload>) => updateReview(id, payload),
    onSuccess: (review) => {
      queryClient.setQueryData(queryKeys.reviews.detail(id), review);
      void queryClient.invalidateQueries({ queryKey: queryKeys.reviews.all });
    },
  });
}

export function usePatchReview(id: Review["id"]) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<ReviewPayload>) => patchReview(id, payload),
    onSuccess: (review) => {
      queryClient.setQueryData(queryKeys.reviews.detail(id), review);
      void queryClient.invalidateQueries({ queryKey: queryKeys.reviews.all });
    },
  });
}

export function useDeleteReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteReview,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.reviews.all });
      void queryClient.invalidateQueries({ queryKey: queryKeys.applications.all });
    },
  });
}
