"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { normalizeListResponse } from "@/lib/utils";
import { queryKeys } from "@/queries/query-keys";
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategory,
  getCategoryApplications,
  updateCategory,
} from "@/services/categories-service";
import type { Category, CategoryPayload } from "@/types/application";

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories.all,
    queryFn: async ({ signal }) => normalizeListResponse(await getCategories(signal)),
    staleTime: 1000 * 60 * 10,
  });
}

export function useCategory(id: Category["id"]) {
  return useQuery({
    queryKey: queryKeys.categories.detail(id),
    queryFn: ({ signal }) => getCategory(id, signal),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 10,
  });
}

export function useCategoryApplications(id: Category["id"]) {
  return useQuery({
    queryKey: queryKeys.categories.apps(id),
    queryFn: async ({ signal }) =>
      normalizeListResponse(await getCategoryApplications(id, signal)),
    enabled: Boolean(id),
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.categories.all });
    },
  });
}

export function useUpdateCategory(id: Category["id"]) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<CategoryPayload>) => updateCategory(id, payload),
    onSuccess: (category) => {
      queryClient.setQueryData(queryKeys.categories.detail(id), category);
      void queryClient.invalidateQueries({ queryKey: queryKeys.categories.all });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.categories.all });
    },
  });
}
