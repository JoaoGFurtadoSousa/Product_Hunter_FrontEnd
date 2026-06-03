import type { ApplicationSort } from "@/types/application";

export const queryKeys = {
  applications: {
    all: ["applications"] as const,
    list: (params: { search: string; sort: ApplicationSort }) =>
      ["applications", "list", params] as const,
    detail: (id: string | number) => ["applications", "detail", id] as const,
  },
  categories: {
    all: ["categories"] as const,
    detail: (id: string | number) => ["categories", "detail", id] as const,
    apps: (id: string | number) => ["categories", "apps", id] as const,
  },
  reviews: {
    all: ["reviews"] as const,
    detail: (id: string | number) => ["reviews", "detail", id] as const,
  },
};
