"use client";

import { memo, useCallback, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ApplicationGrid } from "@/components/applications/application-grid";
import { FilterTabs } from "@/components/applications/filter-tabs";
import { useApplications } from "@/hooks/use-applications";
import type { ApplicationSort } from "@/types/application";

function ApplicationExplorerComponent() {
  const searchParams = useSearchParams();
  const [sort, setSort] = useState<ApplicationSort>("featured");
  const search = searchParams.get("q") ?? "";

  const queryParams = useMemo(
    () => ({
      search,
      sort,
    }),
    [search, sort]
  );

  const applicationsQuery = useApplications(queryParams);
  const { refetch } = applicationsQuery;
  const retryApplications = useCallback(() => {
    void refetch();
  }, [refetch]);

  return (
    <section id="apps" className="mt-8">
      <FilterTabs value={sort} onChange={setSort} />

      <div className="mt-8">
        <ApplicationGrid
          applications={applicationsQuery.data}
          isLoading={applicationsQuery.isLoading}
          isError={applicationsQuery.isError}
          onRetry={retryApplications}
        />
      </div>
    </section>
  );
}

export const ApplicationExplorer = memo(ApplicationExplorerComponent);
