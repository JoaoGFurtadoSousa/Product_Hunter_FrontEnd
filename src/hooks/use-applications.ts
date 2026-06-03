"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryKey,
} from "@tanstack/react-query";
import { useMemo } from "react";
import {
  createApplication,
  deleteApplication,
  getApplications,
  getApplication,
  getRecentApplications,
  likeApplication,
  searchApplications,
  updateApplication,
} from "@/services/applications-service";
import { queryKeys } from "@/queries/query-keys";
import type {
  Application,
  ApplicationPayload,
  ApplicationsParams,
} from "@/types/application";
import { normalizeListResponse } from "@/lib/utils";

const MIN_SEARCH_LENGTH = 1;

export function useApplications(params: Omit<ApplicationsParams, "signal">) {
  const normalizedSearch = params.search?.trim() ?? "";
  const queryParams = useMemo(
    () => ({
      search: normalizedSearch,
      sort: params.sort ?? "featured",
    }),
    [normalizedSearch, params.sort]
  );

  return useQuery({
    queryKey: queryKeys.applications.list(queryParams),
    queryFn: async ({ signal }) => {
      const shouldSearch = queryParams.search.length >= MIN_SEARCH_LENGTH;
      const payload = shouldSearch
        ? await searchApplications(queryParams.search, signal)
        : queryParams.sort === "recent"
          ? await getRecentApplications(signal)
          : await getApplications({ ...queryParams, signal });

      const applications = normalizeListResponse(payload);

      if (queryParams.sort === "votes") {
        return [...applications].sort(
          (first, second) => getLikesCount(second) - getLikesCount(first)
        );
      }

      if (queryParams.sort === "featured") {
        return [...applications].sort(
          (first, second) =>
            Number(Boolean(second.featured)) - Number(Boolean(first.featured))
        );
      }

      return applications;
    },
    staleTime: queryParams.search ? 1000 * 30 : 1000 * 60 * 2,
    gcTime: 1000 * 60 * 10,
    placeholderData: (previousData) => previousData,
  });
}

export function useLikeApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: likeApplication,
    onMutate: async (id) => {
      const queries = queryClient.getQueriesData<Application[]>({
        queryKey: queryKeys.applications.all,
      });

      await Promise.all(
        queries.map(([queryKey]) => queryClient.cancelQueries({ queryKey }))
      );

      const snapshots = queries.map(([queryKey, data]) => ({ queryKey, data }));

      queries.forEach(([queryKey]) => {
        queryClient.setQueryData<Application[]>(queryKey, (applications) =>
          updateApplicationLike(applications, id)
        );
      });

      return { snapshots };
    },
    onError: (_error, _id, context) => {
      context?.snapshots.forEach(({ queryKey, data }) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
    onSettled: (_data, _error, id) => {
      patchApplicationQueries(queryClient, id);
    },
  });
}

export function useApplication(id: Application["id"]) {
  return useQuery({
    queryKey: queryKeys.applications.detail(id),
    queryFn: ({ signal }) => getApplication(id, signal),
    enabled: Boolean(id),
  });
}

export function useCreateApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createApplication,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.applications.all });
    },
  });
}

export function useUpdateApplication(id: Application["id"]) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<ApplicationPayload>) => updateApplication(id, payload),
    onSuccess: (application) => {
      queryClient.setQueryData(queryKeys.applications.detail(id), application);
      void queryClient.invalidateQueries({ queryKey: queryKeys.applications.all });
    },
  });
}

export function useDeleteApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteApplication,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.applications.all });
    },
  });
}

export function getLikesCount(application: Application) {
  return application.likes_count ?? application.likes ?? application.votes_count ?? 0;
}

function updateApplicationLike(applications: Application[] | undefined, id: Application["id"]) {
  return applications?.map((application) => {
    if (application.id !== id) return application;

    const liked = !(application.is_liked ?? application.liked);
    const currentLikes = getLikesCount(application);

    return {
      ...application,
      is_liked: liked,
      liked,
      likes_count: Math.max(0, currentLikes + (liked ? 1 : -1)),
    };
  });
}

function patchApplicationQueries(
  queryClient: ReturnType<typeof useQueryClient>,
  id: Application["id"]
) {
  const queryKeysToInvalidate: QueryKey[] = [
    queryKeys.applications.all,
    queryKeys.applications.detail(id),
  ];

  queryKeysToInvalidate.forEach((queryKey) => {
    void queryClient.invalidateQueries({ queryKey });
  });
}
